/* Bloom — shell, router, shared calculations */
(function () {
  const { icon, esc } = UI, D = Store.D;
  const $ = s => document.querySelector(s);

  const NAV = [
    ['today', [['dashboard', 'sun'], ['prayers', 'moon'], ['planner', 'calendar'], ['focus', 'focus']]],
    ['grow', [['habits', 'sprout'], ['goals', 'target'], ['journal', 'journal'], ['progress', 'chart']]],
    ['life', [['wellbeing', 'heart'], ['time', 'clock'], ['wardrobe', 'hanger'], ['notes', 'note'], ['dates', 'gift']]]
  ];
  const TABS = [['dashboard', 'sun'], ['prayers', 'moon'], ['wellbeing', 'heart'], ['journal', 'journal']];
  const lbl = p => { const v = t('nav.' + p); return typeof v === 'string' && v !== 'nav.' + p ? v : t(p); };

  /* ---------- shared calculations ---------- */
  const Calc = {
    habitDue(h, k) { return !h.days || !h.days.length || h.days.includes(D.dow(k)); },
    streak(h) {
      let k = D.today(), n = 0;
      if (!h.log[k]) k = D.add(k, -1);
      for (let i = 0; i < 400; i++) {
        if (!Calc.habitDue(h, k)) { k = D.add(k, -1); continue; }
        if (h.log[k]) { n++; k = D.add(k, -1); } else break;
      }
      return n;
    },
    habitRate(h, days) {
      let due = 0, done = 0;
      days.forEach(k => { if (k < (h.created || '0000') ) return; if (Calc.habitDue(h, k)) { due++; if (h.log[k]) done++; } });
      return due ? done / due : null;
    },
    /* prayer status: 'on' (on time), 'late', 'miss'; old saves used true */
    ps(v) { return v === true ? 'on' : (v === 'on' || v === 'late' || v === 'miss') ? v : null; },
    prayDay(p) { if (!p) return 0; return Prayer.FIVE.reduce((a, x) => a + ({ on: 1, late: .6 }[Calc.ps(p[x])] || 0), 0) / 5; },
    /* daily bloom score: average of the parts of that day */
    score(k) {
      const s = Store.data, parts = [], dd = (s.day || {})[k] || {}, isT = k === D.today(), p = s.prayers[k];
      const tasks = s.tasks.filter(x => x.date === k), wo = (s.workouts || []).some(w => w.date === k), j = s.journal[k];
      const any = (p && Object.keys(p).length) || Object.keys(dd).length || tasks.length || wo || j || s.habits.some(h => h.log[k]);
      if (!any && !isT) return { pct: null, parts };
      parts.push(['prayers', Calc.prayDay(p)]);
      parts.push(['quran', dd.quran ? 1 : 0]);
      if (!dd.light) {
        if (tasks.length) parts.push(['tasks', tasks.filter(x => x.done).length / tasks.length]);
        const hs = s.habits.filter(h => Calc.habitDue(h, k) && k >= (h.created || '0000'));
        if (hs.length) parts.push(['habits', hs.filter(h => h.log[k]).length / hs.length]);
        parts.push(['workout', wo ? 1 : 0]);
        parts.push(['skin', ((dd.skinAM ? 1 : 0) + (dd.skinPM ? 1 : 0)) / 2]);
        parts.push(['journal', j && (((j.qa || []).some(x => x && x.trim())) || j.text || j.mood != null) ? 1 : 0]);
      }
      return { pct: parts.reduce((a, b) => a + b[1], 0) / parts.length, parts };
    },
    focusMinutes(k) { return Store.data.time.filter(x => x.date === k && x.source === 'focus').reduce((a, b) => a + b.minutes, 0); },
    moodFace(i, on) {
      const mouths = ['M8.5 16.5q3.5-3 7 0', 'M8.5 16q3.5-1.5 7 0', 'M8.5 15.5h7', 'M8.5 14.8q3.5 2.2 7 0', 'M8 14.2q4 4 8 0'];
      const fills = ['var(--lavender)', 'var(--sky)', 'var(--butter)', 'var(--peach)', 'var(--rose)'];
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="' + (on ? fills[i] : 'none') + '" stroke="currentColor" stroke-width="1.3"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/><path d="' + mouths[i] + '" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
    }
  };

  const Art = {
    bouquet: '<svg class="art" viewBox="0 0 260 240" aria-hidden="true"><g fill="none" stroke-linecap="round">' +
      '<path d="M130 230c-4-50-2-90 6-128" stroke="#8FA382" stroke-width="3"/><path d="M128 230c-20-40-38-70-62-92" stroke="#8FA382" stroke-width="3"/><path d="M132 230c18-44 42-74 70-90" stroke="#8FA382" stroke-width="3"/><path d="M130 230c-2-30 8-56 24-70" stroke="#8FA382" stroke-width="2.4"/></g>' +
      '<path d="M120 170c-26-6-40-26-38-44 22 4 36 22 38 44z" fill="#B7C8AE"/><path d="M140 188c22-14 46-14 58-4-18 14-40 14-58 4z" fill="#C9D6C0"/><path d="M110 200c-24 2-40-8-46-20 20-4 38 4 46 20z" fill="#C9D6C0"/>' +
      '<g transform="translate(136 86)"><path d="M-24 4c0-22 10-36 24-40 14 4 24 18 24 40 0 16-10 26-24 26s-24-10-24-26z" fill="#E7B8BA"/><path d="M-24 4c8-10 16-12 24-4 8-8 16-6 24 4" fill="none" stroke="#C98F95" stroke-width="2"/><path d="M0 -36c-6 12-6 26 0 36 6-10 6-24 0-36z" fill="#DCA3A7"/></g>' +
      '<g transform="translate(62 130)"><path d="M-18 2c0-16 8-27 18-30 10 3 18 14 18 30 0 12-8 19-18 19s-18-7-18-19z" fill="#D9D0EC"/><path d="M-18 2c6-8 12-9 18-3 6-6 12-5 18 3" fill="none" stroke="#B3A6D4" stroke-width="2"/></g>' +
      '<g transform="translate(204 134)"><path d="M-18 2c0-16 8-27 18-30 10 3 18 14 18 30 0 12-8 19-18 19s-18-7-18-19z" fill="#F6D2BE"/><path d="M-18 2c6-8 12-9 18-3 6-6 12-5 18 3" fill="none" stroke="#E2AE92" stroke-width="2"/></g>' +
      '<g transform="translate(156 150)"><circle r="12" fill="#F5E3B3"/><circle r="4" fill="#E8C978"/></g>' +
      '<g fill="#F8E6E5"><circle cx="40" cy="60" r="5"/><circle cx="222" cy="70" r="4"/><circle cx="190" cy="30" r="3"/></g></svg>'
  };

  /* ---------- theme & language ---------- */
  const mq = matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const th = Store.data.settings.theme, dark = th === 'dark' || (th === 'auto' && mq.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#1F1A1C' : '#FBF7F1';
  }
  mq.addEventListener && mq.addEventListener('change', applyTheme);
  function applyLang() {
    const ar = Store.data.settings.lang === 'ar';
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
  }

  /* ---------- shell ---------- */
  function route() { const h = location.hash.slice(1); return Pages[h] ? h : 'dashboard'; }
  function drawShell() {
    const r = route();
    $('#side').innerHTML = '<a class="brand" href="#dashboard"><span class="logo">' + icon('tulip') + '</span><span><b>Bloom</b><small>' + t('tagline') + '</small></span></a>' +
      NAV.map(([g, items]) => '<div class="nav-g">' + t(g) + '</div><nav class="nav">' + items.map(([p, ic]) => '<a href="#' + p + '" class="' + (p === r ? 'on' : '') + '">' + icon(ic) + lbl(p) + '</a>').join('') + '</nav>').join('') +
      '<div class="grow"></div><nav class="nav"><a href="#settings" class="' + (r === 'settings' ? 'on' : '') + '">' + icon('gear') + t('settings') + '</a></nav><div class="side-foot">' + t('oneDay') + '</div>';
    const inTabs = TABS.some(x => x[0] === r);
    $('#tabbar').innerHTML = TABS.map(([p, ic]) => '<a href="#' + p + '" class="' + (p === r ? 'on' : '') + '">' + icon(ic) + '<span>' + lbl(p) + '</span></a>').join('') +
      '<button data-a="sheet" class="' + (inTabs ? '' : 'on') + '">' + icon('grid') + '<span>' + t('more') + '</span></button>';
  }
  let lastRoute = null;
  function render() {
    const r = route(), main = $('#main');
    main.classList.toggle('enter', r !== lastRoute); lastRoute = r;
    drawShell();
    if (!Store.data.settings.onboarded) { main.innerHTML = welcome(); return; }
    main.innerHTML = Pages[r].render();
    Pages[r].mount && Pages[r].mount(main);
    document.title = lbl(r) + ' · Bloom';
  }
  function rerender() { const y = scrollY; render(); scrollTo(0, y); }

  function welcome() {
    return '<section class="welcome">' + Art.bouquet.replace('class="art"', 'class="art"') + '<h1>' + t('welcomeTitle') + '</h1><p>' + t('welcomeBody') + '</p>' +
      '<div class="field" style="max-width:340px;margin:22px auto 0;text-align:start"><label for="wName">' + t('yourName') + '</label><input id="wName" autocomplete="given-name"></div>' +
      '<div class="row wrap" style="justify-content:center;margin-top:18px"><div class="seg"><button data-a="wlang" data-v="en" class="' + (Store.data.settings.lang === 'en' ? 'on' : '') + '">English</button><button data-a="wlang" data-v="ar" class="' + (Store.data.settings.lang === 'ar' ? 'on' : '') + '">العربية</button></div></div>' +
      '<div class="row wrap" style="justify-content:center;margin-top:22px"><button class="btn primary" data-a="begin">' + icon('flower') + t('begin') + '</button></div></section>';
  }

  /* a starter plan: real habits and routines, no fake history */
  function starter() {
    const s = Store.data, k = D.today(), u = Store.uid, ar = s.settings.lang === 'ar', L = (en, a) => ar ? a : en;
    const has = (arr, f) => arr.some(f);
    const hab = (name, cat, color, mini) => { if (!has(s.habits, h => h.name === name)) s.habits.push({ id: u(), name, cat, color, days: [], log: {}, created: k, mini }); };
    hab(L('Night prayer', 'قيام الليل'), 'spiritual', 'sage', L('2 rakʿahs', 'ركعتان'));
    hab(L('Phone-free hour', 'ساعة بدون هاتف'), 'self', 'lavender', L('just 15 minutes', '١٥ دقيقة فقط'));
    hab(L('Check on someone I love', 'أطمئنّ على شخص أحبّه'), 'self', 'rose', L('one message', 'رسالة واحدة'));
    hab(L('Tidy my room', 'أرتّب غرفتي'), 'home', 'butter', L('just my desk', 'المكتب فقط'));
    if (!s.routines.length) s.routines.push(
      { id: u(), name: L('Slow morning', 'صباح هادئ'), part: 'morning', steps: [L('Coffee, then open Bloom', 'القهوة ثم Bloom'), L('Pray Dhuhr', 'صلاة الظهر'), L('Pick 3 things for today', 'اختيار ٣ أشياء لليوم'), L('Morning skincare', 'العناية الصباحية بالبشرة')].map(text => ({ id: u(), text })), log: {} },
      { id: u(), name: L('Wind down', 'استرخاء'), part: 'evening', steps: [L('Night skincare', 'العناية الليلية بالبشرة'), L('Night prayer', 'قيام الليل'), L("Answer today's questions", 'أسئلة اليوم'), L('Phone away, sleep', 'الهاتف بعيدًا، ثم النوم')].map(text => ({ id: u(), text })), log: {} });
    if (!has(s.goals, g => g.area === 'health' && g.kind === 'weight')) s.goals.push({ id: u(), kind: 'weight', title: L('Reach my goal weight', 'الوصول إلى وزني المستهدف'), why: L('Stronger, healthier, more energy.', 'أقوى وأصحّ وطاقة أكثر.'), term: 'long', area: 'health', deadline: '', milestones: [] });
    if (!has(s.goals, g => /intern|تدريب/i.test(g.title))) s.goals.push({ id: u(), title: L('Find an internship (3+ months)', 'إيجاد تدريب (٣ أشهر أو أكثر)'), why: L('My first step into software engineering.', 'خطوتي الأولى في هندسة البرمجيات.'), term: 'short', area: 'study', deadline: '', milestones: [L('List companies to apply to', 'قائمة الشركات'), L('Send applications', 'إرسال الطلبات'), L('Interviews', 'المقابلات'), L('Accept an offer', 'قبول عرض')].map(text => ({ id: u(), text, done: false })) });
  }

  /* ---------- global actions ---------- */
  const Act = window.Act = window.Act || {};
  Act.sheet = () => {
    const sh = $('#sheet'), bk = $('#sheetBack');
    sh.innerHTML = '<div class="sheet-grid">' + NAV.flatMap(g => g[1]).concat([['settings', 'gear']]).map(([p, ic]) => '<a href="#' + p + '">' + icon(ic) + lbl(p) + '</a>').join('') + '</div>';
    sh.hidden = bk.hidden = false;
  };
  const closeSheet = () => { $('#sheet').hidden = $('#sheetBack').hidden = true; };
  Act.wlang = el => { Store.data.settings.lang = el.dataset.v; applyLang(); const n = $('#wName').value; render(); $('#wName').value = n; };
  Act.begin = el => {
    const s = Store.data.settings; s.name = $('#wName').value.trim(); s.onboarded = true;
    s.started = D.today();
    starter();
    Store.save(); render();
  };

  document.addEventListener('click', e => {
    if (e.target.closest('#sheetBack') || e.target.closest('#sheet a')) closeSheet();
    if (e.target.id === 'modalBack') UI.closeModal();
    const el = e.target.closest('[data-a]');
    if (el && Act[el.dataset.a]) { e.preventDefault(); Act[el.dataset.a](el, e); }
  });
  document.addEventListener('change', e => { const el = e.target.closest('[data-ch]'); if (el && Act[el.dataset.ch]) Act[el.dataset.ch](el, e); });
  document.addEventListener('input', e => { const el = e.target.closest('[data-in]'); if (el && Act[el.dataset.in]) Act[el.dataset.in](el, e); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modalBack').hidden) UI.closeModal(); if (e.key === 'Escape') closeSheet(); });
  addEventListener('hashchange', () => { closeSheet(); render(); scrollTo(0, 0); $('#main').focus({ preventScroll: true }); });

  /* a single heartbeat for timers & countdowns */
  setInterval(() => { Object.values(Pages).forEach(p => p.tick && p.tick()); }, 1000);
  /* re-render when the day changes */
  let lastDay = D.today();
  setInterval(() => { if (D.today() !== lastDay) { lastDay = D.today(); rerender(); } }, 60000);

  window.Bloom = { Calc, Art, render, rerender, applyTheme, applyLang, route, starter, lbl };

  applyTheme(); applyLang(); render();

  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__installPrompt = e; });
})();
