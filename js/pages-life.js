/* Bloom — Life: wellbeing, time, wardrobe, notes, dates, prayers, settings */
(function () {
  const Pages = window.Pages = window.Pages || {};
  const Act = window.Act = window.Act || {};
  const { icon, esc, form, empty } = UI, D = Store.D, S = () => Store.data, F = I18n.fmt;
  const save = () => Store.save(), re = () => Bloom.rerender();

  /* ================= TIME ================= */
  const TC = ['focus', 'study', 'work', 'self', 'faith', 'social', 'rest', 'chores', 'screen'];
  const TCC = { focus: 'rose', study: 'lavender', work: 'sky', self: 'peach', faith: 'sage', social: 'butter', rest: 'sky', chores: 'peach', screen: 'lavender' };
  let tDays = 7;
  Pages.time = {
    render() {
      const s = S(), k = D.today(), days = D.last(tDays), sw = s.stopwatch;
      const ents = s.time.filter(x => days.includes(x.date));
      const by = {}; ents.forEach(x => by[x.cat] = (by[x.cat] || 0) + x.minutes);
      const tot = Object.values(by).reduce((a, b) => a + b, 0), mx = Math.max(1, ...Object.values(by));
      const groups = days.slice().reverse().map(d => [d, s.time.filter(x => x.date === d)]).filter(g => g[1].length);
      return '<header class="ph"><div><h1>' + t('time') + '</h1><div class="sub">' + D.hm(tot) + ' · ' + (tDays === 1 ? t('today') : tDays === 7 ? t('last7') : t('month')) + '</div></div><div class="acts"><div class="seg">' + [[1, t('day')], [7, t('week')], [30, t('month')]].map(([v, l]) => '<button data-a="tDays" data-v="' + v + '" class="' + (tDays === v ? 'on' : '') + '">' + l + '</button>').join('') + '</div><button class="btn primary" data-a="timeForm">' + icon('plus') + t('logTime') + '</button></div></header>' +
        '<div class="grid"><section class="card c5 ' + (sw ? 'tint-rose' : '') + '"><div class="card-h"><h3>' + (sw ? t('stopwatchRunning') : t('startTimer')) + '</h3>' + icon('clock') + '</div>' +
        (sw ? '<div class="stat"><span class="big" id="swT">00:00</span><span class="muted">' + t('tc.' + sw.cat) + (sw.label ? ' · ' + esc(sw.label) : '') + '</span></div><button class="btn primary" style="margin-top:14px" data-a="swStop">' + icon('pause') + t('stop') + '</button>'
          : '<div class="grid-form"><div class="field"><label for="swCat">' + t('category') + '</label><select id="swCat">' + TC.map(c => '<option value="' + c + '">' + t('tc.' + c) + '</option>').join('') + '</select></div><div class="field"><label for="swLabel">' + t('label') + '</label><input id="swLabel"></div></div><button class="btn sage" style="margin-top:14px" data-a="swStart">' + icon('play') + t('start') + '</button>') + '</section>' +
        '<section class="card c7"><div class="card-h"><h3>' + t('byCategory') + '</h3></div>' + (tot ? '<div class="hbars">' + Object.entries(by).sort((a, b) => b[1] - a[1]).map(([c, m]) => '<div class="hb" style="--c:var(--' + TCC[c] + ')"><span>' + t('tc.' + c) + '</span><div class="tr"><i style="width:' + Math.round(m / mx * 100) + '%"></i></div><span class="muted small" style="text-align:end">' + D.hm(m) + '</span></div>').join('') + '</div>' : empty(t('none'), 'clock')) + '</section>' +
        '<section class="card c12"><div class="card-h"><h3>' + t('timeLog') + '</h3></div>' + (groups.length ? groups.map(([d, xs]) => '<div style="margin-bottom:10px"><div class="row small muted" style="margin-top:8px"><b>' + F.date(d, { weekday: 'long', day: 'numeric', month: 'short' }) + '</b><span class="sp"></span>' + D.hm(xs.reduce((a, b) => a + b.minutes, 0)) + '</div><ul class="list">' + xs.map(x => '<li class="li"><span class="dot" style="--c:var(--' + TCC[x.cat] + ')"></span><div class="tx"><b>' + esc(x.label || t('tc.' + x.cat)) + '</b><span class="meta">' + t('tc.' + x.cat) + (x.source === 'focus' ? ' · ' + t('focus') : '') + '</span></div><span class="meta">' + D.hm(x.minutes) + '</span><button class="icon-btn" data-a="timeForm" data-id="' + x.id + '" aria-label="' + t('edit') + '">' + icon('edit') + '</button></li>').join('') + '</ul></div>').join('') : empty(t('none'), 'clock')) + '</section></div>';
    },
    tick() {
      const sw = S().stopwatch, el = document.getElementById('swT'); if (!sw || !el) return;
      const sec = Math.floor((Date.now() - sw.start) / 1000), h = Math.floor(sec / 3600);
      el.textContent = (h ? h + ':' : '') + String(Math.floor(sec % 3600 / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
    }
  };
  Act.tDays = el => { tDays = +el.dataset.v; re(); };
  Act.swStart = () => { S().stopwatch = { start: Date.now(), cat: document.getElementById('swCat').value, label: document.getElementById('swLabel').value.trim() }; save(); re(); };
  Act.swStop = () => {
    const s = S(), sw = s.stopwatch; if (!sw) return;
    const m = Math.max(1, Math.round((Date.now() - sw.start) / 60000));
    s.time.push({ id: Store.uid(), date: D.key(new Date(sw.start)), minutes: m, cat: sw.cat, label: sw.label, source: 'manual' });
    s.stopwatch = null; save(); re(); UI.toast(D.hm(m) + ' · ' + t('saved'));
  };
  Act.timeForm = el => {
    const s = S(), x = el.dataset.id ? s.time.find(x => x.id === el.dataset.id) : null;
    form({
      title: x ? t('edit') : t('logTime'),
      fields: [
        { name: 'cat', label: t('category'), type: 'select', value: x?.cat || 'study', options: TC.map(c => [c, t('tc.' + c)]) },
        { name: 'minutes', label: t('minutes_'), type: 'number', min: 1, value: x?.minutes || 30, required: true },
        { name: 'label', label: t('label'), value: x?.label, full: true },
        { name: 'date', label: t('date'), type: 'date', value: x?.date || D.today(), full: true }
      ],
      onSubmit: v => { v.minutes = Math.max(1, +v.minutes || 0); if (x) Object.assign(x, v); else s.time.push(Object.assign({ id: Store.uid(), source: 'manual' }, v)); save(); re(); },
      onDelete: x ? () => { s.time = s.time.filter(y => y !== x); save(); UI.closeModal(); re(); } : null
    });
  };

  /* ================= WARDROBE ================= */
  const WC = ['tops', 'bottoms', 'dresses', 'abayas', 'outerwear', 'scarves', 'shoes', 'bags', 'accessories'];
  const SEAS = ['all', 'spring', 'summer', 'autumn', 'winter'], OCC = ['daily', 'uni', 'work', 'outing', 'event', 'home'];
  let wTab = 'items', wCat = 'all', photoCache = {};
  const imgTag = id => photoCache[id] ? '<img src="' + photoCache[id] + '" alt="">' : '<span data-img="' + id + '">' + icon('hanger') + '</span>';
  async function hydrate(root) {
    const need = [...root.querySelectorAll('[data-img]')];
    if (!need.length) return;
    try { const all = await Store.Photos.all(); Object.assign(photoCache, all); } catch (e) { return; }
    need.forEach(el => { const u = photoCache[el.dataset.img]; if (u) el.outerHTML = '<img src="' + u + '" alt="">'; });
  }
  Pages.wardrobe = {
    render() {
      const w = S().wardrobe, items = w.items.filter(i => wCat === 'all' || i.cat === wCat);
      const head = '<header class="ph"><div><h1>' + t('wardrobe') + '</h1><div class="sub">' + F.num(w.items.length) + ' ' + t('wardrobeItems') + ' · ' + F.num(w.outfits.length) + ' ' + t('outfits') + '</div></div><div class="acts"><div class="seg"><button data-a="wTab" data-v="items" class="' + (wTab === 'items' ? 'on' : '') + '">' + t('wardrobeItems') + '</button><button data-a="wTab" data-v="outfits" class="' + (wTab === 'outfits' ? 'on' : '') + '">' + t('outfits') + '</button></div>' + (wTab === 'items' ? '<button class="btn primary" data-a="pieceForm">' + icon('camera') + t('addPiece') + '</button>' : '<button class="btn primary" data-a="outfitForm">' + icon('plus') + t('newOutfit') + '</button>') + '</div></header>';
      if (wTab === 'items') return head + '<div class="chips" style="margin-bottom:16px">' + ['all'].concat(WC).map(c => '<button class="chip ' + (wCat === c ? 'on' : '') + '" data-a="wCat" data-c="' + c + '">' + (c === 'all' ? t('all') : t('wc.' + c)) + '</button>').join('') + '</div>' +
        (items.length ? '<div class="wgrid">' + items.map(i => '<button class="piece" data-a="pieceForm" data-id="' + i.id + '"><div class="ph-img">' + (i.img ? imgTag(i.img) : icon('hanger')) + '</div><div class="pi"><b>' + esc(i.name) + '</b><span class="muted">' + t('wc.' + i.cat) + (i.color ? ' · ' + esc(i.color) : '') + '</span></div></button>').join('') + '</div>' : '<section class="card">' + empty(t('addPiece'), 'hanger') + '</section>');
      const os = w.outfits.slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      return head + (os.length ? '<div class="grid">' + os.map(o => '<section class="card c4"><div class="card-h"><div><h3>' + esc(o.name) + '</h3><div class="muted small">' + t('occasions.' + o.occasion) + (o.date ? ' · ' + F.date(o.date, { weekday: 'short', day: 'numeric', month: 'short' }) : '') + '</div></div><button class="icon-btn" data-a="outfitForm" data-id="' + o.id + '" aria-label="' + t('edit') + '">' + icon('edit') + '</button></div><div class="outfit">' + o.items.map(id => w.items.find(i => i.id === id)).filter(Boolean).map(i => '<div class="th" title="' + esc(i.name) + '">' + (i.img ? imgTag(i.img) : icon('hanger')) + '</div>').join('') + '</div></section>').join('') + '</div>' : '<section class="card">' + empty(t('newOutfit'), 'hanger') + '</section>');
    },
    mount(root) { hydrate(root); }
  };
  Act.wTab = el => { wTab = el.dataset.v; re(); };
  Act.wCat = el => { wCat = el.dataset.c; re(); };
  Act.pieceForm = el => {
    const w = S().wardrobe, x = el.dataset.id ? w.items.find(i => i.id === el.dataset.id) : null;
    form({
      title: x ? t('edit') : t('addPiece'),
      fields: [
        { name: 'photo', label: t('photo'), type: 'file', accept: 'image/*', full: true },
        { name: 'name', label: t('name'), value: x?.name, required: true, full: true },
        { name: 'cat', label: t('category'), type: 'select', value: x?.cat || 'tops', options: WC.map(c => [c, t('wc.' + c)]) },
        { name: 'season', label: t('season'), type: 'select', value: x?.season || 'all', options: SEAS.map(c => [c, t('seasons.' + c)]) },
        { name: 'color', label: t('color'), value: x?.color, full: true }
      ],
      onSubmit: async v => {
        const file = v.photo; delete v.photo;
        const item = x || { id: Store.uid() };
        Object.assign(item, v);
        if (file) {
          try { const url = await UI.compress(file); const key = item.img || 'p_' + item.id; await Store.Photos.put(key, url); photoCache[key] = url; item.img = key; }
          catch (e) { UI.toast('Could not read that photo'); }
        }
        if (!x) w.items.push(item);
        save(); re();
      },
      onDelete: x ? () => { w.items = w.items.filter(i => i !== x); w.outfits.forEach(o => o.items = o.items.filter(id => id !== x.id)); if (x.img) Store.Photos.del(x.img); save(); UI.closeModal(); re(); } : null
    });
  };
  Act.outfitForm = el => {
    const w = S().wardrobe, x = el.dataset.id ? w.outfits.find(o => o.id === el.dataset.id) : null;
    const pick = '<div class="pick">' + (w.items.length ? w.items.map(i => '<label title="' + esc(i.name) + '"><input type="checkbox" name="pieces" value="' + i.id + '"' + (x && x.items.includes(i.id) ? ' checked' : '') + '>' + (i.img ? imgTag(i.img) : '') + '<span>' + esc(i.name) + '</span></label>').join('') : '<p class="muted small">' + t('addPiece') + '</p>') + '</div>';
    const fm = form({
      title: x ? t('edit') : t('newOutfit'), wide: true,
      fields: [
        { name: 'name', label: t('name'), value: x?.name, required: true },
        { name: 'occasion', label: t('occasion'), type: 'select', value: x?.occasion || 'daily', options: OCC.map(c => [c, t('occasions.' + c)]) },
        { name: 'date', label: t('planFor'), type: 'date', value: x?.date || el.dataset.date || '', full: true },
        { name: 'pieces', label: t('pickPieces'), type: 'html', html: pick, full: true }
      ],
      onSubmit: (v, f) => {
        v.items = [...f.querySelectorAll('input[name=pieces]:checked')].map(i => i.value);
        if (x) Object.assign(x, v); else w.outfits.push(Object.assign({ id: Store.uid() }, v));
        save(); re();
      },
      onDelete: x ? () => { w.outfits = w.outfits.filter(o => o !== x); save(); UI.closeModal(); re(); } : null
    });
    hydrate(fm);
  };

  /* ================= NOTES ================= */
  const COLS = ['ideas', 'inspiration', 'lists', 'remember', 'personal'];
  let nCol = 'all', nQ = '';
  Pages.notes = {
    render() {
      const q = nQ.toLowerCase();
      const ns = S().notes.filter(n => (nCol === 'all' || n.col === nCol) && (!q || (n.title + ' ' + n.body).toLowerCase().includes(q))).sort((a, b) => b.pinned - a.pinned || b.updated - a.updated);
      return '<header class="ph"><div><h1>' + t('notes') + '</h1><div class="sub">' + F.num(S().notes.length) + '</div></div><div class="acts"><button class="btn primary" data-a="noteForm">' + icon('plus') + t('newNote') + '</button></div></header>' +
        '<div class="row wrap" style="margin-bottom:16px;gap:12px"><div style="position:relative;flex:1;min-width:220px;max-width:360px"><input id="nSearch" type="search" data-in="nSearch" value="' + esc(nQ) + '" placeholder="' + t('search') + '" aria-label="' + t('search') + '"></div><div class="chips">' + ['all'].concat(COLS).map(c => '<button class="chip ' + (nCol === c ? 'on' : '') + '" data-a="nCol" data-c="' + c + '">' + (c === 'all' ? t('all') : t('cols.' + c)) + '</button>').join('') + '</div></div>' +
        '<div id="nList">' + list(ns) + '</div>';
    }
  };
  const list = ns => ns.length ? '<div class="notes">' + ns.map(n => '<article class="notecard" style="--c:var(--' + n.color + ')" data-a="noteForm" data-id="' + n.id + '" tabindex="0"><h4><span>' + esc(n.title || t('unnamed')) + '</span>' + (n.pinned ? icon('pin') : '') + '</h4><p>' + esc(n.body) + '</p><div class="meta">' + t('cols.' + n.col) + ' · ' + F.date(Store.D.key(new Date(n.updated)), { day: 'numeric', month: 'short' }) + '</div></article>').join('') + '</div>' : '<section class="card">' + empty(t('none'), 'note') + '</section>';
  Act.nCol = el => { nCol = el.dataset.c; re(); };
  Act.nSearch = el => {
    nQ = el.value; const q = nQ.toLowerCase();
    document.getElementById('nList').innerHTML = list(S().notes.filter(n => (nCol === 'all' || n.col === nCol) && (!q || (n.title + ' ' + n.body).toLowerCase().includes(q))).sort((a, b) => b.pinned - a.pinned || b.updated - a.updated));
  };
  Act.noteForm = el => {
    const s = S(), x = el.dataset.id ? s.notes.find(n => n.id === el.dataset.id) : null;
    form({
      title: x ? t('edit') : t('newNote'), wide: true,
      fields: [
        { name: 'title', label: t('title'), value: x?.title, full: true },
        { name: 'body', label: t('body'), type: 'textarea', rows: 8, value: x?.body, full: true },
        { name: 'col', label: t('collection'), type: 'select', value: x?.col || (nCol !== 'all' ? nCol : 'ideas'), options: COLS.map(c => [c, t('cols.' + c)]) },
        { name: 'pinned', label: t('pin'), type: 'checkbox', value: x?.pinned, text: t('pin') },
        { name: 'color', label: t('color'), type: 'colors', value: x?.color || 'butter', full: true }
      ],
      onSubmit: v => { if (!v.title && !v.body) return; v.updated = Date.now(); if (x) Object.assign(x, v); else s.notes.push(Object.assign({ id: Store.uid() }, v)); save(); re(); },
      onDelete: x ? () => { s.notes = s.notes.filter(n => n !== x); save(); UI.closeModal(); re(); } : null
    });
  };

  /* ================= IMPORTANT DATES ================= */
  const DT = ['birthday', 'deadline', 'appointment', 'event', 'milestone'];
  Pages.dates = {
    render() {
      const k = D.today();
      const all = S().dates.map(d => ({ d, n: D.nextOccurrence(d.date, d.yearly) }));
      const up = all.filter(x => x.n >= k).sort((a, b) => a.n.localeCompare(b.n)), past = all.filter(x => x.n < k).sort((a, b) => b.n.localeCompare(a.n));
      const row = ({ d, n }) => { const dd = D.diff(k, n); return '<div class="dcard" data-a="dateForm" data-id="' + d.id + '"><div class="cd" style="--c:var(--' + dateColor(d.type) + ')"><b>' + F.num(D.parse(n).getDate()) + '</b><small>' + F.date(n, { month: 'short' }) + '</small></div><div style="flex:1"><b style="font-weight:500">' + esc(d.title) + '</b><div class="muted small">' + t('dt.' + d.type) + ' · ' + F.date(n, { weekday: 'long', year: 'numeric' }) + ' · ' + F.hijri(n, { day: 'numeric', month: 'long' }) + (d.yearly ? ' · ↻' : '') + '</div></div><span class="tag ' + (dd <= 3 && dd >= 0 ? 'high' : '') + '">' + (dd === 0 ? t('isToday') : dd === 1 ? t('tomorrow') : dd > 0 ? F.num(dd) + ' ' + t('daysLeft') : F.date(n, { day: 'numeric', month: 'short' })) + '</span></div>'; };
      return '<header class="ph"><div><h1>' + t('dates') + '</h1><div class="sub">' + F.num(up.length) + ' ' + t('upcoming').toLowerCase() + '</div></div><div class="acts"><button class="btn primary" data-a="dateForm">' + icon('plus') + t('newDate') + '</button></div></header>' +
        '<div class="grid"><section class="card c8"><div class="card-h"><h3>' + t('upcoming') + '</h3></div>' + (up.length ? up.map(row).join('') : empty(t('none'), 'gift')) + '</section>' +
        '<section class="card c4"><div class="card-h"><h3>' + t('pastEntries') + '</h3></div>' + (past.length ? past.map(row).join('') : empty(t('none'), 'star')) + '</section></div>';
    }
  };
  Act.dateForm = el => {
    const s = S(), x = el.dataset.id ? s.dates.find(d => d.id === el.dataset.id) : null;
    form({
      title: x ? t('edit') : t('newDate'),
      fields: [
        { name: 'title', label: t('title'), value: x?.title, required: true, full: true },
        { name: 'date', label: t('date'), type: 'date', value: x?.date || el.dataset.date || D.today(), required: true },
        { name: 'type', label: t('type'), type: 'select', value: x?.type || 'event', options: DT.map(c => [c, t('dt.' + c)]) },
        { name: 'yearly', label: '', type: 'checkbox', value: x ? x.yearly : false, text: t('yearly'), full: true }
      ],
      onSubmit: v => { if (x) Object.assign(x, v); else s.dates.push(Object.assign({ id: Store.uid() }, v)); save(); re(); },
      onDelete: x ? () => { s.dates = s.dates.filter(d => d !== x); save(); UI.closeModal(); re(); } : null
    });
  };

  /* ================= SETTINGS ================= */
  Pages.settings = {
    render() {
      const st = S().settings;
      const seg = (key, opts) => '<div class="seg">' + opts.map(([v, l]) => '<button data-a="setSeg" data-k="' + key + '" data-v="' + v + '" class="' + (st[key] === v ? 'on' : '') + '">' + l + '</button>').join('') + '</div>';
      const inp = (key, type = 'text', extra = '') => '<input id="s_' + key + '" type="' + type + '" value="' + esc(st[key]) + '" data-ch="setVal" data-k="' + key + '" ' + extra + '>';
      const row = (l, c, id) => '<div class="set-row"><label' + (id ? ' for="s_' + id + '"' : '') + '>' + l + '</label><div>' + c + '</div></div>';
      return '<header class="ph"><div><h1>' + t('settings') + '</h1><div class="sub">' + t('tagline') + '</div></div></header><div class="grid">' +
        '<section class="card c6"><h3 style="margin-bottom:6px">' + t('profile') + '</h3>' + row(t('yourName'), inp('name'), 'name') + row(t('language'), seg('lang', [['en', 'English'], ['ar', 'العربية']])) + row(t('theme'), seg('theme', [['light', t('light')], ['dark', t('dark')], ['auto', t('auto')]])) + '</section>' +
        '<section class="card c6"><h3 style="margin-bottom:6px">' + t('location') + ' · ' + t('prayers') + '</h3>' + row(t('city'), inp('city'), 'city') + row(t('lat') + ' / ' + t('lng'), '<div class="row">' + inp('lat', 'number', 'step="0.0001"') + inp('lng', 'number', 'step="0.0001"') + '</div>') + row('', '<button class="btn sm" data-a="geo">' + icon('pin') + t('useLocation') + '</button>') +
        row(t('method'), '<select id="s_method" data-ch="setVal" data-k="method">' + Object.entries(Prayer.METHODS).map(([k, m]) => '<option value="' + k + '"' + (st.method === k ? ' selected' : '') + '>' + m.name + '</option>').join('') + '</select>', 'method') +
        row(t('asrMethod'), '<select id="s_asr" data-ch="setVal" data-k="asr"><option value="standard"' + (st.asr === 'standard' ? ' selected' : '') + '>' + t('asrStd') + '</option><option value="hanafi"' + (st.asr === 'hanafi' ? ' selected' : '') + '>' + t('asrHan') + '</option></select>', 'asr') + '</section>' +
        '<section class="card c6"><h3 style="margin-bottom:6px">' + t('targets') + '</h3>' + row(t('wakeGoal'), inp('wakeGoal', 'time'), 'wakeGoal') + row(t('windDown'), inp('windDown', 'time'), 'windDown') + row(t('weight') + ' · ' + t('start_') + ' / ' + t('goalW'), '<div class="row">' + inp('weightStart', 'number', 'step="0.1"') + inp('weightGoal', 'number', 'step="0.1"') + '</div>') + row(t('focusLen'), inp('focusLen', 'number', 'min="5" step="5"'), 'focusLen') +
        row(t('ramadanMode'), seg('ramadan', [['auto', t('auto')], ['on', t('on_')], ['off', t('off_')]])) + '<p class="muted small" style="margin:8px 0 0">' + t('dayStarts') + '</p></section>' +
        '<section class="card c6"><h3 style="margin-bottom:6px">' + t('bored') + '</h3><p class="muted small">' + t('ideasHint') + '</p><textarea rows="6" data-ch="setIdeas" aria-label="' + t('bored') + '">' + esc((st.ideas && st.ideas.length ? st.ideas : t('ideas')).join('\n')) + '</textarea><div class="row" style="margin-top:12px"><span class="sp"></span><button class="btn sm" data-a="addStarter">' + icon('flower') + t('addStarter') + '</button></div></section>' +
        '<section class="card c6"><h3 style="margin-bottom:6px">' + t('backup') + '</h3><p class="muted small">' + t('welcomeBody') + '</p><div class="row wrap"><button class="btn" data-a="exportData">' + icon('download') + t('exportData') + '</button><label class="btn" for="importFile">' + icon('upload') + t('importData') + '</label><input type="file" id="importFile" accept="application/json,.json" data-ch="importData" hidden></div>' +
        '<h3 style="margin:22px 0 6px">' + t('install') + '</h3><p class="muted small">' + t('installHint') + '</p><button class="btn sage" data-a="install">' + icon('download') + t('install') + '</button>' +
        '<div style="margin-top:22px"><button class="btn ghost danger-t" data-a="resetAll">' + icon('trash') + t('resetAll') + '</button></div></section></div>';
    }
  };
  Act.setSeg = el => { S().settings[el.dataset.k] = el.dataset.v; save(); Bloom.applyTheme(); Bloom.applyLang(); re(); };
  Act.setVal = el => { const n = el.type === 'number'; S().settings[el.dataset.k] = n ? +el.value : el.value; save(); if (el.dataset.k === 'focusLen' && S().timer && !S().timer.running) S().timer = null; };
  Act.setIdeas = el => { const v = el.value.split('\n').map(x => x.trim()).filter(Boolean); S().settings.ideas = v.length ? v : null; save(); UI.toast(t('saved')); };
  Act.addStarter = () => { Bloom.starter(); save(); UI.toast(t('saved')); };
  Act.geo = () => {
    if (!navigator.geolocation) return UI.toast('Location is not available');
    navigator.geolocation.getCurrentPosition(p => { const st = S().settings; st.lat = +p.coords.latitude.toFixed(4); st.lng = +p.coords.longitude.toFixed(4); if (st.city === 'Makkah' || st.city === 'Beirut') st.city = t('location'); save(); re(); UI.toast(t('saved')); }, () => UI.toast('Location permission was not given'));
  };
  Act.exportData = async () => {
    let photos = {}; try { photos = await Store.Photos.all(); } catch (e) { }
    const json = JSON.stringify({ app: 'bloom', v: 1, at: new Date().toISOString(), data: Store.data, photos });
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = 'bloom-backup-' + D.today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { }
    try { await navigator.clipboard.writeText(JSON.stringify({ app: 'bloom', v: 1, data: Store.data })); } catch (e) { }
    UI.toast(t('exported'));
  };
  Act.importData = el => {
    const f = el.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = async () => {
      try {
        const j = JSON.parse(r.result); if (!j.data || !j.data.settings) throw 0;
        Store.replace(j.data);
        if (j.photos) for (const k in j.photos) await Store.Photos.put(k, j.photos[k]);
        Bloom.applyTheme(); Bloom.applyLang(); re(); UI.toast(t('imported'));
      } catch (e) { UI.toast('That file is not a Bloom backup'); }
    };
    r.readAsText(f);
  };
  Act.install = async () => { const p = window.__installPrompt; if (p) { p.prompt(); window.__installPrompt = null; } else UI.toast(t('installHint')); };
  Act.resetAll = async () => { if (await UI.confirmBox(t('confirmReset'), t('resetAll'))) { Store.reset(); try { indexedDB.deleteDatabase('bloom-photos'); } catch (e) { } location.hash = 'dashboard'; Bloom.applyTheme(); Bloom.applyLang(); Bloom.render(); } };
})();
