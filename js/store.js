/* Bloom — data store. Everything lives on this device. */
(function () {
  const KEY = 'bloom.v1';

  const defaults = () => ({
    settings: {
      name: '', lang: 'en', theme: 'auto',
      city: 'Beirut', lat: 33.8938, lng: 35.5018, method: 'mwl', asr: 'standard',
      waterGoal: 8, sleepGoal: 8, stepsGoal: 8000, exerciseGoal: 30,
      wakeGoal: '09:00', windDown: '00:00', weightStart: null, weightGoal: null, ramadan: 'auto', qadaOwed: 0, ideas: null,
      focusLen: 25, shortLen: 5, longLen: 15, onboarded: false
    },
    tasks: [], events: [], habits: [], routines: [], goals: [],
    journal: {}, well: {}, prayers: {}, time: [], notes: [], dates: [],
    wardrobe: { items: [], outfits: [] },
    day: {},          // per-day personal record: quran, sadaqa, fast, skinAM/PM, meals, wake, bed, light
    workouts: [], weights: [], khatma: {}, duaVault: null, v: 2,
    timer: null,      // running focus timer
    stopwatch: null   // running time-tracking stopwatch
  });

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const d = JSON.parse(raw), base = defaults();
      if (d.v === undefined) d.v = 1;
      d.settings = Object.assign(base.settings, d.settings || {});
      for (const k in base) if (d[k] === undefined) d[k] = base[k];
      return migrate(d);
    } catch (e) { return null; }
  }

  /* v2: personal setup — Beirut prayer times, prayer statuses */
  function migrate(d) {
    if ((d.v || 1) < 2) {
      const st = d.settings;
      if (st.city === 'Makkah' && Math.abs(st.lat - 21.4225) < 1e-3) Object.assign(st, { city: 'Beirut', lat: 33.8938, lng: 35.5018, method: 'mwl' });
      for (const k in d.prayers) for (const p in d.prayers[k]) { const v = d.prayers[k][p]; if (v === true) d.prayers[k][p] = 'on'; else if (!v) delete d.prayers[k][p]; }
      d.v = 2;
    }
    return d;
  }

  let saveT = null;
  function flush() {
    clearTimeout(saveT); saveT = null;
    try { localStorage.setItem(KEY, JSON.stringify(Store.data)); }
    catch (e) { window.UI && UI.toast('Storage is full — export a backup'); }
  }
  function save() { clearTimeout(saveT); saveT = setTimeout(flush, 120); }
  /* never lose the last tap when the app is closed or hidden */
  addEventListener('pagehide', () => { if (saveT) flush(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && saveT) flush(); });

  /* ---------- dates (always local, never UTC) ---------- */
  const pad = n => String(n).padStart(2, '0');
  const D = {
    key(d = new Date()) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); },
    parse(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); },
    today() { return D.key(new Date(Date.now() - 4 * 36e5)); }, // the day turns over at 4am
    add(k, n) { const d = D.parse(k); d.setDate(d.getDate() + n); return D.key(d); },
    diff(a, b) { return Math.round((D.parse(b) - D.parse(a)) / 864e5); },
    weekStart(k) { const d = D.parse(k); const off = (d.getDay() + 6) % 7; d.setDate(d.getDate() - off); return D.key(d); }, // week starts Monday
    range(from, n) { return Array.from({ length: n }, (_, i) => D.add(from, i)); },
    last(n, end = D.today()) { return D.range(D.add(end, -(n - 1)), n); },
    dow(k) { return D.parse(k).getDay(); },
    nextOccurrence(k, yearly) {
      if (!yearly) return k;
      const t = D.parse(D.today()), d = D.parse(k);
      d.setFullYear(t.getFullYear());
      if (d < t) d.setFullYear(t.getFullYear() + 1);
      return D.key(d);
    },
    hm(mins) { const ar = Store.data.settings.lang === 'ar', H = ar ? ' س' : 'h', M = ar ? ' د' : 'm', h = Math.floor(mins / 60), m = Math.round(mins % 60); return h ? (m ? h + H + ' ' + m + M : h + H) : m + M; }
  };

  /* ---------- wardrobe photos in IndexedDB ---------- */
  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      try {
        const r = indexedDB.open('bloom-photos', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('img');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      } catch (e) { rej(e); }
    });
    return dbp;
  }
  const Photos = {
    async put(id, dataUrl) { const d = await db(); return new Promise((res, rej) => { const tx = d.transaction('img', 'readwrite'); tx.objectStore('img').put(dataUrl, id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); },
    async get(id) { const d = await db(); return new Promise(res => { const q = d.transaction('img').objectStore('img').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); },
    async del(id) { const d = await db(); return new Promise(res => { const tx = d.transaction('img', 'readwrite'); tx.objectStore('img').delete(id); tx.oncomplete = res; tx.onerror = res; }); },
    async all() { const d = await db(); return new Promise(res => { const out = {}; const c = d.transaction('img').objectStore('img').openCursor(); c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } else res(out); }; c.onerror = () => res(out); }); }
  };

  window.Store = {
    data: load() || defaults(),
    isNew: !localStorage.getItem(KEY),
    save, flush, defaults, D, Photos,
    uid: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    reset() { Store.data = defaults(); save(); },
    replace(d) { const base = defaults(); if (d.v === undefined) d.v = 1; d.settings = Object.assign(base.settings, d.settings || {}); for (const k in base) if (d[k] === undefined) d[k] = base[k]; Store.data = migrate(d); save(); }
  };
})();
