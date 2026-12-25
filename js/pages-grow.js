/* Bloom — Grow: habits & routines, goals, journal, progress */
(function () {
  const Pages = window.Pages = window.Pages || {};
  const Act = window.Act = window.Act || {};
  const { icon, esc, form, ring, empty } = UI, D = Store.D, S = () => Store.data, F = I18n.fmt;
  const save = () => Store.save(), re = () => Bloom.rerender();
  const CATS = ['self', 'health', 'spiritual', 'study', 'home'];
  const catL = c => t('cat' + c[0].toUpperCase() + c.slice(1));

  /* ================= HABITS ================= */
  let hFilter = 'all';
  Pages.habits = {
    render() {
      const s = S(), k = D.today(), week = D.range(D.weekStart(k), 7), m30 = D.last(30);
      const hs = s.habits.filter(h => hFilter === 'all' || h.cat === hFilter);
      const part = hr => hr < 12 ? 'morning' : 'evening';
      return '<header class="ph"><div><h1>' + t('habits') + '</h1><div class="sub">' + t('thisWeek') + ' · ' + F.date(week[0], { day: 'numeric', month: 'short' }) + ' – ' + F.date(week[6], { day: 'numeric', month: 'short' }) + '</div></div><div class="acts"><button class="btn" data-a="routineForm">' + icon('plus') + t('newRoutine') + '</button><button class="btn primary" data-a="habitForm">' + icon('plus') + t('newHabit') + '</button></div></header>' +
        '<div class="grid"><section class="card c8"><div class="chips" style="margin-bottom:8px">' + ['all'].concat(CATS).map(c => '<button class="chip ' + (hFilter === c ? 'on' : '') + '" data-a="hFilter" data-c="' + c + '">' + (c === 'all' ? t('all') : catL(c)) + '</button>').join('') + '</div>' +
        (hs.length ? hs.map(h => {
          const rate = Bloom.Calc.habitRate(h, m30), st = Bloom.Calc.streak(h);
          return '<div class="habit"><div class="hn" data-a="habitForm" data-id="' + h.id + '"><span class="dot" style="--c:var(--' + h.color + ')"></span><div><b>' + esc(h.name) + '</b><div class="muted small">' + catL(h.cat) + ' · ' + F.num(st) + t('daysShort') + ' ' + t('streak') + (rate != null ? ' · ' + Math.round(rate * 100) + '% / 30' + t('daysShort') : '') + '</div></div></div>' +
            '<div class="hweek">' + week.map(d => { const due = Bloom.Calc.habitDue(h, d), fut = d > k; return '<button class="hd ' + (h.log[d] ? 'on ' : '') + (!due || fut ? 'off ' : '') + (d === k ? 'today' : '') + '" style="--c:var(--' + h.color + ')" ' + (fut ? 'disabled' : 'data-a="habitDay"') + ' data-id="' + h.id + '" data-d="' + d + '" aria-label="' + esc(h.name) + ' ' + F.date(d, { weekday: 'long' }) + '" aria-pressed="' + !!h.log[d] + '">' + t('wDays')[D.dow(d)].slice(0, s.settings.lang === 'ar' ? 3 : 2) + '</button>'; }).join('') + '</div></div>';
        }).join('') : empty(t('noHabits'), 'sprout')) + '</section>' +
        '<div class="c4" style="display:grid;gap:18px;align-content:start">' + (s.routines.length ? s.routines.map(r => {
          const done = r.log[k] || [], pct = r.steps.length ? done.length / r.steps.length : 0;
          return '<section class="card routine ' + (r.part === part(new Date().getHours()) ? 'tint-rose' : '') + '"><div class="card-h"><div><h3>' + esc(r.name) + '</h3><div class="muted small">' + t('part' + r.part[0].toUpperCase() + r.part.slice(1)) + ' · ' + done.length + '/' + r.steps.length + '</div></div>' + ring(pct, 46, 5, '', 'sage') + '</div>' +
            r.steps.map(st => '<label class="step ' + (done.includes(st.id) ? 'done' : '') + '"><input type="checkbox" class="chk sage" data-ch="routineStep" data-r="' + r.id + '" data-s="' + st.id + '"' + (done.includes(st.id) ? ' checked' : '') + '><span>' + esc(st.text) + '</span></label>').join('') +
            '<div class="row" style="margin-top:6px"><span class="sp"></span><button class="btn sm ghost" data-a="routineForm" data-id="' + r.id + '">' + icon('edit') + t('edit') + '</button></div></section>';
        }).join('') : '<section class="card">' + empty(t('newRoutine'), 'sun') + '</section>') + '</div></div>';
    }
  };
  Act.hFilter = el => { hFilter = el.dataset.c; re(); };
  Act.habitDay = el => { const h = S().habits.find(h => h.id === el.dataset.id), d = el.dataset.d; if (h.log[d]) delete h.log[d]; else h.log[d] = true; save(); re(); };
  Act.habitForm = el => {
    const s = S(), h = el.dataset.id ? s.habits.find(h => h.id === el.dataset.id) : null;
    form({
      title: h ? t('edit') : t('newHabit'),
      fields: [
        { name: 'name', label: t('name'), value: h?.name, required: true, full: true },
        { name: 'cat', label: t('category'), type: 'select', value: h?.cat || 'self', options: CATS.map(c => [c, catL(c)]), full: true },
        { name: 'mini', label: t('tiny'), value: h?.mini, placeholder: t('tinyHint'), full: true },
        { name: 'days', label: t('repeatOn'), type: 'days', value: h?.days?.length ? h.days : [0, 1, 2, 3, 4, 5, 6], full: true },
        { name: 'color', label: t('color'), type: 'colors', value: h?.color, full: true }
      ],
      onSubmit: v => { if (v.days.length === 7) v.days = []; if (h) Object.assign(h, v); else s.habits.push(Object.assign({ id: Store.uid(), log: {}, created: D.today() }, v)); save(); re(); },
      onDelete: h ? () => { s.habits = s.habits.filter(x => x !== h); save(); UI.closeModal(); re(); } : null
    });
  };
  Act.routineStep = el => {
    const r = S().routines.find(r => r.id === el.dataset.r), k = D.today();
    r.log[k] = r.log[k] || [];
    if (el.checked) r.log[k].push(el.dataset.s); else r.log[k] = r.log[k].filter(x => x !== el.dataset.s);
    save(); setTimeout(re, 200);
  };
  Act.routineForm = el => {
    const s = S(), r = el.dataset.id ? s.routines.find(r => r.id === el.dataset.id) : null;
    form({
      title: r ? t('edit') : t('newRoutine'),
      fields: [
        { name: 'name', label: t('name'), value: r?.name, required: true },
        { name: 'part', label: t('time_'), type: 'select', value: r?.part || 'morning', options: [['morning', t('partMorning')], ['evening', t('partEvening')], ['any', t('partAny')]] },
        { name: 'steps', label: t('steps_'), type: 'textarea', rows: 5, value: r ? r.steps.map(x => x.text).join('\n') : '', full: true }
      ],
      onSubmit: v => {
        const lines = v.steps.split('\n').map(x => x.trim()).filter(Boolean);
        const steps = lines.map(text => (r && r.steps.find(x => x.text === text)) || { id: Store.uid(), text });
        if (r) Object.assign(r, { name: v.name, part: v.part, steps }); else s.routines.push({ id: Store.uid(), name: v.name, part: v.part, steps, log: {} });
        save(); re();
      },
      onDelete: r ? () => { s.routines = s.routines.filter(x => x !== r); save(); UI.closeModal(); re(); } : null
    });
  };

  /* ================= GOALS ================= */
  let gFilter = 'all';
  const AREAS = ['self', 'study', 'health', 'faith', 'money', 'home', 'relations'];
  function goalProgress(g) {
    const tasks = S().tasks.filter(x => x.goalId === g.id);
    const total = g.milestones.length + tasks.length, done = g.milestones.filter(m => m.done).length + tasks.filter(x => x.done).length;
    return { pct: total ? done / total : 0, tasks };
  }
  window.goalProgress = goalProgress;
  Pages.goals = {
    render() {
      const s = S(), k = D.today();
      const gs = s.goals.filter(g => gFilter === 'all' || g.term === gFilter);
      return '<header class="ph"><div><h1>' + t('goals') + '</h1><div class="sub">' + t('oneDay') + '</div></div><div class="acts"><div class="seg">' + [['all', t('all')], ['short', t('short')], ['long', t('long')]].map(([v, l]) => '<button data-a="gFilter" data-v="' + v + '" class="' + (gFilter === v ? 'on' : '') + '">' + l + '</button>').join('') + '</div><button class="btn primary" data-a="goalForm">' + icon('plus') + t('newGoal') + '</button></div></header>' +
        '<div class="grid">' + (gs.length ? gs.map(g => {
          const { pct, tasks } = goalProgress(g), left = g.deadline ? D.diff(k, g.deadline) : null;
          return '<section class="card c6 goal"><div class="card-h" style="align-items:flex-start"><div><div class="row wrap" style="gap:6px;margin-bottom:8px"><span class="tag ' + (g.term === 'short' ? 'high' : 'low') + '">' + t(g.term) + '</span><span class="tag">' + t('areas.' + g.area) + '</span>' + (left != null ? '<span class="tag">' + icon('calendar') + (left >= 0 ? F.num(left) + ' ' + t('daysLeft') : F.date(g.deadline, { day: 'numeric', month: 'short' })) + '</span>' : '') + '</div><h3>' + esc(g.title) + '</h3>' + (g.why ? '<div class="why">' + esc(g.why) + '</div>' : '') + '</div><button class="icon-btn" data-a="goalForm" data-id="' + g.id + '" aria-label="' + t('edit') + '">' + icon('edit') + '</button></div>' +
            '<div class="bar"><i style="width:' + Math.round(pct * 100) + '%"></i></div><div class="muted small">' + Math.round(pct * 100) + '% ' + t('complete') + '</div>' +
            '<div style="margin-top:14px"><b class="small">' + t('milestones') + '</b>' + g.milestones.map(m => '<label class="ms ' + (m.done ? 'done' : '') + '"><input type="checkbox" class="chk" data-ch="msToggle" data-g="' + g.id + '" data-m="' + m.id + '"' + (m.done ? ' checked' : '') + '><span>' + esc(m.text) + '</span></label>').join('') +
            '<form class="row" data-g="' + g.id + '" style="margin-top:6px" onsubmit="return false"><input placeholder="' + t('addMilestone') + '" aria-label="' + t('addMilestone') + '" data-msnew="' + g.id + '"><button class="icon-btn" data-a="msAdd" data-g="' + g.id + '" aria-label="' + t('add') + '">' + icon('plus') + '</button></form></div>' +
            '<div style="margin-top:14px"><div class="row"><b class="small">' + F.num(tasks.length) + ' ' + t('linkedTasks') + '</b><span class="sp"></span><button class="btn sm ghost" data-a="taskForm" data-goal="' + g.id + '">' + icon('plus') + t('task') + '</button></div>' + (tasks.length ? '<ul class="list">' + tasks.slice(0, 5).map(Today.taskRow).join('') + '</ul>' : '') + '</div></section>';
        }).join('') : '<section class="card c12">' + empty(t('newGoal'), 'target') + '</section>') + '</div>';
    },
    mount(root) {
      root.querySelectorAll('[data-msnew]').forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addMs(inp.dataset.msnew, inp.value); } }));
    }
  };
  function addMs(gid, text) { text = text.trim(); if (!text) return; S().goals.find(g => g.id === gid).milestones.push({ id: Store.uid(), text, done: false }); save(); re(); }
  Act.msAdd = el => addMs(el.dataset.g, document.querySelector('[data-msnew="' + el.dataset.g + '"]').value);
  Act.gFilter = el => { gFilter = el.dataset.v; re(); };
  Act.msToggle = el => { const g = S().goals.find(g => g.id === el.dataset.g), m = g.milestones.find(m => m.id === el.dataset.m); m.done = el.checked; save(); setTimeout(re, 200); };
  Act.goalForm = el => {
    const s = S(), g = el.dataset.id ? s.goals.find(g => g.id === el.dataset.id) : null;
    form({
      title: g ? t('edit') : t('newGoal'),
      fields: [
        { name: 'title', label: t('title'), value: g?.title, required: true, full: true },
        { name: 'term', label: t('type'), type: 'select', value: g?.term || 'short', options: [['short', t('short')], ['long', t('long')]] },
        { name: 'area', label: t('area'), type: 'select', value: g?.area || 'self', options: AREAS.map(a => [a, t('areas.' + a)]) },
        { name: 'deadline', label: t('deadline'), type: 'date', value: g?.deadline, full: true },
        { name: 'why', label: t('why'), type: 'textarea', rows: 2, value: g?.why, full: true },
        g ? null : { name: 'ms', label: t('milestonesHint'), type: 'textarea', rows: 4, full: true }
      ].filter(Boolean),
      onSubmit: v => {
        if (g) Object.assign(g, v);
        else { const ms = (v.ms || '').split('\n').map(x => x.trim()).filter(Boolean).map(text => ({ id: Store.uid(), text, done: false })); delete v.ms; s.goals.push(Object.assign({ id: Store.uid(), milestones: ms }, v)); }
        save(); re();
      },
      onDelete: g ? () => { s.goals = s.goals.filter(x => x !== g); s.tasks.forEach(x => { if (x.goalId === g.id) x.goalId = ''; }); save(); UI.closeModal(); re(); } : null
    });
  };

  /* ================= JOURNAL ================= */
  let jDay = null;
  Pages.journal = {
    render() {
      const s = S(), k = jDay || D.today();
      const e = s.journal[k] || { text: '', grateful: ['', '', ''] }, g = e.grateful || ['', '', ''];
      const prompts = t('prompts'), pr = prompts[Math.abs(D.diff('2026-01-01', k)) % prompts.length];
      const past = Object.keys(s.journal).filter(d => d !== k && (s.journal[d].text || (s.journal[d].grateful || []).some(Boolean) || (s.journal[d].qa || []).some(Boolean))).sort().reverse().slice(0, 12);
      return '<header class="ph"><div><h1>' + t('journal') + '</h1><div class="sub">' + F.date(k, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' + F.hijri(k) + '</div></div><div class="acts"><button class="icon-btn" data-a="jMove" data-n="-1" aria-label="' + t('prev') + '">' + icon('left', 'flip') + '</button><button class="btn sm" data-a="jMove" data-n="0">' + t('goToday') + '</button><button class="icon-btn" data-a="jMove" data-n="1" aria-label="' + t('next') + '"' + (k >= D.today() ? ' disabled' : '') + '>' + icon('right', 'flip') + '</button></div></header>' +
        '<div class="grid"><div class="c8" style="display:grid;gap:18px;align-content:start"><section class="card"><div class="row wrap" style="gap:20px;align-items:flex-start"><div style="flex:2;min-width:260px"><div class="small muted" style="margin-bottom:8px">' + t('mood') + '</div><div class="moods">' + t('moods').map((m, i) => '<button class="mood ' + (e.mood === i ? 'on' : '') + '" data-a="mood" data-date="' + k + '" data-m="' + i + '">' + Bloom.Calc.moodFace(i, e.mood === i) + m + '</button>').join('') + '</div></div>' +
        '<div style="flex:1;min-width:180px"><div class="small muted" style="margin-bottom:8px">' + t('energy') + '</div><div class="dots5">' + [1, 2, 3, 4, 5].map(n => '<button class="' + (e.energy >= n ? 'on' : '') + '" data-a="energy" data-date="' + k + '" data-n="' + n + '" aria-label="' + t('energy') + ' ' + n + '"></button>').join('') + '</div></div></div></section>' +
        Personal.questionsCard(k) + '<section class="paper"><div class="small muted">' + t('prompt') + '</div><p class="prompt">' + esc(pr) + '</p><textarea id="jText" data-in="jText" data-date="' + k + '" placeholder="' + t('writeHere') + '" aria-label="' + t('reflection') + '">' + esc(e.text || '') + '</textarea><div class="small muted" id="jSaved" style="text-align:end;min-height:20px"></div></section>' +
        '<section class="card tint-rose"><h3 style="margin-bottom:12px">' + t('gratitude') + '</h3><div class="stack-s">' + [0, 1, 2].map(i => '<div class="row"><span style="font:600 22px var(--serif);color:var(--rose-d);width:20px">' + F.num(i + 1) + '</span><input id="jG' + i + '" data-in="jGrat" data-date="' + k + '" data-i="' + i + '" value="' + esc(g[i] || '') + '" aria-label="' + t('gratitude') + ' ' + (i + 1) + '"></div>').join('') + '</div></section></div>' +
        '<section class="card c4"><div class="card-h"><h3>' + t('pastEntries') + '</h3></div>' + (past.length ? past.map(d => { const x = s.journal[d]; return '<div class="entry" data-a="jOpen" data-d="' + d + '"><div class="row"><b style="font-weight:500">' + F.date(d, { weekday: 'short', day: 'numeric', month: 'short' }) + '</b><span class="sp"></span>' + (x.mood != null ? '<span style="width:22px;display:inline-flex">' + Bloom.Calc.moodFace(x.mood, true) + '</span>' : '') + '</div><p>' + esc(x.text || (x.qa || []).filter(Boolean).join(' · ') || (x.grateful || []).filter(Boolean).join(' · ')) + '</p></div>'; }).join('') : empty(t('none'), 'journal')) + '</section></div>';
    }
  };
  function jEntry(k) { const s = S(); s.journal[k] = s.journal[k] || { text: '', grateful: ['', '', ''] }; if (!s.journal[k].grateful) s.journal[k].grateful = ['', '', '']; return s.journal[k]; }
  let jt;
  function savedHint() { clearTimeout(jt); const el = document.getElementById('jSaved'); if (el) { el.textContent = ''; jt = setTimeout(() => { el.textContent = t('saved'); }, 600); } }
  Act.jText = el => { jEntry(el.dataset.date).text = el.value; save(); savedHint(); };
  Act.jGrat = el => { jEntry(el.dataset.date).grateful[+el.dataset.i] = el.value; save(); };
  Act.energy = el => { const e = jEntry(el.dataset.date); e.energy = +el.dataset.n; save(); re(); };
  Act.jMove = el => { const n = +el.dataset.n, k = jDay || D.today(); jDay = n ? D.add(k, n) : null; if (jDay && jDay >= D.today()) jDay = null; re(); };
  Act.jOpen = el => { jDay = el.dataset.d; re(); scrollTo(0, 0); };

})();
