/* Bloom — made around one person: deen, body & care, daily questions, dashboard, analytics, weekly recap */
(function () {
  const Pages = window.Pages, Act = window.Act;
  const { icon, esc, form, ring, empty } = UI, D = Store.D, S = () => Store.data, F = I18n.fmt;
  const save = () => Store.save(), re = () => Bloom.rerender();

  /* ================= words ================= */
  Object.assign(I18n.dict.en, {
    nav: { prayers: 'Deen', wellbeing: 'Body & care', progress: 'Analytics' }, on_: 'On', off_: 'Off',
    ideasHint: 'One idea per line. These show up when you tap “I\'m bored”.', addStarter: 'Add my personal starter',
    onTime: 'On time', late: 'Late', missed: 'Missed', notYet: 'Not yet', tapCycle: 'Tap to mark: on time → late → missed',
    deenToday: 'My deen today', quran: 'Read Quran', sadaqa: 'Gave sadaqa', fasting: 'Fasting today', taraweeh: 'Taraweeh',
    fastNone: 'Not fasting', fastSunnah: 'Sunnah fast', fastQada: 'Making up a day', fastRamadan: 'Ramadan',
    fastDays: 'Fasting days', upcomingFasts: 'Recommended fasts', fastedYear: 'Fasted this Hijri year', qadaLeft: 'Ramadan days to make up',
    fd: {
      ramadan: 'Ramadan', arafah: 'Day of Arafah', dhulhijja: 'First days of Dhul-Hijjah', ashura: "'Ashura", midShaban: "Middle of Sha'ban",
      shawwal: 'Six days of Shawwal', rajab: 'Rajab — a sacred month', white: 'White days (13–15)', monday: 'Monday sunnah', thursday: 'Thursday sunnah'
    },
    fastTomorrow: 'Tomorrow: {0} — a lovely day to fast.', fastToday: 'Today: {0}.',
    duas: 'My duas', duaLocked: 'Private. Only you can open this with your PIN.', openDuas: 'Open my duas', lock: 'Lock',
    setPin: 'Choose a PIN', pin: 'PIN', pinAgain: 'PIN again', pinHint: 'At least 4 digits. If you forget it, the duas cannot be recovered.',
    pinWrong: 'That PIN is not right', pinMismatch: 'The two PINs are different', pinShort: 'Use at least 4 digits',
    newDua: 'Write a dua…', answered: 'Answered — alhamdulillah', resetDuas: 'Forgot PIN — erase duas',
    confirmResetDuas: 'Erase all your duas? They cannot be recovered without the PIN.', noCrypto: 'Duas need Bloom to be opened from localhost or https.',
    ramadanMode: 'Ramadan mode', suhoor: 'Suhoor ends', iftar: 'Iftar', khatma: 'Khatma', juz: 'Juz',
    ramadanOn: 'Ramadan Mubarak 🌙 Bloom is in Ramadan mode.',
    body: 'Body & care', workout: 'Workout', workouts: 'Workouts', addWorkout: 'Log a workout', kind: 'Type',
    wk: { walk: 'Walk', upper: 'Dumbbells · upper body', lower: 'Dumbbells · lower body', full: 'Dumbbells · full body', other: 'Other' },
    weight: 'Weight', logWeight: 'Log weight', kg: 'kg', start_: 'Start', goalW: 'Goal', toGo: '{0} kg to go', reached: 'Goal reached — mashallah!',
    skincare: 'Skincare', am: 'Morning', pm: 'Night', meals: 'Meals', mealN: ['Breakfast', 'Lunch', 'Dinner'], ate3: 'Ate 3 meals',
    wakeUp: 'Woke up', bedTime: 'Slept at', wakeGoal: 'Wake-up goal', windDown: 'Wind-down time', sleepRhythm: 'Sleep rhythm',
    windNow: 'Time to wind down 🌙 Skincare, night prayer, then sleep — your 9am self will thank you.',
    thisWeekN: 'This week', timesN: '{0} times', myDay: 'My day', bored: "I'm bored", boredTitle: 'Something better than scrolling',
    another: 'Another idea', doThis: "I'll do this", addedToday: 'Added to your day 🌷',
    ideas: ['Text or call a friend you have not talked to in a while', 'Go for a short walk', 'Do your skincare slowly, with music', 'Ask mom if she needs help with something', 'Read one page of Quran', 'Five minutes with the dumbbells', 'Tidy one corner of your room', 'Make dua for someone you love', 'Plan an outing with your sister', 'Make a nice drink and sit without the phone', 'Try a new outfit combination', 'Write in your journal'],
    lightDay: 'Light day', lightOn: 'Light day — just your prayers, your Quran and what matters most. Rest is allowed.',
    tiny: 'Tiny start', tinyHint: 'The smallest version that still counts, e.g. "just 5 minutes"',
    questions: "Today's questions", qs: ['What made me happy today?', 'What did I do for my deen today?', 'Who did I see, help or check on today?'],
    answeredN: '{0} of {1} answered', answerNow: 'Answer',
    recap: 'Weekly recap', recapOf: 'Week of {0}', flowersN: '{0} blooming days',
    rc: {
      prayers: 'You prayed {0} of {1} prayers — {2} of them on time.', quran: 'You read Quran on {0} of {1} days.',
      workouts: 'You worked out {0} times ({1}).', workouts1: 'You worked out once ({1}).', noWorkout: 'No workouts yet — next week, start with just 5 minutes.',
      weight: 'Weight: {0} → {1} kg.', skin: 'Skincare: {0} of {1} times.', meals: 'You ate 3 meals on {0} days.',
      deeds: 'Sadaqa on {0} days, fasting on {1} days.', mood: 'Your mood was mostly “{0}”.', tasks: 'You finished {0} things from your day.',
      best: 'Your best day was {0}.', habit: 'Strongest habit: {0}.', soft: 'A quiet week is still a week. Begin again gently.'
    },
    analytics: 'Analytics', onTimeRate: 'Prayers on time', prayedRate: 'Prayers prayed', quranDays: 'Quran days',
    workoutsN: 'Workouts', skinRate: 'Skincare', weightNow: 'Weight now', prayerStatus: 'Prayers by day', weightTrend: 'Weight journey', workoutMin: 'Workout minutes',
    ins2: {
      missedMost: '{0} is the prayer that slips most often — maybe set a small reminder around it.', allOnTime: 'Every prayer you logged was on time. Beautiful.',
      quranStreak: 'You have read Quran {0} days in a row.', workMood: 'On workout days your mood was “{0}”, on other days “{1}”.',
      weightUp: 'You have gained {0} kg since you started. {1} to go.', wake: 'You woke up by your goal on {0} of the last {1} days you logged.'
    },
    beirutNote: 'Times calculated for Beirut (Muslim World League, Shafi Asr). Compare with your local mosque and change the method in Settings if needed.',
    dayStarts: 'Your day turns over at 4am, so late nights still count for the same day.'
  });
  Object.assign(I18n.dict.ar, {
    nav: { prayers: 'ديني', wellbeing: 'جسمي وعنايتي', progress: 'الإحصائيات' }, on_: 'تشغيل', off_: 'إيقاف',
    ideasHint: 'فكرة في كل سطر. تظهر عندما تضغطين «أشعر بالملل».', addStarter: 'أضيفي بدايتي الشخصية',
    onTime: 'في وقتها', late: 'متأخرة', missed: 'فاتتني', notYet: 'لم تُصلَّ بعد', tapCycle: 'اضغطي للتسجيل: في وقتها ← متأخرة ← فاتتني',
    deenToday: 'ديني اليوم', quran: 'قرأتُ القرآن', sadaqa: 'تصدّقتُ', fasting: 'صائمة اليوم', taraweeh: 'التراويح',
    fastNone: 'لست صائمة', fastSunnah: 'صيام سنّة', fastQada: 'قضاء يوم', fastRamadan: 'رمضان',
    fastDays: 'أيام الصيام', upcomingFasts: 'أيام يُستحب صيامها', fastedYear: 'صمتُ هذا العام الهجري', qadaLeft: 'أيام قضاء رمضان المتبقية',
    fd: {
      ramadan: 'رمضان', arafah: 'يوم عرفة', dhulhijja: 'العشر من ذي الحجة', ashura: 'عاشوراء', midShaban: 'منتصف شعبان',
      shawwal: 'ست من شوال', rajab: 'رجب — شهر حرام', white: 'الأيام البيض (١٣–١٥)', monday: 'سنّة الاثنين', thursday: 'سنّة الخميس'
    },
    fastTomorrow: 'غدًا: {0} — يوم جميل للصيام.', fastToday: 'اليوم: {0}.',
    duas: 'أدعيتي', duaLocked: 'خاص. لا يفتحه أحد غيركِ برمزكِ السري.', openDuas: 'افتحي أدعيتي', lock: 'قفل',
    setPin: 'اختاري رمزًا سريًا', pin: 'الرمز السري', pinAgain: 'أعيدي الرمز', pinHint: '٤ أرقام على الأقل. إذا نسيتِه لا يمكن استرجاع الأدعية.',
    pinWrong: 'الرمز غير صحيح', pinMismatch: 'الرمزان مختلفان', pinShort: 'استخدمي ٤ أرقام على الأقل',
    newDua: 'اكتبي دعاءً…', answered: 'استُجيب — الحمد لله', resetDuas: 'نسيتُ الرمز — امسحي الأدعية',
    confirmResetDuas: 'مسح كل أدعيتكِ؟ لا يمكن استرجاعها بدون الرمز.', noCrypto: 'الأدعية تحتاج فتح Bloom من localhost أو https.',
    ramadanMode: 'وضع رمضان', suhoor: 'ينتهي السحور', iftar: 'الإفطار', khatma: 'الختمة', juz: 'جزء',
    ramadanOn: 'رمضان مبارك 🌙 Bloom في وضع رمضان.',
    body: 'جسمي وعنايتي', workout: 'تمرين', workouts: 'التمارين', addWorkout: 'سجّلي تمرينًا', kind: 'النوع',
    wk: { walk: 'مشي', upper: 'دمبل · الجزء العلوي', lower: 'دمبل · الجزء السفلي', full: 'دمبل · الجسم كله', other: 'غير ذلك' },
    weight: 'الوزن', logWeight: 'سجّلي الوزن', kg: 'كغ', start_: 'البداية', goalW: 'الهدف', toGo: 'بقي {0} كغ', reached: 'وصلتِ لهدفكِ — ما شاء الله!',
    skincare: 'العناية بالبشرة', am: 'الصباح', pm: 'الليل', meals: 'الوجبات', mealN: ['الفطور', 'الغداء', 'العشاء'], ate3: 'أكلتُ ٣ وجبات',
    wakeUp: 'استيقظتُ', bedTime: 'نمتُ', wakeGoal: 'هدف الاستيقاظ', windDown: 'وقت الاسترخاء', sleepRhythm: 'إيقاع النوم',
    windNow: 'حان وقت الاسترخاء 🌙 العناية بالبشرة، قيام الليل، ثم النوم — ستشكركِ نفسكِ في التاسعة صباحًا.',
    thisWeekN: 'هذا الأسبوع', timesN: '{0} مرات', myDay: 'يومي', bored: 'أشعر بالملل', boredTitle: 'شيء أجمل من التمرير',
    another: 'فكرة أخرى', doThis: 'سأفعل هذا', addedToday: 'أُضيف إلى يومكِ 🌷',
    ideas: ['راسلي أو اتصلي بصديقة لم تكلّميها منذ مدة', 'امشي قليلًا', 'اعتني ببشرتكِ على مهل مع موسيقى', 'اسألي أمكِ إن كانت تحتاج مساعدة', 'اقرئي صفحة من القرآن', 'خمس دقائق مع الدمبل', 'رتّبي زاوية من غرفتكِ', 'ادعي لشخص تحبينه', 'خطّطي لنزهة مع أختكِ', 'حضّري مشروبًا لطيفًا واجلسي بدون هاتف', 'جرّبي تنسيق إطلالة جديدة', 'اكتبي في مذكّرتكِ'],
    lightDay: 'يوم خفيف', lightOn: 'يوم خفيف — فقط صلواتكِ وقرآنكِ وما يهمّ حقًا. الراحة مسموحة.',
    tiny: 'بداية صغيرة', tinyHint: 'أصغر نسخة ما زالت تُحسب، مثل «٥ دقائق فقط»',
    questions: 'أسئلة اليوم', qs: ['ما الذي أسعدني اليوم؟', 'ماذا فعلتُ لديني اليوم؟', 'مَن رأيتُ أو ساعدتُ أو اطمأننتُ عليه اليوم؟'],
    answeredN: 'أجبتِ عن {0} من {1}', answerNow: 'أجيبي',
    recap: 'ملخّص الأسبوع', recapOf: 'أسبوع {0}', flowersN: '{0} أيام مزهرة',
    rc: {
      prayers: 'صلّيتِ {0} من {1} صلاة — {2} منها في وقتها.', quran: 'قرأتِ القرآن في {0} من {1} أيام.',
      workouts: 'تمرّنتِ {0} مرات ({1}).', workouts1: 'تمرّنتِ مرة واحدة ({1}).', noWorkout: 'لا تمارين بعد — الأسبوع القادم ابدئي بخمس دقائق فقط.',
      weight: 'الوزن: {0} ← {1} كغ.', skin: 'العناية بالبشرة: {0} من {1} مرة.', meals: 'أكلتِ ٣ وجبات في {0} أيام.',
      deeds: 'تصدّقتِ في {0} أيام، وصمتِ {1} أيام.', mood: 'كان مزاجكِ غالبًا «{0}».', tasks: 'أنجزتِ {0} أشياء من يومكِ.',
      best: 'أجمل أيامكِ كان {0}.', habit: 'أقوى عاداتكِ: {0}.', soft: 'الأسبوع الهادئ ما زال أسبوعًا. ابدئي من جديد بلطف.'
    },
    analytics: 'الإحصائيات', onTimeRate: 'الصلوات في وقتها', prayedRate: 'الصلوات المؤدّاة', quranDays: 'أيام القرآن',
    workoutsN: 'التمارين', skinRate: 'العناية بالبشرة', weightNow: 'الوزن الآن', prayerStatus: 'الصلوات حسب اليوم', weightTrend: 'رحلة الوزن', workoutMin: 'دقائق التمرين',
    ins2: {
      missedMost: 'صلاة {0} هي الأكثر تأخّرًا أو فواتًا — ربما تنبيه صغير قبلها يساعد.', allOnTime: 'كل صلاة سجّلتِها كانت في وقتها. جميل جدًا.',
      quranStreak: 'قرأتِ القرآن {0} أيام متتالية.', workMood: 'في أيام التمرين كان مزاجكِ «{0}»، وفي غيرها «{1}».',
      weightUp: 'زاد وزنكِ {0} كغ منذ البداية. بقي {1}.', wake: 'استيقظتِ في موعد هدفكِ في {0} من آخر {1} أيام سجّلتِها.'
    },
    beirutNote: 'المواقيت محسوبة لبيروت (رابطة العالم الإسلامي، العصر للجمهور). قارنيها بمسجد منطقتكِ وغيّري الطريقة من الإعدادات إن لزم.',
    dayStarts: 'يومكِ يبدأ الساعة ٤ فجرًا، فالسهر يُحسب لليوم نفسه.'
  });

  /* ================= shared helpers ================= */
  const C = new Proxy({}, { get: (_, p) => Bloom.Calc[p] });
  const day = k => { const s = S(); s.day[k] = s.day[k] || {}; return s.day[k]; };
  const dayGet = k => S().day[k] || {};
  const PS = ['on', 'late', 'miss'];
  const PSC = { on: 'sage-d', late: 'butter-d', miss: 'rose-d' };
  const psLabel = st => st === 'on' ? t('onTime') : st === 'late' ? t('late') : st === 'miss' ? t('missed') : t('notYet');
  const pct = v => v == null ? '—' : Math.round(v * 100) + '%';
  const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  /* the first day she used Bloom, so rates never count days before that */
  function started() {
    const s = S(); if (s.settings.started) return s.settings.started;
    const ks = Object.keys(s.prayers).concat(Object.keys(s.day), Object.keys(s.journal), s.workouts.map(w => w.date)).sort();
    return ks[0] || D.today();
  }
  /* prayers that are already due on a day (today: only those whose time has passed) */
  function due(d) {
    const k = D.today(); if (d < k) return Prayer.FIVE; if (d > k) return [];
    const pt = Prayer.forDay(d), now = new Date(); if (now.getHours() < 4) return Prayer.FIVE;
    return Prayer.FIVE.filter(p => pt[p] && pt[p] <= now);
  }
  const toMin = s => { if (!s) return null; const [h, m] = s.split(':').map(Number); return h * 60 + m; };

  /* Hijri day/month numbers */
  let hf = null;
  function hp(k) {
    try {
      hf = hf || new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' });
      const o = {}; hf.formatToParts(D.parse(k)).forEach(p => { if (p.type === 'day') o.d = +p.value; if (p.type === 'month') o.m = +p.value; if (p.type === 'year' || p.type === 'relatedYear') o.y = o.y || parseInt(p.value, 10); });
      return o;
    } catch (e) { return {}; }
  }
  /* which recommended fasts fall on a day */
  function fastInfo(k) {
    const h = hp(k), dw = D.dow(k), out = [];
    if (!h.m) return out;
    if ((h.m === 10 && h.d === 1) || (h.m === 12 && h.d >= 10 && h.d <= 13)) return out; // Eid & tashreeq: no fasting
    if (h.m === 9) return [{ key: 'ramadan', strong: true }];
    if (h.m === 12 && h.d === 9) out.push({ key: 'arafah', strong: true });
    else if (h.m === 12 && h.d <= 8) out.push({ key: 'dhulhijja', strong: true });
    if (h.m === 1 && (h.d === 9 || h.d === 10)) out.push({ key: 'ashura', strong: true });
    if (h.m === 8 && h.d === 15) out.push({ key: 'midShaban', strong: true });
    if (h.m === 10 && h.d >= 2) out.push({ key: 'shawwal', strong: false });
    if (h.d >= 13 && h.d <= 15) out.push({ key: 'white', strong: true });
    if (h.m === 7) out.push({ key: 'rajab', strong: h.d === 1 });
    if (dw === 1 || dw === 4) out.push({ key: dw === 1 ? 'monday' : 'thursday', strong: false });
    return out;
  }
  const inRamadan = k => { const m = S().settings.ramadan; return m === 'on' || (m !== 'off' && hp(k).m === 9); };

  /* prayer status: tap cycles nothing → on time → late → missed → nothing */
  Act.prayToggle = el => {
    const k = el.dataset.date || D.today(), s = S();
    s.prayers[k] = s.prayers[k] || {};
    const cur = C.ps(s.prayers[k][el.dataset.p]), i = PS.indexOf(cur);
    const nx = i === PS.length - 1 ? null : PS[i + 1];
    if (nx) s.prayers[k][el.dataset.p] = nx; else delete s.prayers[k][el.dataset.p];
    save(); re();
  };
  Act.praySet = el => {
    const k = el.dataset.date || D.today(), s = S();
    s.prayers[k] = s.prayers[k] || {};
    if (C.ps(s.prayers[k][el.dataset.p]) === el.dataset.v) delete s.prayers[k][el.dataset.p]; else s.prayers[k][el.dataset.p] = el.dataset.v;
    save(); re();
  };
  Act.dayFlag = el => { const d = day(el.dataset.date || D.today()); d[el.dataset.f] = !d[el.dataset.f]; save(); re(); };
  Act.fastSet = el => { const d = day(el.dataset.date || D.today()); d.fast = el.value || ''; save(); re(); };
  Act.meal = el => { const d = day(el.dataset.date || D.today()); const n = +el.dataset.n; d.meals = (d.meals || 0) === n ? n - 1 : n; save(); re(); };

  function countdown(at) {
    const ms = at - Date.now(); if (ms < 0) return '';
    const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4), sec = Math.floor(ms % 6e4 / 1e3);
    const ar = S().settings.lang === 'ar';
    return h ? h + (ar ? ' س ' : 'h ') + m + (ar ? ' د' : 'm') : m + (ar ? ' د ' : 'm ') + String(sec).padStart(2, '0') + (ar ? ' ث' : 's');
  }
  const tog = (on, a, attrs, ic, label, c = 'sage') => '<button class="tog ' + (on ? 'on' : '') + '" style="--c:var(--' + c + ')" data-a="' + a + '" ' + attrs + ' aria-pressed="' + !!on + '">' + '<span class="tk">' + (on ? icon('check') : '') + '</span>' + label + '</button>';

  function strip(k, kept, pt, nxName) {
    return '<div class="prayer-strip">' + Prayer.FIVE.map(p => {
      const st = C.ps(kept[p]);
      return '<button class="pr ' + (st ? 'st-' + st + ' ' : '') + (p === nxName && !st ? 'next' : '') + '" data-a="prayToggle" data-date="' + k + '" data-p="' + p + '" aria-label="' + t(p) + ': ' + psLabel(st) + '"><b>' + t(p) + '</b>' + (pt[p] ? F.clock(pt[p]) : '—') + '<span class="st">' + (st ? psLabel(st) : '') + '</span></button>';
    }).join('') + '</div>';
  }

  /* ================= weekly recap ================= */
  function recap(ws) {
    const s = S(), today = D.today(), st0 = started(), days = D.range(ws, 7).filter(d => d <= today && d >= st0), n = days.length, out = [];
    if (!n) return { lines: [], flowers: 0, days };
    let prayed = 0, onT = 0;
    let slots = 0;
    days.forEach(d => { const p = s.prayers[d] || {}; const dueP = due(d); Prayer.FIVE.forEach(x => { const st = C.ps(p[x]); if (dueP.includes(x) || st) slots++; if (st === 'on') { onT++; prayed++; } else if (st === 'late') prayed++; }); });
    if (prayed) out.push(['moon', t('rc.prayers', F.num(prayed), F.num(slots), F.num(onT))]);
    const q = days.filter(d => dayGet(d).quran).length; out.push(['journal', t('rc.quran', F.num(q), F.num(n))]);
    const ws_ = s.workouts.filter(w => days.includes(w.date));
    out.push(['pulse', ws_.length ? t(ws_.length === 1 ? 'rc.workouts1' : 'rc.workouts', F.num(ws_.length), D.hm(ws_.reduce((a, w) => a + (+w.minutes || 0), 0))) : t('rc.noWorkout')]);
    const wl = s.weights.filter(w => w.date <= days[n - 1]).sort((a, b) => a.date.localeCompare(b.date));
    const inW = wl.filter(w => days.includes(w.date));
    if (inW.length) { const before = wl.filter(w => w.date < ws).pop() || inW[0]; out.push(['heart', t('rc.weight', F.num(before.kg), F.num(inW[inW.length - 1].kg))]); }
    const skin = days.reduce((a, d) => a + (dayGet(d).skinAM ? 1 : 0) + (dayGet(d).skinPM ? 1 : 0), 0);
    if (skin) out.push(['flower', t('rc.skin', F.num(skin), F.num(n * 2))]);
    const m3 = days.filter(d => (dayGet(d).meals || 0) >= 3).length; if (m3) out.push(['sun', t('rc.meals', F.num(m3))]);
    const sad = days.filter(d => dayGet(d).sadaqa).length, fa = days.filter(d => dayGet(d).fast).length;
    if (sad || fa) out.push(['gift', t('rc.deeds', F.num(sad), F.num(fa))]);
    const moods = days.map(d => s.journal[d]?.mood).filter(x => x != null);
    if (moods.length) { const cnt = [0, 0, 0, 0, 0]; moods.forEach(m => cnt[m]++); out.push(['heart', t('rc.mood', esc(t('moods')[cnt.indexOf(Math.max(...cnt))]))]); }
    const td = s.tasks.filter(x => days.includes(x.date) && x.done).length; if (td) out.push(['check', t('rc.tasks', F.num(td))]);
    const sc = days.map(d => [d, C.score(d).pct]).filter(x => x[1] != null).sort((a, b) => b[1] - a[1]);
    if (sc.length && sc[0][1] > 0) out.push(['star', t('rc.best', F.date(sc[0][0], { weekday: 'long' }))]);
    const hr = s.habits.map(h => [h, C.habitRate(h, days)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
    if (hr.length) out.push(['sprout', t('rc.habit', esc(hr[0][0].name))]);
    if (!prayed && !q && !ws_.length) out.push(['flower', t('rc.soft')]);
    return { lines: out, flowers: sc.filter(x => x[1] >= .6).length, days };
  }
  /* on Sunday show this week; other days show the week that just ended */
  const recapWeek = () => { const k = D.today(), ws = D.weekStart(k); return D.dow(k) === 0 || D.add(ws, -1) < started() ? ws : D.add(ws, -7); };
  function recapCard(ws, cls) {
    const r = recap(ws);
    return '<section class="card ' + cls + ' recap"><div class="card-h"><div><h3>' + t('recap') + '</h3><div class="muted small">' + t('recapOf', F.date(ws, { day: 'numeric', month: 'long' })) + '</div></div><span class="tag low">' + t('flowersN', F.num(r.flowers)) + '</span></div>' +
      '<div class="garden" aria-hidden="true">' + Array.from({ length: 7 }, (_, i) => '<span class="' + (i < r.flowers ? 'on' : '') + '">' + icon('tulip') + '</span>').join('') + '</div>' +
      r.lines.map(([ic, tx]) => '<div class="insight">' + icon(ic) + '<span>' + tx + '</span></div>').join('') + '</section>';
  }

  /* ================= daily questions ================= */
  function jE(k) { const s = S(); s.journal[k] = s.journal[k] || { text: '', grateful: ['', '', ''] }; if (!s.journal[k].qa) s.journal[k].qa = ['', '', '']; return s.journal[k]; }
  const qaCount = k => ((S().journal[k] || {}).qa || []).filter(x => x && x.trim()).length;
  function questionsCard(k) {
    const qa = (S().journal[k] || {}).qa || [];
    return '<section class="card tint-lav"><h3 style="margin-bottom:12px">' + t('questions') + '</h3><div class="stack-s">' + t('qs').map((q, i) =>
      '<div class="qa"><label for="qa' + i + '">' + esc(q) + '</label><textarea id="qa' + i + '" rows="2" data-in="qaIn" data-date="' + k + '" data-i="' + i + '">' + esc(qa[i] || '') + '</textarea></div>').join('') + '</div></section>';
  }
  Act.qaIn = el => { jE(el.dataset.date).qa[+el.dataset.i] = el.value; save(); };
  window.Personal = { questionsCard, hp, fastInfo, inRamadan, dayGet };

  /* ================= "I'm bored" ================= */
  function ideas() { const c = S().settings.ideas; return c && c.length ? c : t('ideas'); }
  Act.bored = () => {
    const list = ideas(); let i = Math.floor(Math.random() * list.length);
    const draw = () => '<div class="m-head"><h2 class="m-title">' + t('boredTitle') + '</h2><button type="button" class="icon-btn" data-x aria-label="' + t('close') + '">' + icon('x') + '</button></div>' +
      '<div class="idea">' + icon('flower') + '<p>' + esc(list[i]) + '</p></div><div class="m-actions"><button class="btn ghost" data-another>' + icon('sprout') + t('another') + '</button><span class="sp"></span><button class="btn primary" data-take>' + t('doThis') + '</button></div>';
    UI.openModal(draw());
    const box = document.getElementById('modal');
    box.onclick = e => {
      if (e.target.closest('[data-x]')) UI.closeModal();
      else if (e.target.closest('[data-another]')) { i = (i + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length; box.innerHTML = draw(); }
      else if (e.target.closest('[data-take]')) { S().tasks.push({ id: Store.uid(), title: list[i], date: D.today(), time: '', priority: 'low', done: false }); save(); UI.closeModal(); UI.toast(t('addedToday')); re(); }
    };
  };

  /* ================= DASHBOARD ================= */
  const QUOTES = {
    en: ['Small steps, every day, still count as growing.', 'Be gentle with yourself — you are blooming at your own pace.', 'Indeed, with hardship comes ease. (94:6)', 'The most beloved deeds to Allah are the consistent ones, even if small.', 'Water the habits you want to grow.', 'Today is a fresh page. Write it kindly.', 'Remember Me, and I will remember you. (2:152)'],
    ar: ['خطوات صغيرة كل يوم ما زالت نموًّا.', 'ترفّقي بنفسكِ — أنتِ تزهرين على مهلكِ.', '﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا﴾', 'أحبّ الأعمال إلى الله أدومها وإن قلّ.', 'اسقي العادات التي تريدين أن تنمو.', 'اليوم صفحة جديدة، فاكتبيها بلطف.', '﴿فَاذْكُرُونِي أَذْكُرْكُمْ﴾']
  };
  function windDownNow() {
    const w = toMin(S().settings.windDown || '00:00'); if (w == null) return false;
    const n = new Date(), now = n.getHours() * 60 + n.getMinutes();
    return ((now - w + 1440) % 1440) < 240;
  }
  function latestWeight() { const w = S().weights.slice().sort((a, b) => a.date.localeCompare(b.date)); return w[w.length - 1] || null; }

  Pages.dashboard = {
    render() {
      const s = S(), st = s.settings, k = D.today(), hr = new Date().getHours(), dd = dayGet(k), light = !!dd.light;
      const greet = hr >= 4 && hr < 12 ? t('goodMorning') : hr >= 12 && hr < 18 ? t('goodAfternoon') : t('goodEvening');
      const q = QUOTES[st.lang === 'ar' ? 'ar' : 'en'], quote = q[((D.diff('2026-01-01', k) % q.length) + q.length) % q.length];
      const items = Today.dayItems(k), sc = C.score(k);
      const pt = Prayer.forDay(k), nx = Prayer.next(), kept = s.prayers[k] || {};
      const ram = inRamadan(k);
      const hs = s.habits.filter(h => C.habitDue(h, k));
      const mood = s.journal[k]?.mood;
      const ups = s.dates.map(d => ({ d, n: D.nextOccurrence(d.date, d.yearly) })).filter(x => x.n >= k).sort((a, b) => a.n.localeCompare(b.n)).slice(0, 3);
      const fT = fastInfo(k).filter(x => x.strong && x.key !== 'ramadan'), fN = fastInfo(D.add(k, 1)).filter(x => x.strong && x.key !== 'ramadan');
      const wToday = s.workouts.filter(w => w.date === k), lw = latestWeight();
      const prayedN = Prayer.FIVE.filter(p => ['on', 'late'].includes(C.ps(kept[p]))).length;
      const partL = { tasks: t('myDay'), habits: t('habits'), prayers: t('prayers'), quran: t('quran'), workout: t('workout'), skin: t('skincare'), journal: t('questions') };
      const partC = { tasks: 'var(--rose-d)', habits: 'var(--sage-d)', prayers: 'var(--lavender-d)', quran: 'var(--sage-d)', workout: 'var(--peach-d)', skin: 'var(--rose-d)', journal: 'var(--butter-d)' };

      const banners = [];
      if (windDownNow()) banners.push(['moon', t('windNow'), 'lav']);
      if (ram) banners.push(['moon', t('ramadanOn'), 'sage']);
      if (fT.length) banners.push(['sun', t('fastToday', t('fd.' + fT[0].key)), 'butter']);
      else if (fN.length) banners.push(['sun', t('fastTomorrow', t('fd.' + fN[0].key)), 'butter']);
      if (light) banners.push(['flower', t('lightOn'), 'rose']);

      const ramLine = ram ? '<div class="ramline"><span>' + icon('moon') + t('suhoor') + ' <b>' + (pt.fajr ? F.clock(pt.fajr) : '—') + '</b></span><span>' + icon('sun') + t('iftar') + ' <b>' + (pt.maghrib ? F.clock(pt.maghrib) : '—') + '</b></span></div>' : '';

      const myDay = '<section class="card c6"><div class="card-h"><h3>' + t('myDay') + '</h3><div class="row" style="gap:6px"><button class="btn sm ghost" data-a="bored">' + icon('flower') + t('bored') + '</button><button class="btn sm" data-a="taskForm">' + icon('plus') + t('add') + '</button></div></div>' +
        (items.events.length || items.tasks.length || items.dates.length ? '<ul class="list">' +
          items.dates.map(d => '<li class="li"><span class="dot" style="--c:var(--peach)"></span><div class="tx"><b>' + esc(d.title) + '</b><span class="meta">' + t('dt.' + d.type) + '</span></div></li>').join('') +
          items.events.map(e => '<li class="li"><span class="dot" style="--c:var(--lavender)"></span><div class="tx"><b>' + esc(e.title) + '</b><span class="meta">' + [F.hhmm(e.time), F.hhmm(e.end)].filter(Boolean).join(' – ') + '</span></div><button class="icon-btn" data-a="eventForm" data-id="' + e.id + '" aria-label="' + t('edit') + '">' + icon('edit') + '</button></li>').join('') +
          items.tasks.map(Today.taskRow).join('') + '</ul>' : empty(t('noTasks'), 'sprout')) + '</section>';

      const deen = '<section class="card c6 tint-sage"><div class="card-h"><h3>' + t('deenToday') + '</h3><a href="#prayers">' + t('nav.prayers') + '</a></div><div class="togs">' +
        tog(dd.quran, 'dayFlag', 'data-f="quran"', '', t('quran')) + tog(dd.sadaqa, 'dayFlag', 'data-f="sadaqa"', '', t('sadaqa'), 'butter') +
        (ram ? tog(dd.taraweeh, 'dayFlag', 'data-f="taraweeh"', '', t('taraweeh'), 'lavender') : '') + '</div>' +
        '<div class="row" style="margin-top:12px"><label class="small muted" for="dFast">' + t('fasting') + '</label><span class="sp"></span><select id="dFast" data-ch="fastSet" style="width:auto">' + [['', t('fastNone')], ['sunnah', t('fastSunnah')], ['qada', t('fastQada')], ['ramadan', t('fastRamadan')]].map(([v, l]) => '<option value="' + v + '"' + ((dd.fast || '') === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></div>' +
        s.habits.filter(h => h.cat === 'spiritual' && C.habitDue(h, k)).map(h => '<div style="margin-top:8px">' + tog(h.log[k], 'habitTap', 'data-id="' + h.id + '"', '', esc(h.name), 'sage') + '</div>').join('') + '</section>';

      const care = '<section class="card c6"><div class="card-h"><h3>' + t('body') + '</h3><a href="#wellbeing">' + t('viewAll') + '</a></div>' +
        '<div class="row wrap" style="gap:8px"><button class="btn sm" data-a="workoutForm" data-kind="walk">' + icon('walk') + t('wk.walk') + '</button><button class="btn sm" data-a="workoutForm" data-kind="full">' + icon('pulse') + t('workout') + '</button><span class="sp"></span><span class="small muted">' + (wToday.length ? D.hm(wToday.reduce((a, w) => a + (+w.minutes || 0), 0)) + ' ✓' : '') + '</span></div>' +
        '<div class="lrow"><span class="lab">' + t('skincare') + '</span><div class="togs">' + tog(dd.skinAM, 'dayFlag', 'data-f="skinAM"', '', t('am'), 'rose') + tog(dd.skinPM, 'dayFlag', 'data-f="skinPM"', '', t('pm'), 'rose') + '</div></div>' +
        '<div class="lrow"><span class="lab">' + t('meals') + '</span><div class="meals">' + [1, 2, 3].map(n => '<button class="meal ' + ((dd.meals || 0) >= n ? 'on' : '') + '" data-a="meal" data-n="' + n + '" aria-label="' + t('mealN')[n - 1] + '">' + t('mealN')[n - 1] + '</button>').join('') + '</div></div>' +
        (lw && st.weightGoal ? '<div class="row lrow"><span class="lab" style="margin:0">' + t('weight') + '</span><b>' + F.num(lw.kg) + ' ' + t('kg') + '</b><span class="sp"></span><span class="tag low">' + (lw.kg >= st.weightGoal ? t('reached') : t('toGo', F.num(Math.round((st.weightGoal - lw.kg) * 10) / 10))) + '</span></div>' : '') + '</section>';

      const habits = '<section class="card c6"><div class="card-h"><h3>' + t('todayHabits') + '</h3><a href="#habits">' + t('viewAll') + '</a></div>' +
        (hs.filter(h => h.cat !== 'spiritual').length ? '<ul class="list">' + hs.filter(h => h.cat !== 'spiritual').map(h => '<li class="li ' + (h.log[k] ? 'done' : '') + '"><input type="checkbox" class="chk sage" data-ch="habitToday" data-id="' + h.id + '"' + (h.log[k] ? ' checked' : '') + ' aria-label="' + esc(h.name) + '"><div class="tx"><b>' + esc(h.name) + '</b>' + (h.mini ? '<span class="meta">' + t('tiny') + ': ' + esc(h.mini) + '</span>' : '') + '</div><span class="tag">' + F.num(C.streak(h)) + t('daysShort') + '</span></li>').join('') + '</ul>' : empty(t('noHabits'), 'sprout')) + '</section>';

      const bloom = '<section class="card c4"><div class="card-h"><h3>' + t('dailyBloom') + '</h3><a href="#progress">' + t('analytics') + '</a></div><div class="bloomday">' + ring(sc.pct || 0, 108, 10, Math.round((sc.pct || 0) * 100) + '%') +
        '<div class="bars-mini">' + sc.parts.map(([n, v]) => '<div class="bm" style="--c:' + partC[n] + '">' + partL[n] + '<div class="tr"><i style="width:' + Math.round(v * 100) + '%"></i></div></div>').join('') + '</div></div></section>';

      const qn = qaCount(k);
      const feel = '<section class="card c4"><div class="card-h"><h3>' + t('howFeel') + '</h3></div><div class="moods">' + t('moods').map((m, i) => '<button class="mood ' + (mood === i ? 'on' : '') + '" data-a="mood" data-m="' + i + '">' + C.moodFace(i, mood === i) + m + '</button>').join('') + '</div>' +
        '<div class="row" style="margin-top:16px"><div><b class="small">' + t('questions') + '</b><div class="muted small">' + t('answeredN', F.num(qn), F.num(3)) + '</div></div><span class="sp"></span><a class="btn sm ' + (qn < 3 && hr >= 18 ? 'primary' : '') + '" href="#journal">' + icon('journal') + t('answerNow') + '</a></div></section>';

      const coming = '<section class="card c4"><div class="card-h"><h3>' + t('upcoming') + '</h3><a href="#dates">' + t('viewAll') + '</a></div>' +
        (ups.length ? ups.map(({ d, n }) => { const dl = D.diff(k, n); return '<div class="dcard" data-a="go" data-to="dates"><div class="cd" style="--c:var(--' + dateColor(d.type) + ')"><b>' + F.num(D.parse(n).getDate()) + '</b><small>' + F.date(n, { month: 'short' }) + '</small></div><div class="tx" style="flex:1"><b style="font-weight:500">' + esc(d.title) + '</b><div class="muted small">' + t('dt.' + d.type) + '</div></div><span class="tag">' + (dl === 0 ? t('isToday') : dl === 1 ? t('tomorrow') : F.num(dl) + ' ' + t('daysLeft')) + '</span></div>'; }).join('') : empty(t('none'), 'gift')) + '</section>';

      return '<div class="hero"><section class="greet"><div><h1>' + esc(greet) + (st.name ? ', ' + esc(st.name) : '') + '</h1>' +
        '<div class="dates"><b>' + F.date(k) + '</b> · ' + F.hijri(k) + '</div><button class="chip ' + (light ? 'on' : '') + '" data-a="dayFlag" data-f="light" style="margin-top:12px">' + icon('moon') + ' ' + t('lightDay') + '</button></div><p class="quote">' + esc(quote) + '</p>' + Bloom.Art.bouquet + '</section>' +
        '<section class="card prayer-card"><div class="card-h"><h3>' + t('nextPrayer') + '</h3><a href="#prayers">' + t('viewAll') + '</a></div>' +
        '<div class="row"><div class="pn">' + t(nx.name) + '</div><span class="sp"></span><div style="text-align:end"><div style="font:600 22px var(--serif)">' + (nx.at ? F.clock(nx.at) : '—') + '</div><div class="muted small">' + t('in_') + ' <span id="nextCd">' + (nx.at ? countdown(nx.at) : '') + '</span></div></div></div>' +
        strip(k, kept, pt, nx.name) + ramLine +
        '<p class="muted small" style="margin:10px 0 0">' + esc(st.city || '') + ' · ' + F.num(prayedN) + '/5 ' + t('prayed') + ' · ' + t('tapCycle') + '</p></section></div>' +
        banners.map(([ic, tx, c]) => '<div class="banner b-' + c + '">' + icon(ic) + '<span>' + tx + '</span></div>').join('') +
        '<div class="grid">' + (D.dow(k) === 0 ? recapCard(D.weekStart(k), 'c12') : '') +
        myDay + deen + (light ? '' : care + habits) + bloom + feel + coming + '</div>';
    },
    tick() {
      const el = document.getElementById('nextCd'); if (!el) return;
      const nx = Prayer.next(); if (nx.at) el.textContent = countdown(nx.at);
    }
  };
  Act.habitTap = el => { const h = S().habits.find(h => h.id === el.dataset.id), k = D.today(); if (!h) return; if (h.log[k]) delete h.log[k]; else h.log[k] = true; save(); re(); };

  /* ================= DEEN (prayers route) ================= */
  let vault = null; // unlocked duas live only in memory
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64 = buf => { let s = ''; new Uint8Array(buf).forEach(b => s += String.fromCharCode(b)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const hasCrypto = () => !!(window.crypto && crypto.subtle);
  async function keyFrom(pin, salt) {
    const base = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function vSave() {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, vault.key, enc.encode(JSON.stringify(vault.items)));
    S().duaVault = { salt: b64(vault.salt), iv: b64(iv), data: b64(ct) }; save();
  }
  const lockVault = () => { if (vault) { vault = null; if (Bloom.route() === 'prayers') re(); } };
  addEventListener('hashchange', () => { vault = null; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) lockVault(); });

  Act.duaOpen = () => {
    if (!hasCrypto()) return UI.toast(t('noCrypto'));
    const s = S(), fresh = !s.duaVault;
    form({
      title: fresh ? t('setPin') : t('duas'), submit: fresh ? t('save') : t('open'),
      fields: [{ name: 'pin', label: t('pin'), type: 'password', required: true, full: true }].concat(fresh ? [{ name: 'pin2', label: t('pinAgain'), type: 'password', required: true, full: true }, { name: 'h', type: 'html', html: '<p class="muted small" style="margin:0">' + t('pinHint') + '</p>', full: true }] : []),
      onSubmit: async v => {
        if (fresh) {
          if (v.pin.length < 4) { UI.toast(t('pinShort')); return false; }
          if (v.pin !== v.pin2) { UI.toast(t('pinMismatch')); return false; }
          const salt = crypto.getRandomValues(new Uint8Array(16));
          vault = { key: await keyFrom(v.pin, salt), salt, items: [] }; await vSave();
        } else {
          try {
            const x = s.duaVault, salt = unb64(x.salt), key = await keyFrom(v.pin, salt);
            const ptx = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(x.iv) }, key, unb64(x.data));
            vault = { key, salt, items: JSON.parse(dec.decode(ptx)) };
          } catch (e) { UI.toast(t('pinWrong')); return false; }
        }
        re();
      }
    });
    setTimeout(() => { const p = document.getElementById('f_pin'); if (p) { p.setAttribute('inputmode', 'numeric'); p.setAttribute('autocomplete', 'off'); p.focus(); } const p2 = document.getElementById('f_pin2'); if (p2) { p2.setAttribute('inputmode', 'numeric'); p2.setAttribute('autocomplete', 'off'); } }, 30);
  };
  Act.duaLock = () => lockVault();
  async function duaAdd() { const inp = document.getElementById('duaNew'); const v = inp && inp.value.trim(); if (!v || !vault) return; vault.items.unshift({ id: Store.uid(), text: v, date: D.today(), answered: false }); await vSave(); re(); }
  Act.duaAdd = duaAdd;
  Act.duaAns = async el => { const d = vault && vault.items.find(x => x.id === el.dataset.id); if (!d) return; d.answered = !d.answered; await vSave(); re(); };
  Act.duaDel = async el => { if (!vault) return; if (!(await UI.confirmBox(t('confirmDelete')))) return; vault.items = vault.items.filter(x => x.id !== el.dataset.id); await vSave(); re(); };
  Act.duaReset = async () => { if (await UI.confirmBox(t('confirmResetDuas'), t('delete'))) { delete S().duaVault; vault = null; save(); re(); } };
  Act.juz = el => { const s = S(); s.khatma = s.khatma || {}; const n = el.dataset.n; if (s.khatma[n]) delete s.khatma[n]; else s.khatma[n] = D.today(); save(); re(); };
  Act.qada = el => { const st = S().settings; st.qadaOwed = Math.max(0, (+st.qadaOwed || 0) + +el.dataset.n); save(); re(); };

  Pages.prayers = {
    render() {
      const s = S(), st = s.settings, k = D.today(), pt = Prayer.forDay(k), nx = Prayer.next(), kept = s.prayers[k] || {}, dd = dayGet(k);
      const week = D.last(7), ram = inRamadan(k);
      const base = D.parse(k), first = new Date(base.getFullYear(), base.getMonth(), 1), dim = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
      const month = D.range(D.key(first), dim);
      const next30 = D.range(k, 30).map(d => [d, fastInfo(d).filter(x => x.key !== 'ramadan' && (x.strong || x.key === 'shawwal'))]).filter(x => x[1].length).slice(0, 8);
      const hy = hp(k).y, fastedYear = Object.keys(s.day).filter(d => s.day[d].fast && hp(d).y === hy).length;
      const qadaDone = Object.keys(s.day).filter(d => s.day[d].fast === 'qada' && d >= (st.qadaSince || '0000')).length;
      const qadaLeft = Math.max(0, (+st.qadaOwed || 0) - qadaDone);

      const today = '<section class="card c7"><div class="card-h"><h3>' + t('today') + '</h3><span class="tag">' + t('nextPrayer') + ': ' + t(nx.name) + ' · <span id="nextCd2"></span></span></div><ul class="list">' + Prayer.ORDER.map(p => {
        if (p === 'sunrise') return '<li class="li"><span style="width:24px;display:grid;place-items:center;color:var(--butter-d)">' + icon('sun') + '</span><div class="tx"><b>' + t(p) + '</b></div><span class="ptime">' + (pt[p] ? F.clock(pt[p]) : '—') + '</span></li>';
        const cur = C.ps(kept[p]);
        return '<li class="li prow"><div class="tx"><b>' + t(p) + '</b><span class="ptime' + (p === nx.name ? ' nx' : '') + '">' + (pt[p] ? F.clock(pt[p]) : '—') + '</span></div><div class="pseg">' + PS.map(v => '<button class="' + (cur === v ? 'on ' + v : '') + '" data-a="praySet" data-p="' + p + '" data-v="' + v + '" aria-pressed="' + (cur === v) + '">' + psLabel(v) + '</button>').join('') + '</div></li>';
      }).join('') + '</ul>' + (ram ? '<div class="ramline">' + '<span>' + icon('moon') + t('suhoor') + ' <b>' + (pt.fajr ? F.clock(pt.fajr) : '—') + '</b></span><span>' + icon('sun') + t('iftar') + ' <b>' + (pt.maghrib ? F.clock(pt.maghrib) : '—') + '</b></span></div>' : '') +
        '<p class="muted small" style="margin:10px 0 0">' + (st.method === 'mwl' && /beirut|بيروت/i.test(st.city) ? t('beirutNote') : esc(Prayer.METHODS[st.method]?.name || '')) + '</p></section>';

      const deen = '<section class="card c5 tint-sage"><div class="card-h"><h3>' + t('deenToday') + '</h3></div><div class="togs">' + tog(dd.quran, 'dayFlag', 'data-f="quran"', '', t('quran')) + tog(dd.sadaqa, 'dayFlag', 'data-f="sadaqa"', '', t('sadaqa'), 'butter') + (ram ? tog(dd.taraweeh, 'dayFlag', 'data-f="taraweeh"', '', t('taraweeh'), 'lavender') : '') + '</div>' +
        '<div class="row" style="margin-top:12px"><label class="small muted" for="dFast2">' + t('fasting') + '</label><span class="sp"></span><select id="dFast2" data-ch="fastSet" style="width:auto">' + [['', t('fastNone')], ['sunnah', t('fastSunnah')], ['qada', t('fastQada')], ['ramadan', t('fastRamadan')]].map(([v, l]) => '<option value="' + v + '"' + ((dd.fast || '') === v ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></div>' +
        '<div class="hweek" style="margin-top:14px">' + week.map(d => { const x = dayGet(d); return '<span class="hd ' + (x.quran ? 'on' : '') + '" style="--c:var(--sage)" title="' + F.date(d, { weekday: 'long' }) + '">' + t('wDays')[D.dow(d)].slice(0, st.lang === 'ar' ? 3 : 2) + '</span>'; }).join('') + '</div><p class="muted small" style="margin:6px 0 0">' + t('quran') + ' · ' + t('last7') + '</p>' +
        (s.habits.filter(h => h.cat === 'spiritual').length ? '<div style="margin-top:12px" class="togs">' + s.habits.filter(h => h.cat === 'spiritual').map(h => tog(h.log[k], 'habitTap', 'data-id="' + h.id + '"', '', esc(h.name))).join('') + '</div>' : '') + '</section>';

      const fasts = '<section class="card c6"><div class="card-h"><h3>' + t('upcomingFasts') + '</h3><span class="muted small">' + F.hijri(k, { month: 'long', year: 'numeric' }) + '</span></div>' +
        (next30.length ? '<ul class="list">' + next30.map(([d, fs]) => '<li class="li"><span class="dot" style="--c:var(--butter)"></span><div class="tx"><b>' + fs.map(f => t('fd.' + f.key)).join(' · ') + '</b><span class="meta">' + F.date(d, { weekday: 'long', day: 'numeric', month: 'short' }) + ' · ' + F.hijri(d, { day: 'numeric', month: 'long' }) + '</span></div>' + (d === k ? '<span class="tag high">' + t('isToday') + '</span>' : D.diff(k, d) === 1 ? '<span class="tag">' + t('tomorrow') + '</span>' : '') + '</li>').join('') + '</ul>' : empty(t('none'), 'moon')) +
        '<div class="kpis two" style="margin-top:14px"><div class="kpi" style="--c:var(--butter-d)"><div class="l">' + icon('sun') + t('fastedYear') + '</div><div class="v">' + F.num(fastedYear) + '</div></div>' +
        '<div class="kpi" style="--c:var(--rose-d)"><div class="l">' + icon('moon') + t('qadaLeft') + '</div><div class="v row" style="gap:8px"><button class="icon-btn" data-a="qada" data-n="-1" aria-label="-1">−</button>' + F.num(qadaLeft) + '<button class="icon-btn" data-a="qada" data-n="1" aria-label="+1">+</button></div></div></div></section>';

      const duas = '<section class="card c6 tint-lav"><div class="card-h"><h3>' + icon('heart') + ' ' + t('duas') + '</h3>' + (vault ? '<button class="btn sm" data-a="duaLock">' + icon('pin') + t('lock') + '</button>' : '') + '</div>' +
        (vault ? '<form class="row" onsubmit="return false"><input id="duaNew" placeholder="' + t('newDua') + '" aria-label="' + t('newDua') + '" autocomplete="off"><button class="btn primary sm" data-a="duaAdd">' + icon('plus') + t('add') + '</button></form>' +
          (vault.items.length ? '<ul class="list" style="margin-top:10px">' + vault.items.map(d => '<li class="li ' + (d.answered ? 'done' : '') + '"><div class="tx"><b>' + esc(d.text) + '</b><span class="meta">' + F.date(d.date, { day: 'numeric', month: 'short', year: 'numeric' }) + (d.answered ? ' · ' + t('answered') : '') + '</span></div><button class="icon-btn" data-a="duaAns" data-id="' + d.id + '" aria-label="' + t('answered') + '">' + icon('check') + '</button><button class="icon-btn" data-a="duaDel" data-id="' + d.id + '" aria-label="' + t('delete') + '">' + icon('trash') + '</button></li>').join('') + '</ul>' : '')
          : '<p class="muted" style="margin:0 0 14px">' + t('duaLocked') + '</p><button class="btn primary" data-a="duaOpen">' + icon('heart') + t('openDuas') + '</button>' + (s.duaVault ? ' <button class="btn ghost sm danger-t" data-a="duaReset">' + t('resetDuas') + '</button>' : '')) + '</section>';

      const khatma = ram ? '<section class="card c12"><div class="card-h"><h3>' + t('khatma') + '</h3><span class="tag low">' + F.num(Object.keys(s.khatma || {}).length) + ' / ' + F.num(30) + '</span></div><div class="juz">' + Array.from({ length: 30 }, (_, i) => '<button class="' + ((s.khatma || {})[i + 1] ? 'on' : '') + '" data-a="juz" data-n="' + (i + 1) + '" aria-label="' + t('juz') + ' ' + (i + 1) + '">' + F.num(i + 1) + '</button>').join('') + '</div></section>' : '';

      const log = '<section class="card c12"><div class="card-h"><h3>' + t('prayerLog') + '</h3><span class="muted small">' + t('last7') + ' · ' + t('tapCycle') + '</span></div><div class="scroll"><table class="plog"><thead><tr><th></th>' + week.map(d => '<th>' + F.date(d, { weekday: 'short' }) + '</th>').join('') + '</tr></thead><tbody>' + Prayer.FIVE.map(p => '<tr><th>' + t(p) + '</th>' + week.map(d => { const v = C.ps(s.prayers[d]?.[p]); return '<td><button class="pdot ' + (v || '') + '" data-a="prayToggle" data-p="' + p + '" data-date="' + d + '" aria-label="' + t(p) + ' ' + F.date(d, { weekday: 'long' }) + ': ' + psLabel(v) + '">' + (v === 'on' ? icon('check') : v === 'late' ? icon('clock') : v === 'miss' ? icon('x') : '') + '</button></td>'; }).join('') + '</tr>').join('') + '</tbody></table></div>' +
        '<div class="legend">' + PS.map(v => '<span class="pdot sm ' + v + '"></span>' + psLabel(v)).join(' ') + '</div></section>';

      const table = '<section class="card c12"><div class="card-h"><h3>' + F.date(k, { month: 'long', year: 'numeric' }) + '</h3><span class="muted small">' + F.hijri(month[0], { month: 'long' }) + ' – ' + F.hijri(month[month.length - 1], { month: 'long', year: 'numeric' }) + '</span></div><div class="scroll"><table style="width:100%;border-collapse:collapse;font-size:14px;min-width:620px"><thead><tr style="color:var(--ink2)"><th style="text-align:start;padding:8px">' + t('date') + '</th><th style="text-align:start">' + t('hijri') + '</th>' + Prayer.ORDER.map(p => '<th>' + t(p) + '</th>').join('') + '</tr></thead><tbody>' + month.map(d => { const x = Prayer.forDay(d); return '<tr style="border-top:1px dashed var(--line);' + (d === k ? 'background:var(--sage-l);font-weight:600' : '') + '"><td style="padding:7px 8px">' + F.date(d, { weekday: 'short', day: 'numeric' }) + '</td><td class="muted">' + F.hijri(d, { day: 'numeric', month: 'short' }) + '</td>' + Prayer.ORDER.map(p => '<td style="text-align:center">' + (x[p] ? F.clock(x[p]) : '—') + '</td>').join('') + '</tr>'; }).join('') + '</tbody></table></div></section>';

      return '<header class="ph"><div><h1>' + t('nav.prayers') + '</h1><div class="sub">' + F.hijri(k, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' + esc(st.city) + '</div></div><div class="acts"><a class="btn" href="#settings">' + icon('gear') + t('location') + '</a></div></header>' +
        (ram ? '<div class="banner b-sage">' + icon('moon') + '<span>' + t('ramadanOn') + '</span></div>' : '') +
        '<div class="grid">' + today + deen + khatma + fasts + duas + log + table + '</div>';
    },
    mount(root) {
      const inp = root.querySelector('#duaNew'); if (inp) { inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); duaAdd(); } }); inp.focus(); }
      this.tick();
    },
    tick() { const el = document.getElementById('nextCd2'); if (!el) return; const nx = Prayer.next(); if (nx.at) el.textContent = countdown(nx.at); }
  };

  /* ================= BODY & CARE (wellbeing route) ================= */
  let bDay = null;
  const WK = ['walk', 'upper', 'lower', 'full', 'other'];
  Act.workoutForm = el => {
    const s = S(), w = el.dataset.id ? s.workouts.find(x => x.id === el.dataset.id) : null, kind = w?.kind || el.dataset.kind || 'full';
    form({
      title: w ? t('edit') : t('addWorkout'),
      fields: [
        { name: 'kind', label: t('kind'), type: 'select', value: kind, options: WK.map(x => [x, t('wk.' + x)]), full: true },
        { name: 'minutes', label: t('minutes_'), type: 'number', min: 1, value: w?.minutes || (kind === 'walk' ? 30 : 20) },
        { name: 'date', label: t('date'), type: 'date', value: w?.date || bDay || D.today() },
        { name: 'note', label: t('note'), value: w?.note, full: true, placeholder: kind === 'walk' ? '' : '3 × 12 …' }
      ],
      onSubmit: v => { v.minutes = +v.minutes || 0; if (w) Object.assign(w, v); else s.workouts.push(Object.assign({ id: Store.uid() }, v)); save(); UI.toast(t('saved')); re(); },
      onDelete: w ? () => { s.workouts = s.workouts.filter(x => x !== w); save(); UI.closeModal(); re(); } : null
    });
  };
  Act.weightLog = () => {
    const inp = document.getElementById('wKg'), kg = Math.round(parseFloat(inp && inp.value) * 10) / 10;
    if (!kg || kg < 20 || kg > 250) return inp && inp.classList.add('err');
    const s = S(), k = bDay || D.today(), ex = s.weights.find(w => w.date === k);
    if (ex) ex.kg = kg; else s.weights.push({ date: k, kg });
    save(); UI.toast(t('saved')); re();
  };
  Act.weightDel = el => { const s = S(); s.weights = s.weights.filter(w => w.date !== el.dataset.d); save(); re(); };
  Act.bDate = el => { bDay = el.value && el.value !== D.today() ? el.value : null; re(); };
  Act.sleepSet = el => { day(bDay || D.today())[el.dataset.f] = el.value; save(); };
  Act.bSet = el => { S().settings[el.dataset.k] = el.type === 'number' ? +el.value : el.value; save(); re(); };

  Pages.wellbeing = {
    render() {
      const s = S(), st = s.settings, k = bDay || D.today(), dd = dayGet(k), week = D.last(7, k);
      const wk = s.workouts.filter(w => w.date === k), wWeek = s.workouts.filter(w => week.includes(w.date));
      const mins = week.map(d => [d, s.workouts.filter(w => w.date === d).reduce((a, w) => a + (+w.minutes || 0), 0)]), mx = Math.max(20, ...mins.map(x => x[1]));
      const ws = s.weights.slice().sort((a, b) => a.date.localeCompare(b.date)), lw = ws[ws.length - 1];
      const start = +st.weightStart || (ws[0] && ws[0].kg) || 0, goal = +st.weightGoal || 0;
      const prog = lw && goal > start ? Math.max(0, Math.min(1, (lw.kg - start) / (goal - start))) : 0;
      const wakeG = toMin(st.wakeGoal || '09:00');

      const workout = '<section class="card c6"><div class="card-h"><h3>' + t('workouts') + '</h3><span class="tag low">' + t('thisWeekN') + ': ' + t('timesN', F.num(wWeek.length)) + '</span></div>' +
        '<div class="row wrap" style="gap:8px">' + WK.slice(0, 4).map(x => '<button class="btn sm" data-a="workoutForm" data-kind="' + x + '">' + icon(x === 'walk' ? 'walk' : 'pulse') + t('wk.' + x) + '</button>').join('') + '</div>' +
        (wk.length ? '<ul class="list" style="margin-top:10px">' + wk.map(w => '<li class="li"><span class="dot" style="--c:var(--peach)"></span><div class="tx"><b>' + t('wk.' + w.kind) + '</b><span class="meta">' + D.hm(+w.minutes || 0) + (w.note ? ' · ' + esc(w.note) : '') + '</span></div><button class="icon-btn" data-a="workoutForm" data-id="' + w.id + '" aria-label="' + t('edit') + '">' + icon('edit') + '</button></li>').join('') + '</ul>' : '') +
        '<div class="vbars" style="margin-top:12px">' + mins.map(([d, v]) => '<div class="vb ' + (d === k ? 'today' : '') + '" style="--c:var(--peach);--cd:var(--peach-d)"><i style="height:' + Math.round(v / mx * 100) + '%"' + (v ? ' data-v="' + D.hm(v) + '"' : '') + '></i>' + F.date(d, { weekday: 'narrow' }) + '</div>').join('') + '</div></section>';

      const weight = '<section class="card c6"><div class="card-h"><h3>' + t('weight') + '</h3>' + (lw && goal ? '<span class="tag low">' + (lw.kg >= goal ? t('reached') : t('toGo', F.num(Math.round((goal - lw.kg) * 10) / 10))) + '</span>' : '') + '</div>' +
        '<div class="row wrap"><div class="stat"><span class="big">' + (lw ? F.num(lw.kg) : '—') + '<small>' + t('kg') + '</small></span></div><span class="sp"></span><form class="row" onsubmit="return false" style="gap:6px"><input id="wKg" type="number" step="0.1" min="20" max="250" inputmode="decimal" placeholder="' + t('kg') + '" style="width:90px" aria-label="' + t('logWeight') + '"><button class="btn sm primary" data-a="weightLog">' + t('logWeight') + '</button></form></div>' +
        '<div class="bar" style="margin-top:12px"><i style="width:' + Math.round(prog * 100) + '%;background:var(--sage-d)"></i></div><div class="row small muted" style="margin-top:6px"><span>' + t('start_') + ' <input type="number" step="0.1" value="' + esc(st.weightStart) + '" data-ch="bSet" data-k="weightStart" class="mini-in" aria-label="' + t('start_') + '"> ' + t('kg') + '</span><span class="sp"></span><span>' + t('goalW') + ' <input type="number" step="0.1" value="' + esc(st.weightGoal) + '" data-ch="bSet" data-k="weightGoal" class="mini-in" aria-label="' + t('goalW') + '"> ' + t('kg') + '</span></div>' +
        '<svg class="spark wchart" id="wChart" role="img" aria-label="' + t('weightTrend') + '"></svg></section>';

      const skin = '<section class="card c4"><div class="card-h"><h3>' + t('skincare') + '</h3></div><div class="togs">' + tog(dd.skinAM, 'dayFlag', 'data-f="skinAM" data-date="' + k + '"', '', t('am'), 'rose') + tog(dd.skinPM, 'dayFlag', 'data-f="skinPM" data-date="' + k + '"', '', t('pm'), 'rose') + '</div>' +
        '<div class="hweek" style="margin-top:14px">' + week.map(d => { const x = dayGet(d), n = (x.skinAM ? 1 : 0) + (x.skinPM ? 1 : 0); return '<span class="hd ' + (n ? 'on' : '') + '" style="--c:' + (n === 2 ? 'var(--rose)' : 'color-mix(in srgb,var(--rose) 45%,var(--bg))') + '" title="' + F.date(d, { weekday: 'long' }) + '">' + F.num(n) + '</span>'; }).join('') + '</div></section>';

      const meals = '<section class="card c4"><div class="card-h"><h3>' + t('meals') + '</h3><span class="muted small">' + t('ate3') + '</span></div><div class="meals">' + [1, 2, 3].map(n => '<button class="meal ' + ((dd.meals || 0) >= n ? 'on' : '') + '" data-a="meal" data-n="' + n + '" data-date="' + k + '">' + t('mealN')[n - 1] + '</button>').join('') + '</div>' +
        '<div class="hweek" style="margin-top:14px">' + week.map(d => { const n = dayGet(d).meals || 0; return '<span class="hd ' + (n >= 3 ? 'on' : '') + '" style="--c:var(--butter)" title="' + F.date(d, { weekday: 'long' }) + '">' + F.num(n) + '</span>'; }).join('') + '</div></section>';

      const sleep = '<section class="card c4"><div class="card-h"><h3>' + t('sleepRhythm') + '</h3></div>' +
        '<div class="row"><label class="small muted" for="sWake" style="min-width:90px">' + t('wakeUp') + '</label><input id="sWake" type="time" value="' + esc(dd.wake || '') + '" data-ch="sleepSet" data-f="wake"></div>' +
        '<div class="row" style="margin-top:8px"><label class="small muted" for="sBed" style="min-width:90px">' + t('bedTime') + '</label><input id="sBed" type="time" value="' + esc(dd.bed || '') + '" data-ch="sleepSet" data-f="bed"></div>' +
        '<div class="hweek" style="margin-top:14px">' + week.map(d => { const w = toMin(dayGet(d).wake); const ok = w != null && wakeG != null && w <= wakeG + 15; return '<span class="hd ' + (ok ? 'on' : '') + '" style="--c:var(--sky)" title="' + (dayGet(d).wake || '') + '">' + t('wDays')[D.dow(d)].slice(0, st.lang === 'ar' ? 3 : 2) + '</span>'; }).join('') + '</div>' +
        '<div class="row small muted" style="margin-top:12px;gap:6px"><span>' + t('wakeGoal') + '</span><input type="time" value="' + esc(st.wakeGoal) + '" data-ch="bSet" data-k="wakeGoal" class="mini-in t"><span class="sp"></span><span>' + t('windDown') + '</span><input type="time" value="' + esc(st.windDown) + '" data-ch="bSet" data-k="windDown" class="mini-in t"></div></section>';

      return '<header class="ph"><div><h1>' + t('nav.wellbeing') + '</h1><div class="sub">' + F.date(k) + '</div></div><div class="acts"><input type="date" data-ch="bDate" value="' + k + '" max="' + D.today() + '" style="width:auto" aria-label="' + t('date') + '"></div></header>' +
        '<div class="grid">' + workout + weight + skin + meals + sleep + '</div>';
    },
    mount(root) {
      const svg = root.querySelector('#wChart'); if (!svg) return;
      const draw = () => drawWeight(svg); draw();
      if (window.__wRO) window.__wRO.disconnect(); window.__wRO = new ResizeObserver(draw); window.__wRO.observe(svg);
    }
  };
  function drawWeight(svg) {
    const s = S(), st = s.settings, ws = s.weights.slice().sort((a, b) => a.date.localeCompare(b.date)).slice(-60);
    const w = svg.clientWidth || 300, h = 120, pad = 14;
    if (!ws.length) { svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h); svg.innerHTML = '<text x="' + w / 2 + '" y="64" text-anchor="middle" fill="currentColor" opacity=".5" font-size="14">' + esc(t('logWeight')) + '</text>'; return; }
    const goal = +st.weightGoal || ws[ws.length - 1].kg, vals = ws.map(x => x.kg).concat([goal, +st.weightStart || ws[0].kg]);
    const lo = Math.min(...vals) - .5, hi = Math.max(...vals) + .5;
    const t0 = D.parse(ws[0].date).getTime(), t1 = Math.max(t0 + 864e5, D.parse(ws[ws.length - 1].date).getTime());
    const X = d => pad + (D.parse(d).getTime() - t0) / (t1 - t0) * (w - 2 * pad), Y = v => h - pad - (v - lo) / (hi - lo) * (h - 2 * pad);
    const line = ws.map((p, i) => (i ? 'L' : 'M') + X(p.date).toFixed(1) + ' ' + Y(p.kg).toFixed(1)).join(' ');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.innerHTML = '<line x1="' + pad + '" x2="' + (w - pad) + '" y1="' + Y(goal) + '" y2="' + Y(goal) + '" class="goal"/><text x="' + (w - pad) + '" y="' + (Y(goal) - 5) + '" text-anchor="end" class="gl">' + F.num(goal) + ' ' + t('kg') + '</text>' +
      '<path class="l" d="' + line + '"/>' + ws.map(p => '<circle r="3.5" cx="' + X(p.date) + '" cy="' + Y(p.kg) + '"/>').join('');
  }

  /* ================= ANALYTICS (progress route) ================= */
  let pDays = 7;
  Act.pDays = el => { pDays = +el.dataset.v; re(); };
  Pages.progress = {
    render() {
      const s = S(), k = D.today(), st0 = started(), allDays = D.last(pDays), days = allDays.filter(d => d >= st0), n = Math.max(1, days.length);
      const kpi = (ic, c, l, v) => '<div class="kpi" style="--c:var(--' + c + ')"><div class="l">' + icon(ic) + l + '</div><div class="v">' + v + '</div></div>';
      let slots = 0, onT = 0, prayed = 0; const missBy = {};
      days.forEach(d => { const p = s.prayers[d] || {}, dueP = due(d); Prayer.FIVE.forEach(x => { const v = C.ps(p[x]); if (!v && !dueP.includes(x)) return; slots++; if (v === 'on') { onT++; prayed++; } else if (v === 'late') { prayed++; missBy[x] = (missBy[x] || 0) + .5; } else missBy[x] = (missBy[x] || 0) + 1; }); });
      const qd = days.filter(d => dayGet(d).quran).length;
      const wo = s.workouts.filter(w => days.includes(w.date)), woMin = wo.reduce((a, w) => a + (+w.minutes || 0), 0);
      const skin = days.reduce((a, d) => a + (dayGet(d).skinAM ? 1 : 0) + (dayGet(d).skinPM ? 1 : 0), 0);
      const hRates = s.habits.map(h => [h, C.habitRate(h, days)]).filter(x => x[1] != null), habitAvg = avg(hRates.map(x => x[1]));
      const moods = days.map(d => s.journal[d]?.mood).filter(x => x != null);
      const tasks = s.tasks.filter(x => days.includes(x.date));
      const lw = latestWeight(), st = s.settings;
      const fastN = days.filter(d => dayGet(d).fast).length, sadN = days.filter(d => dayGet(d).sadaqa).length;

      const hs = D.weekStart(D.add(k, -7 * 17)), hdays = D.range(hs, 7 * 18).filter(d => d <= k);
      const heat = hdays.map(d => { const sc = C.score(d).pct; const l = sc == null ? 0 : sc < .25 ? 1 : sc < .5 ? 2 : sc < .75 ? 3 : 4; return '<i class="l' + l + (d === k ? ' t' : '') + '" title="' + F.date(d, { day: 'numeric', month: 'short' }) + (sc != null ? ' · ' + Math.round(sc * 100) + '%' : '') + '"></i>'; }).join('');

      const pbars = allDays.slice(-14).map(d => { const p = s.prayers[d] || {}; const c = { on: 0, late: 0, miss: 0 }; Prayer.FIVE.forEach(x => { const v = C.ps(p[x]); if (v) c[v]++; }); return '<div class="sb" title="' + F.date(d, { weekday: 'long', day: 'numeric' }) + '"><div class="stk">' + ['on', 'late', 'miss'].map(v => '<i class="' + v + '" style="height:' + c[v] * 20 + '%"></i>').join('') + '</div>' + (pDays === 7 ? F.date(d, { weekday: 'narrow' }) : F.num(D.parse(d).getDate())) + '</div>'; }).join('');

      const wmins = allDays.slice(-14).map(d => [d, s.workouts.filter(w => w.date === d).reduce((a, w) => a + (+w.minutes || 0), 0)]), wmx = Math.max(20, ...wmins.map(x => x[1]));

      /* insights */
      const ins = [];
      const mm = Object.entries(missBy).sort((a, b) => b[1] - a[1])[0];
      if (slots >= 5) ins.push(['moon', mm && mm[1] > 0 ? t('ins2.missedMost', t(mm[0])) : t('ins2.allOnTime')]);
      let qs = 0, qk = dayGet(k).quran ? k : D.add(k, -1); while (dayGet(qk).quran && qs < 400) { qs++; qk = D.add(qk, -1); }
      if (qs >= 2) ins.push(['journal', t('ins2.quranStreak', F.num(qs))]);
      const m30 = D.last(30), wd = m30.filter(d => s.workouts.some(w => w.date === d)), md = d => s.journal[d]?.mood;
      const a1 = avg(wd.map(md).filter(x => x != null)), a2 = avg(m30.filter(d => !wd.includes(d)).map(md).filter(x => x != null));
      if (a1 != null && a2 != null && wd.length >= 2) ins.push(['pulse', t('ins2.workMood', esc(t('moods')[Math.round(a1)]), esc(t('moods')[Math.round(a2)]))]);
      if (lw && st.weightStart && st.weightGoal && lw.kg > st.weightStart) ins.push(['heart', t('ins2.weightUp', F.num(Math.round((lw.kg - st.weightStart) * 10) / 10), lw.kg >= st.weightGoal ? '0' : F.num(Math.round((st.weightGoal - lw.kg) * 10) / 10) + ' ' + t('kg'))]);
      const wakes = m30.map(d => toMin(dayGet(d).wake)).filter(x => x != null), wg = toMin(st.wakeGoal || '09:00');
      if (wakes.length >= 3) ins.push(['sun', t('ins2.wake', F.num(wakes.filter(x => x <= wg + 15).length), F.num(wakes.length))]);
      const best = hRates.slice().sort((a, b) => b[1] - a[1])[0];
      if (best && best[1] > 0) ins.push(['sprout', t('ins.bestHabit', esc(best[0].name), Math.round(best[1] * 100))]);
      if (!ins.length) ins.push(['flower', t('ins.start')]);

      const hb = hRates.slice().sort((a, b) => b[1] - a[1]);
      return '<header class="ph"><div><h1>' + t('analytics') + '</h1><div class="sub">' + F.date(allDays[0], { day: 'numeric', month: 'short' }) + ' – ' + F.date(k, { day: 'numeric', month: 'short' }) + '</div></div><div class="acts"><div class="seg">' + [[7, t('week')], [30, t('month')]].map(([v, l]) => '<button data-a="pDays" data-v="' + v + '" class="' + (pDays === v ? 'on' : '') + '">' + l + '</button>').join('') + '</div></div></header>' +
        '<div class="kpis" style="margin-bottom:18px">' +
        kpi('moon', 'lavender-d', t('onTimeRate'), slots ? pct(onT / slots) : '—') + kpi('moon', 'sage-d', t('prayedRate'), slots ? pct(prayed / slots) : '—') +
        kpi('journal', 'sage-d', t('quranDays'), F.num(qd) + '<small class="muted" style="font-size:16px"> / ' + F.num(n) + '</small>') +
        kpi('pulse', 'peach-d', t('workoutsN'), F.num(wo.length) + '<small class="muted" style="font-size:16px"> · ' + D.hm(woMin) + '</small>') +
        kpi('heart', 'rose-d', t('weightNow'), lw ? F.num(lw.kg) + (st.weightGoal ? '<small class="muted" style="font-size:16px"> → ' + F.num(st.weightGoal) + '</small>' : '') : '—') +
        kpi('flower', 'rose-d', t('skinRate'), pct(skin / (n * 2))) + kpi('sprout', 'sage-d', t('habitRate'), pct(habitAvg)) +
        kpi('check', 'rose-d', t('tasksDone'), F.num(tasks.filter(x => x.done).length) + '<small class="muted" style="font-size:16px"> / ' + F.num(tasks.length) + '</small>') +
        kpi('sun', 'butter-d', t('fastDays') + ' · ' + t('sadaqa'), F.num(fastN) + ' · ' + F.num(sadN)) +
        kpi('heart', 'peach-d', t('avgMood'), moods.length ? esc(t('moods')[Math.round(avg(moods))]) : '—') + '</div>' +
        '<div class="grid">' + recapCard(recapWeek(), 'c5') +
        '<section class="card c7"><div class="card-h"><h3>' + t('insights') + '</h3></div>' + ins.map(([ic, tx]) => '<div class="insight">' + icon(ic) + '<span>' + tx + '</span></div>').join('') + '</section>' +
        '<section class="card c6"><div class="card-h"><h3>' + t('prayerStatus') + '</h3></div><div class="sbars">' + pbars + '</div><div class="legend">' + PS.map(v => '<span class="pdot sm ' + v + '"></span>' + psLabel(v)).join(' ') + '</div></section>' +
        '<section class="card c6"><div class="card-h"><h3>' + t('weightTrend') + '</h3><a href="#wellbeing">' + t('nav.wellbeing') + '</a></div><svg class="spark wchart" id="wChart" role="img" aria-label="' + t('weightTrend') + '"></svg></section>' +
        '<section class="card c6"><div class="card-h"><h3>' + t('workoutMin') + '</h3><span class="muted small">' + D.hm(woMin) + '</span></div><div class="vbars">' + wmins.map(([d, v]) => '<div class="vb ' + (d === k ? 'today' : '') + '" style="--c:var(--peach);--cd:var(--peach-d)"><i style="height:' + Math.round(v / wmx * 100) + '%"' + (v && pDays === 7 ? ' data-v="' + D.hm(v) + '"' : '') + '></i>' + (pDays === 7 ? F.date(d, { weekday: 'narrow' }) : F.num(D.parse(d).getDate())) + '</div>').join('') + '</div></section>' +
        '<section class="card c6"><div class="card-h"><h3>' + t('moodTrend') + '</h3><span class="muted small">' + esc(t('moods')[0]) + ' → ' + esc(t('moods')[4]) + '</span></div><svg class="spark" id="moodSpark" role="img" aria-label="' + t('moodTrend') + '"></svg></section>' +
        '<section class="card c7"><div class="card-h"><h3>' + t('calendar') + '</h3><span class="muted small">' + t('bloomScore') + '</span></div><div class="heat">' + heat + '</div><div class="legend">' + t('less') + ' <i style="background:var(--bg2)"></i><i style="background:color-mix(in srgb,var(--sage) 40%,var(--bg2))"></i><i style="background:var(--sage)"></i><i style="background:color-mix(in srgb,var(--sage-d) 70%,var(--sage))"></i><i style="background:var(--sage-d)"></i> ' + t('moreC') + '</div></section>' +
        '<section class="card c5"><div class="card-h"><h3>' + t('habitRate') + '</h3></div>' + (hb.length ? '<div class="hbars">' + hb.map(([h, r]) => '<div class="hb" style="--c:var(--' + h.color + ')"><span>' + esc(h.name) + '</span><div class="tr"><i style="width:' + Math.round(r * 100) + '%"></i></div><span class="muted small" style="text-align:end">' + Math.round(r * 100) + '%</span></div>').join('') + '</div>' : empty(t('noHabits'), 'sprout')) + '</section></div>';
    },
    mount(root) {
      const ws = root.querySelector('#wChart'), ms = root.querySelector('#moodSpark'), s = S(), days = D.last(pDays);
      const drawMood = () => {
        const w = ms.clientWidth || 300, h = 120, pad = 12;
        const pts = days.map((d, i) => [i, s.journal[d]?.mood]).filter(p => p[1] != null);
        ms.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
        if (!pts.length) { ms.innerHTML = '<text x="' + w / 2 + '" y="60" text-anchor="middle" fill="currentColor" opacity=".5" font-size="14">' + esc(t('none')) + '</text>'; return; }
        const X = i => pad + i * (w - 2 * pad) / Math.max(1, days.length - 1), Y = m => h - pad - m * (h - 2 * pad) / 4;
        const line = pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' ');
        const area = line + ' L' + X(pts[pts.length - 1][0]).toFixed(1) + ' ' + (h - pad) + ' L' + X(pts[0][0]).toFixed(1) + ' ' + (h - pad) + ' Z';
        ms.innerHTML = '<path class="a" d="' + area + '"/><path class="l" d="' + line + '"/>' + (pDays === 7 ? pts.map(p => '<circle r="4" cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '"/>').join('') : '');
      };
      const draw = () => { if (ws) drawWeight(ws); if (ms) drawMood(); };
      draw();
      if (window.__pRO) window.__pRO.disconnect(); window.__pRO = new ResizeObserver(draw); [ws, ms].forEach(x => x && window.__pRO.observe(x));
    }
  };

  /* wind-down: one gentle notification per night while Bloom is open */
  let windShown = '';
  Pages.__wind = { tick() { if (!windDownNow()) return; const k = D.today(); if (windShown === k) return; windShown = k; try { if (window.Notification && Notification.permission === 'granted') new Notification('Bloom', { body: t('windNow'), icon: 'icons/icon-192.png' }); } catch (e) { } } };
})();
