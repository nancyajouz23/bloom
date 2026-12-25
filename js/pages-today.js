/* Bloom — Today: dashboard, planner, focus room */
(function () {
  const Pages = window.Pages = window.Pages || {};
  const Act = window.Act = window.Act || {};
  const { icon, esc, form, ring, empty } = UI, D = Store.D, S = () => Store.data, F = I18n.fmt;
  const save = () => Store.save(), re = () => Bloom.rerender();

  /* ---------- shared item helpers ---------- */
  function dayItems(k) {
    const s = S();
    const dates = s.dates.filter(d => (d.yearly ? d.date.slice(5) === k.slice(5) && d.date <= k : d.date === k));
    return {
      events: s.events.filter(e => e.date === k).sort((a, b) => (a.time || '').localeCompare(b.time || '')),
      tasks: s.tasks.filter(x => x.date === k).sort((a, b) => a.done - b.done || prioN(a) - prioN(b) || (a.time || '99').localeCompare(b.time || '99')),
      dates, outfits: s.wardrobe.outfits.filter(o => o.date === k)
    };
  }
  const prioN = x => ({ high: 0, med: 1, low: 2 }[x.priority] ?? 1);

  function taskRow(x) {
    const g = x.goalId && S().goals.find(g => g.id === x.goalId);
    return '<li class="li ' + (x.done ? 'done' : '') + '"><input type="checkbox" class="chk" data-ch="toggleTask" data-id="' + x.id + '"' + (x.done ? ' checked' : '') + ' aria-label="' + esc(x.title) + '"><div class="tx"><b>' + esc(x.title) + '</b><span class="meta">' + [x.time ? F.hhmm(x.time) : '', g ? icon('target') + ' ' + esc(g.title) : ''].filter(Boolean).join(' · ') + '</span></div><span class="tag ' + x.priority + '">' + t(x.priority) + '</span><button class="icon-btn" data-a="taskForm" data-id="' + x.id + '" aria-label="' + t('edit') + '">' + icon('edit') + '</button></li>';
  }
  Act.toggleTask = el => { const x = S().tasks.find(x => x.id === el.dataset.id); if (x) { x.done = el.checked; save(); setTimeout(re, 250); } };
  Act.taskForm = el => {
    const s = S(), x = el.dataset.id ? s.tasks.find(x => x.id === el.dataset.id) : null;
    form({
      title: x ? t('edit') : t('addTask'),
      fields: [
        { name: 'title', label: t('title'), value: x?.title, required: true, full: true },
        { name: 'date', label: t('date'), type: 'date', value: x?.date || el.dataset.date || D.today() },
        { name: 'time', label: t('time_'), type: 'time', value: x?.time },
        { name: 'priority', label: t('priority'), type: 'select', value: x?.priority || 'med', options: ['high', 'med', 'low'].map(p => [p, t(p)]) },
        { name: 'goalId', label: t('goal'), type: 'select', value: x?.goalId || el.dataset.goal || '', options: [['', t('noGoal')]].concat(s.goals.map(g => [g.id, g.title])) },
        { name: 'note', label: t('note'), type: 'textarea', rows: 2, value: x?.note, full: true }
      ],
      onSubmit: v => { if (x) Object.assign(x, v); else s.tasks.push(Object.assign({ id: Store.uid(), done: false }, v)); save(); re(); },
      onDelete: x ? () => { s.tasks = s.tasks.filter(y => y !== x); save(); UI.closeModal(); re(); } : null
    });
  };
  Act.eventForm = el => {
    const s = S(), x = el.dataset.id ? s.events.find(x => x.id === el.dataset.id) : null;
    form({
      title: x ? t('edit') : t('addEvent'),
      fields: [
        { name: 'title', label: t('title'), value: x?.title, required: true, full: true },
        { name: 'date', label: t('date'), type: 'date', value: x?.date || el.dataset.date || D.today(), full: true },
        { name: 'time', label: t('time_'), type: 'time', value: x?.time },
        { name: 'end', label: t('end'), type: 'time', value: x?.end },
        { name: 'note', label: t('note'), type: 'textarea', rows: 2, value: x?.note, full: true }
      ],
      onSubmit: v => { if (x) Object.assign(x, v); else s.events.push(Object.assign({ id: Store.uid() }, v)); save(); re(); },
      onDelete: x ? () => { s.events = s.events.filter(y => y !== x); save(); UI.closeModal(); re(); } : null
    });
  };
  Act.mood = el => {
    const s = S(), k = el.dataset.date || D.today(); s.journal[k] = s.journal[k] || { text: '', grateful: ['', '', ''] };
    s.journal[k].mood = +el.dataset.m; save(); re();
  };
  Act.habitToday = el => {
    const h = S().habits.find(h => h.id === el.dataset.id), k = el.dataset.date || D.today();
    if (!h) return; if (h.log[k]) delete h.log[k]; else h.log[k] = true; save(); setTimeout(re, 200);
  };

  Act.go = el => { location.hash = el.dataset.to; };
  const dateColor = ty => ({ birthday: 'rose-l', deadline: 'butter', appointment: 'sky', event: 'lavender', milestone: 'sage-l' }[ty] || 'rose-l');
  window.dateColor = dateColor;

  /* ================= PLANNER ================= */
  const pl = { view: 'month', sel: D.today(), cur: D.today() };
  const order = [1, 2, 3, 4, 5, 6, 0];
  function cellItems(k) {
    const it = dayItems(k);
    return it.dates.map(d => ['peach', d.title]).concat(it.events.map(e => ['lavender', (e.time ? F.hhmm(e.time) + ' ' : '') + e.title]), it.tasks.map(x => [x.done ? 'sage-l' : 'rose-l', x.title]), it.outfits.map(o => ['rose', o.name]));
  }
  Pages.planner = {
    render() {
      const k = pl.cur, base = D.parse(k);
      let title, body;
      if (pl.view === 'month') {
        title = F.date(k, { month: 'long', year: 'numeric' });
        const first = D.key(new Date(base.getFullYear(), base.getMonth(), 1)), start = D.weekStart(first);
        const days = D.range(start, 42).filter((d, i) => i < 35 || D.parse(d).getMonth() === base.getMonth());
        body = '<div class="cal">' + order.map(i => '<div class="wd">' + t('wDays')[i] + '</div>').join('') + days.map(d => {
          const its = cellItems(d), dd = D.parse(d);
          return '<button class="d ' + (dd.getMonth() !== base.getMonth() ? 'out ' : '') + (d === D.today() ? 'today ' : '') + (d === pl.sel ? 'sel' : '') + '" data-a="plSel" data-d="' + d + '"><span class="n">' + F.num(dd.getDate()) + '<small>' + F.hijriDay(d) + '</small></span>' + its.slice(0, 3).map(([c, tx]) => '<span class="ev" style="--c:var(--' + c + ')">' + esc(tx) + '</span>').join('') + (its.length > 3 ? '<small class="muted">+' + (its.length - 3) + '</small>' : '') + '</button>';
        }).join('') + '</div>';
      } else if (pl.view === 'week') {
        const ws = D.weekStart(k), days = D.range(ws, 7);
        title = F.date(days[0], { day: 'numeric', month: 'short' }) + ' – ' + F.date(days[6], { day: 'numeric', month: 'short', year: 'numeric' });
        body = '<div class="week">' + days.map(d => '<div class="wcol ' + (d === D.today() ? 'today ' : '') + (d === pl.sel ? 'sel' : '') + '" data-a="plSel" data-d="' + d + '"><h4><span>' + F.date(d, { weekday: 'short', day: 'numeric' }) + '</span><small class="muted">' + F.hijriDay(d) + '</small></h4>' + cellItems(d).map(([c, tx]) => '<div class="it" style="--c:var(--' + c + ')">' + esc(tx) + '</div>').join('') + '</div>').join('') + '</div>';
      } else {
        title = F.date(k, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        pl.sel = k; body = '';
      }
      const it = dayItems(pl.sel);
      const agenda = '<section class="card ' + (pl.view === 'day' ? 'c12' : 'c4') + '"><div class="card-h"><div><h3>' + F.date(pl.sel, { weekday: 'long', day: 'numeric', month: 'long' }) + '</h3><div class="muted small">' + F.hijri(pl.sel) + '</div></div></div>' +
        '<div class="row wrap" style="margin-bottom:10px"><button class="btn sm" data-a="taskForm" data-date="' + pl.sel + '">' + icon('plus') + t('task') + '</button><button class="btn sm" data-a="eventForm" data-date="' + pl.sel + '">' + icon('plus') + t('event') + '</button><button class="btn sm" data-a="dateForm" data-date="' + pl.sel + '">' + icon('plus') + t('importantDate') + '</button></div>' +
        (it.events.length + it.tasks.length + it.dates.length + it.outfits.length ? '<ul class="list">' +
          it.dates.map(d => '<li class="li"><span class="dot" style="--c:var(--peach)"></span><div class="tx"><b>' + esc(d.title) + '</b><span class="meta">' + t('dt.' + d.type) + '</span></div><button class="icon-btn" data-a="dateForm" data-id="' + d.id + '">' + icon('edit') + '</button></li>').join('') +
          it.events.map(e => '<li class="li"><span class="dot" style="--c:var(--lavender)"></span><div class="tx"><b>' + esc(e.title) + '</b><span class="meta">' + [F.hhmm(e.time), F.hhmm(e.end)].filter(Boolean).join(' – ') + (e.note ? ' · ' + esc(e.note) : '') + '</span></div><button class="icon-btn" data-a="eventForm" data-id="' + e.id + '">' + icon('edit') + '</button></li>').join('') +
          it.tasks.map(taskRow).join('') +
          it.outfits.map(o => '<li class="li"><span class="dot" style="--c:var(--rose)"></span><div class="tx"><b>' + t('outfit') + ': ' + esc(o.name) + '</b></div></li>').join('') + '</ul>' : empty(t('noEvents'), 'calendar')) + '</section>';

      return '<header class="ph"><div><h1>' + t('planner') + '</h1><div class="sub">' + esc(title) + '</div></div><div class="acts"><div class="seg">' + ['day', 'week', 'month'].map(v => '<button data-a="plView" data-v="' + v + '" class="' + (pl.view === v ? 'on' : '') + '">' + t(v) + '</button>').join('') + '</div>' +
        '<button class="icon-btn" data-a="plMove" data-n="-1" aria-label="' + t('prev') + '">' + icon('left', 'flip') + '</button><button class="btn sm" data-a="plMove" data-n="0">' + t('goToday') + '</button><button class="icon-btn" data-a="plMove" data-n="1" aria-label="' + t('next') + '">' + icon('right', 'flip') + '</button></div></header>' +
        '<div class="grid">' + (body ? '<section class="card c8">' + body + '</section>' : '') + agenda + '</div>';
    }
  };
  Act.plView = el => { pl.view = el.dataset.v; pl.cur = pl.sel; re(); };
  Act.plSel = el => { pl.sel = el.dataset.d; re(); };
  Act.plMove = el => {
    const n = +el.dataset.n;
    if (!n) { pl.cur = pl.sel = D.today(); }
    else if (pl.view === 'month') { const d = D.parse(pl.cur); d.setDate(1); d.setMonth(d.getMonth() + n); pl.cur = D.key(d); }
    else if (pl.view === 'week') { pl.cur = D.add(pl.cur, 7 * n); pl.sel = D.add(pl.sel, 7 * n); }
    else { pl.cur = pl.sel = D.add(pl.cur, n); }
    re();
  };

  /* ================= FOCUS ROOM ================= */
  const MODES = { focus: 'focusLen', short: 'shortLen', long: 'longLen' };
  const lenOf = m => (+S().settings[MODES[m]] || 25) * 60000;
  function tm() { if (!S().timer) S().timer = { mode: 'focus', running: false, left: lenOf('focus'), endAt: 0, taskId: '', label: '', count: 0 }; return S().timer; }
  function leftMs(T) { return T.running ? Math.max(0, T.endAt - Date.now()) : T.left; }
  function chime() {
    try {
      const a = new (window.AudioContext || window.webkitAudioContext)();
      [659.25, 783.99, 1046.5].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, a.currentTime + i * .18); g.gain.linearRampToValueAtTime(.18, a.currentTime + i * .18 + .02); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + i * .18 + 1.2); o.connect(g).connect(a.destination); o.start(a.currentTime + i * .18); o.stop(a.currentTime + i * .18 + 1.3); });
    } catch (e) { }
  }
  function finish(T) {
    const s = S();
    if (T.mode === 'focus') {
      const task = s.tasks.find(x => x.id === T.taskId);
      s.time.push({ id: Store.uid(), date: D.today(), minutes: Math.round(lenOf('focus') / 60000), cat: 'focus', label: task ? task.title : (T.label || t('focusSession')), source: 'focus', taskId: T.taskId || '' });
      T.count++;
      T.mode = T.count % 4 === 0 ? 'long' : 'short';
      UI.toast(t('sessionDone'));
    } else { T.mode = 'focus'; UI.toast(t('breakDone')); }
    T.running = false; T.left = lenOf(T.mode);
    chime();
    try { if (window.Notification && Notification.permission === 'granted') new Notification('Bloom', { body: T.mode === 'focus' ? t('breakDone') : t('sessionDone'), icon: 'icons/icon-192.png' }); } catch (e) { }
    save();
    if (Bloom.route() === 'focus') re();
  }
  Pages.focus = {
    render() {
      const s = S(), T = tm(), k = D.today(), left = leftMs(T), total = lenOf(T.mode);
      const mm = String(Math.floor(left / 60000)).padStart(2, '0'), ss = String(Math.floor(left % 60000 / 1000)).padStart(2, '0');
      const open = s.tasks.filter(x => !x.done && x.date <= k).slice(-30);
      const sessions = s.time.filter(x => x.date === k && x.source === 'focus');
      const week = D.last(7);
      const mx = Math.max(25, ...week.map(Bloom.Calc.focusMinutes));
      return '<header class="ph"><div><h1>' + t('focus') + '</h1><div class="sub">' + t('oneDay') + '</div></div></header>' +
        '<div class="focus-wrap"><section class="timer ' + (T.mode !== 'focus' ? 'brk' : '') + '">' +
        '<div class="seg">' + Object.keys(MODES).map(m => '<button data-a="fMode" data-m="' + m + '" class="' + (T.mode === m ? 'on' : '') + '">' + t(m === 'focus' ? 'focusSession' : m === 'short' ? 'shortBreak' : 'longBreak') + '</button>').join('') + '</div>' +
        '<div class="face">' + ring(1 - left / total, 320, 12, '', T.mode !== 'focus' ? 'sage' : '').replace('<svg', '<svg id="fRing"') + '<div class="tnum"><div><b id="fTime">' + mm + ':' + ss + '</b><span>' + F.num(T.count) + ' · ' + t('sessionsToday') + ': ' + F.num(sessions.length) + '</span></div></div></div>' +
        '<div class="field" style="width:100%;max-width:340px"><label for="fTask">' + t('workingOn') + '</label><select id="fTask" data-ch="fTask"><option value="">' + t('focusSession') + '</option>' + open.map(x => '<option value="' + x.id + '"' + (T.taskId === x.id ? ' selected' : '') + '>' + esc(x.title) + '</option>').join('') + '</select></div>' +
        '<div class="ctrl"><button class="btn primary" data-a="fGo" style="min-width:140px">' + icon(T.running ? 'pause' : 'play') + (T.running ? t('pause') : left < total ? t('resume') : t('start')) + '</button><button class="btn" data-a="fReset">' + t('reset') + '</button><button class="btn ghost" data-a="fSkip">' + t('skip') + '</button></div></section>' +
        '<div class="stack-s" style="display:grid;gap:18px;align-content:start"><section class="card"><div class="card-h"><h3>' + t('focusedToday') + '</h3></div><div class="stat"><span class="big">' + D.hm(Bloom.Calc.focusMinutes(k)) + '</span></div>' +
        (sessions.length ? '<ul class="list" style="margin-top:10px">' + sessions.slice().reverse().map(x => '<li class="li"><span class="dot" style="--c:var(--rose)"></span><div class="tx"><b>' + esc(x.label) + '</b></div><span class="meta">' + D.hm(x.minutes) + '</span></li>').join('') + '</ul>' : '') + '</section>' +
        '<section class="card"><div class="card-h"><h3>' + t('last7') + '</h3></div><div class="vbars">' + week.map(d => { const v = Bloom.Calc.focusMinutes(d); return '<div class="vb ' + (d === k ? 'today' : '') + '"><i style="height:' + Math.round(v / mx * 100) + '%" data-v="' + (v ? D.hm(v) : '') + '"></i>' + F.date(d, { weekday: 'narrow' }) + '</div>'; }).join('') + '</div></section></div></div>';
    },
    tick() {
      const T = S().timer; if (!T || !T.running) return;
      const left = leftMs(T);
      if (left <= 0) return finish(T);
      const el = document.getElementById('fTime'); if (!el) return;
      el.textContent = String(Math.floor(left / 60000)).padStart(2, '0') + ':' + String(Math.floor(left % 60000 / 1000)).padStart(2, '0');
      const fg = document.querySelector('#fRing .ring-fg'); if (fg) { const c = +fg.getAttribute('stroke-dasharray'); fg.setAttribute('stroke-dashoffset', c * (left / lenOf(T.mode))); }
      document.title = el.textContent + ' · Bloom';
    }
  };
  Act.fGo = () => {
    const T = tm();
    if (T.running) { T.left = leftMs(T); T.running = false; }
    else { T.endAt = Date.now() + T.left; T.running = true; try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission(); } catch (e) { } }
    save(); re();
  };
  Act.fReset = () => { const T = tm(); T.running = false; T.left = lenOf(T.mode); save(); re(); };
  Act.fSkip = () => { const T = tm(); T.mode = T.mode === 'focus' ? 'short' : 'focus'; T.running = false; T.left = lenOf(T.mode); save(); re(); };
  Act.fMode = el => { const T = tm(); T.mode = el.dataset.m; T.running = false; T.left = lenOf(T.mode); save(); re(); };
  Act.fTask = el => { tm().taskId = el.value; save(); };

  window.Today = { dayItems, taskRow };
})();
