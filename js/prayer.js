/* Bloom — offline prayer times (astronomical calculation, after the PrayTimes.org method) */
(function () {
  const METHODS = {
    mwl: { name: 'Muslim World League', fajr: 18, isha: 17 },
    isna: { name: 'ISNA (North America)', fajr: 15, isha: 15 },
    egypt: { name: 'Egyptian General Authority', fajr: 19.5, isha: 17.5 },
    makkah: { name: 'Umm al-Qura, Makkah', fajr: 18.5, ishaMin: 90 },
    karachi: { name: 'University of Karachi', fajr: 18, isha: 18 },
    dubai: { name: 'Dubai', fajr: 18.2, isha: 18.2 }
  };
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const sin = d => Math.sin(rad(d)), cos = d => Math.cos(rad(d)), tan = d => Math.tan(rad(d));
  const asin = x => deg(Math.asin(x)), acos = x => deg(Math.acos(x)), atan2 = (y, x) => deg(Math.atan2(y, x)), acot = x => deg(Math.atan(1 / x));
  const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }
  function sunPos(jd) {
    const D = jd - 2451545.0;
    const g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
    const L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360);
    const e = 23.439 - 0.00000036 * D;
    const RA = fix(atan2(cos(e) * sin(L), cos(L)) / 15, 24);
    return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - RA };
  }

  function compute(date, lat, lng, methodKey = 'mwl', asrKey = 'standard') {
    const m = METHODS[methodKey] || METHODS.mwl;
    const jd = julian(date.getFullYear(), date.getMonth() + 1, date.getDate()) - lng / (15 * 24);
    const mid = t => fix(12 - sunPos(jd + t).eqt, 24);
    const angleTime = (angle, t, ccw) => {
      const decl = sunPos(jd + t).decl, noon = mid(t);
      const T = acos((-sin(angle) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat))) / 15;
      return noon + (ccw ? -T : T);
    };
    const asrT = (factor, t) => {
      const decl = sunPos(jd + t).decl;
      return angleTime(-acot(factor + tan(Math.abs(lat - decl))), t);
    };
    const f = asrKey === 'hanafi' ? 2 : 1;
    const tz = -new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12).getTimezoneOffset() / 60;
    let times = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
    for (let i = 0; i < 2; i++) {
      const p = k => times[k] / 24;
      times = {
        fajr: angleTime(m.fajr, p('fajr'), true),
        sunrise: angleTime(0.833, p('sunrise'), true),
        dhuhr: mid(p('dhuhr')),
        asr: asrT(f, p('asr')),
        maghrib: angleTime(0.833, p('maghrib')),
        isha: m.ishaMin ? 0 : angleTime(m.isha, p('isha'))
      };
      if (m.ishaMin) times.isha = times.maghrib + m.ishaMin / 60;
    }
    const out = {};
    for (const k in times) {
      let h = times[k] + tz - lng / 15;
      if (k === 'dhuhr') h += 1 / 60;          // a safety minute after zenith
      if (!isFinite(h)) { out[k] = null; continue; }
      h = fix(h + 0.5 / 60, 24);              // round to nearest minute
      const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), Math.floor(h), Math.floor((h % 1) * 60));
      out[k] = d;
    }
    return out;
  }

  const ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const FIVE = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  function forDay(key) {
    const s = Store.data.settings;
    return compute(Store.D.parse(key), +s.lat, +s.lng, s.method, s.asr);
  }
  function next(now = new Date()) {
    const k = Store.D.key(now), today = forDay(k);
    for (const p of FIVE) if (today[p] && today[p] > now) return { name: p, at: today[p] };
    const tm = forDay(Store.D.add(k, 1));
    return { name: 'fajr', at: tm.fajr };
  }

  window.Prayer = { METHODS, compute, forDay, next, ORDER, FIVE };
})();
