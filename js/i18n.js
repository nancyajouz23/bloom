/* Bloom — English & Arabic */
(function () {
  const en = {
    tagline: 'A little space to grow',
    today: 'Today', grow: 'Grow', life: 'Life', more: 'More',
    dashboard: 'Today', planner: 'Planner', focus: 'Focus room', habits: 'Habits', goals: 'Goals',
    journal: 'Journal', progress: 'Progress', wellbeing: 'Wellbeing', time: 'Time', wardrobe: 'Wardrobe',
    notes: 'Notes', dates: 'Important dates', settings: 'Settings', prayers: 'Prayers',
    goodMorning: 'Good morning', goodAfternoon: 'Good afternoon', goodEvening: 'Good evening',
    oneDay: 'Not a perfect day — just a little progress.',
    priorities: 'Priorities', schedule: 'Schedule', todayHabits: "Today's habits", upcoming: 'Coming up',
    dailyBloom: 'Daily bloom', addTask: 'Add task', addEvent: 'Add event', add: 'Add', save: 'Save', cancel: 'Cancel',
    delete: 'Delete', edit: 'Edit', close: 'Close', done: 'Done', none: 'Nothing here yet',
    noTasks: 'No tasks for today. Add one small thing.', noEvents: 'A free day.', noHabits: 'Create your first habit.',
    title: 'Title', date: 'Date', time_: 'Time', end: 'End', note: 'Note', priority: 'Priority',
    high: 'High', med: 'Medium', low: 'Low', goal: 'Goal', noGoal: 'No goal',
    nextPrayer: 'Next prayer', fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha',
    in_: 'in', water: 'Water', sleep: 'Sleep', exercise: 'Exercise', steps: 'Steps', glasses: 'glasses', hours: 'hours', minutes: 'min',
    mood: 'Mood', energy: 'Energy', howFeel: 'How are you feeling?',
    moods: ['Heavy', 'Low', 'Okay', 'Good', 'Radiant'],
    day: 'Day', week: 'Week', month: 'Month', prev: 'Previous', next: 'Next', goToday: 'Today',
    task: 'Task', event: 'Event', importantDate: 'Important date', outfit: 'Outfit',
    habit: 'Habit', name: 'Name', category: 'Category', color: 'Color', repeatOn: 'Repeat on',
    catSelf: 'Self-care', catHealth: 'Health', catSpiritual: 'Spiritual', catStudy: 'Study', catHome: 'Home',
    streak: 'streak', daysShort: 'd', consistency: 'Consistency', thisWeek: 'This week',
    routines: 'Routines', routine: 'Routine', steps_: 'Steps (one per line)', partMorning: 'Morning', partEvening: 'Evening', partAny: 'Anytime',
    newHabit: 'New habit', newRoutine: 'New routine', newGoal: 'New goal',
    short: 'Short-term', long: 'Long-term', why: 'Why it matters', deadline: 'Deadline', milestones: 'Milestones',
    milestonesHint: 'Milestones (one per line)', area: 'Life area', addMilestone: 'Add milestone',
    areas: { self: 'Self', study: 'Study & career', health: 'Health', faith: 'Faith', money: 'Money', home: 'Home', relations: 'Relationships' },
    linkedTasks: 'linked tasks',
    reflection: 'Reflection', gratitude: 'Three things I\'m grateful for', prompt: 'Prompt', pastEntries: 'Past entries',
    prompts: ['What made you smile today?', 'What did you learn about yourself?', 'What would make tomorrow lovely?', 'What are you proud of this week?', 'What drained you, and what filled you up?', 'Who are you thankful for, and why?', 'What is one thing you want to let go of?'],
    writeHere: 'Write freely…', saved: 'Saved',
    exerciseMin: 'Exercise (min)', sleepHours: 'Sleep (hours)', last7: 'Last 7 days', avg: 'avg',
    focusSession: 'Focus', shortBreak: 'Short break', longBreak: 'Long break', start: 'Start', pause: 'Pause', resume: 'Resume', reset: 'Reset', skip: 'Skip',
    workingOn: 'Working on', sessionsToday: 'Sessions today', focusedToday: 'Focused today', sessionDone: 'Session complete — lovely work.', breakDone: 'Break is over. Ready?',
    timeLog: 'Time log', logTime: 'Log time', label: 'Label', minutes_: 'Minutes', startTimer: 'Start timer', stop: 'Stop', byCategory: 'By category',
    tc: { focus: 'Deep work', study: 'Study', work: 'Work', self: 'Self-care', faith: 'Faith', social: 'Social', rest: 'Rest', chores: 'Chores', screen: 'Screen time' },
    wardrobeItems: 'Pieces', outfits: 'Outfits', addPiece: 'Add piece', newOutfit: 'New outfit', photo: 'Photo', season: 'Season', occasion: 'Occasion', planFor: 'Plan for date',
    wc: { tops: 'Tops', bottoms: 'Bottoms', dresses: 'Dresses', abayas: 'Abayas', outerwear: 'Outerwear', scarves: 'Scarves', shoes: 'Shoes', bags: 'Bags', accessories: 'Accessories' },
    seasons: { all: 'All year', spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter' },
    occasions: { daily: 'Everyday', uni: 'University', work: 'Work', outing: 'Outing', event: 'Event', home: 'Home' },
    pickPieces: 'Choose pieces', all: 'All', outfitToday: 'Outfit of the day',
    newNote: 'New note', body: 'Body', collection: 'Collection', pin: 'Pin', search: 'Search…',
    cols: { ideas: 'Ideas', inspiration: 'Inspiration', lists: 'Lists', remember: 'To remember', personal: 'Personal' },
    newDate: 'New date', type: 'Type', yearly: 'Repeats every year', daysLeft: 'days left', isToday: 'Today!', tomorrow: 'Tomorrow',
    dt: { birthday: 'Birthday', deadline: 'Deadline', appointment: 'Appointment', event: 'Event', milestone: 'Milestone' },
    period: 'Period', bloomScore: 'Bloom score', tasksDone: 'Tasks done', habitRate: 'Habit consistency', focusHours: 'Focus hours',
    avgMood: 'Average mood', avgSleep: 'Average sleep', prayerRate: 'Prayers kept', avgWater: 'Average water', insights: 'Insights',
    calendar: 'Consistency calendar', focusByDay: 'Focus by day', moodTrend: 'Mood', less: 'Less', moreC: 'More',
    ins: {
      bestHabit: 'Your most consistent habit is “{0}” ({1}%).',
      sleepMood: 'On nights with {0}+ hours of sleep your mood averaged {1}, versus {2} otherwise.',
      bestDay: '{0} is your most focused day.',
      waterGoal: 'You reached your water goal on {0} of the last {1} days.',
      prayerFull: 'You kept all five prayers on {0} days this period.',
      start: 'Keep logging for a few days and Bloom will start noticing patterns for you.'
    },
    profile: 'Profile', yourName: 'Your name', language: 'Language', theme: 'Theme', light: 'Light', dark: 'Dark', auto: 'Automatic',
    location: 'Location', city: 'City', lat: 'Latitude', lng: 'Longitude', useLocation: 'Use my location', method: 'Calculation method', asrMethod: 'Asr',
    asrStd: "Standard (Shafi'i, Maliki, Hanbali)", asrHan: 'Hanafi', targets: 'Daily targets', waterGoal: 'Water (glasses)', sleepGoal: 'Sleep (hours)', stepsGoal: 'Steps', exerciseGoal: 'Exercise (min)',
    focusLen: 'Focus length (min)', backup: 'Backup', exportData: 'Export backup', importData: 'Import backup', resetAll: 'Erase everything',
    exported: 'Backup copied to the clipboard and downloaded', imported: 'Backup restored', confirmReset: 'Erase all Bloom data on this device? This cannot be undone.',
    confirmDelete: 'Delete this?', install: 'Install Bloom', installHint: 'On iPhone: tap Share, then “Add to Home Screen”.',
    hijri: 'Hijri', prayerLog: 'Prayer log', prayed: 'prayed', spiritual: 'Spiritual',
    welcomeTitle: 'Welcome to Bloom', welcomeBody: 'Your private space to plan, grow and care for yourself. Everything stays on this device.', begin: 'Begin', sampleData: 'Start with gentle examples',
    of: 'of', complete: 'complete', open: 'Open', viewAll: 'View all', wDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    stopwatchRunning: 'Timer running', unnamed: 'Untitled'
  };

  const ar = {
    tagline: 'مساحة صغيرة لتزهري',
    today: 'اليوم', grow: 'النمو', life: 'الحياة', more: 'المزيد',
    dashboard: 'اليوم', planner: 'المخطِّط', focus: 'غرفة التركيز', habits: 'العادات', goals: 'الأهداف',
    journal: 'اليوميات', progress: 'التقدّم', wellbeing: 'العافية', time: 'الوقت', wardrobe: 'خزانة الملابس',
    notes: 'الملاحظات', dates: 'تواريخ مهمّة', settings: 'الإعدادات', prayers: 'الصلوات',
    goodMorning: 'صباح الخير', goodAfternoon: 'مساء النور', goodEvening: 'مساء الخير',
    oneDay: 'ليس يومًا مثاليًا — بل خطوة صغيرة إلى الأمام.',
    priorities: 'الأولويات', schedule: 'الجدول', todayHabits: 'عادات اليوم', upcoming: 'قريبًا',
    dailyBloom: 'إزهار اليوم', addTask: 'إضافة مهمّة', addEvent: 'إضافة موعد', add: 'إضافة', save: 'حفظ', cancel: 'إلغاء',
    delete: 'حذف', edit: 'تعديل', close: 'إغلاق', done: 'تمّ', none: 'لا شيء هنا بعد',
    noTasks: 'لا مهام اليوم. أضيفي شيئًا صغيرًا.', noEvents: 'يوم حرّ.', noHabits: 'أنشئي أول عادة لكِ.',
    title: 'العنوان', date: 'التاريخ', time_: 'الوقت', end: 'النهاية', note: 'ملاحظة', priority: 'الأولوية',
    high: 'عالية', med: 'متوسطة', low: 'منخفضة', goal: 'الهدف', noGoal: 'بدون هدف',
    nextPrayer: 'الصلاة القادمة', fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء',
    in_: 'بعد', water: 'الماء', sleep: 'النوم', exercise: 'الرياضة', steps: 'الخطوات', glasses: 'أكواب', hours: 'ساعات', minutes: 'د',
    mood: 'المزاج', energy: 'الطاقة', howFeel: 'كيف تشعرين؟',
    moods: ['مثقلة', 'منخفضة', 'لا بأس', 'جيدة', 'مشرقة'],
    day: 'يوم', week: 'أسبوع', month: 'شهر', prev: 'السابق', next: 'التالي', goToday: 'اليوم',
    task: 'مهمّة', event: 'موعد', importantDate: 'تاريخ مهم', outfit: 'إطلالة',
    habit: 'عادة', name: 'الاسم', category: 'الفئة', color: 'اللون', repeatOn: 'التكرار في',
    catSelf: 'العناية بالذات', catHealth: 'الصحة', catSpiritual: 'روحاني', catStudy: 'الدراسة', catHome: 'المنزل',
    streak: 'متتالية', daysShort: 'ي', consistency: 'الالتزام', thisWeek: 'هذا الأسبوع',
    routines: 'الروتين', routine: 'روتين', steps_: 'الخطوات (خطوة في كل سطر)', partMorning: 'الصباح', partEvening: 'المساء', partAny: 'أي وقت',
    newHabit: 'عادة جديدة', newRoutine: 'روتين جديد', newGoal: 'هدف جديد',
    short: 'قصير المدى', long: 'طويل المدى', why: 'لماذا يهمّني', deadline: 'الموعد النهائي', milestones: 'المراحل',
    milestonesHint: 'المراحل (مرحلة في كل سطر)', area: 'مجال الحياة', addMilestone: 'إضافة مرحلة',
    areas: { self: 'الذات', study: 'الدراسة والعمل', health: 'الصحة', faith: 'الإيمان', money: 'المال', home: 'المنزل', relations: 'العلاقات' },
    linkedTasks: 'مهام مرتبطة',
    reflection: 'تأمّل', gratitude: 'ثلاثة أشياء أنا ممتنّة لها', prompt: 'سؤال اليوم', pastEntries: 'صفحات سابقة',
    prompts: ['ما الذي أسعدكِ اليوم؟', 'ماذا تعلّمتِ عن نفسكِ؟', 'ما الذي سيجعل الغد جميلًا؟', 'بماذا تفخرين هذا الأسبوع؟', 'ما الذي أتعبكِ وما الذي ملأكِ؟', 'لمن أنتِ ممتنّة ولماذا؟', 'ما الشيء الذي تريدين التخلّي عنه؟'],
    writeHere: 'اكتبي بحرية…', saved: 'تم الحفظ',
    exerciseMin: 'الرياضة (دقيقة)', sleepHours: 'النوم (ساعة)', last7: 'آخر ٧ أيام', avg: 'متوسط',
    focusSession: 'تركيز', shortBreak: 'استراحة قصيرة', longBreak: 'استراحة طويلة', start: 'ابدئي', pause: 'إيقاف مؤقت', resume: 'متابعة', reset: 'إعادة', skip: 'تخطٍّ',
    workingOn: 'أعمل على', sessionsToday: 'جلسات اليوم', focusedToday: 'تركيز اليوم', sessionDone: 'انتهت الجلسة — عمل رائع.', breakDone: 'انتهت الاستراحة. هل أنتِ مستعدة؟',
    timeLog: 'سجل الوقت', logTime: 'تسجيل وقت', label: 'الوصف', minutes_: 'الدقائق', startTimer: 'بدء المؤقّت', stop: 'إيقاف', byCategory: 'حسب الفئة',
    tc: { focus: 'عمل عميق', study: 'دراسة', work: 'عمل', self: 'عناية بالذات', faith: 'عبادة', social: 'اجتماعي', rest: 'راحة', chores: 'أعمال المنزل', screen: 'الشاشات' },
    wardrobeItems: 'القطع', outfits: 'الإطلالات', addPiece: 'إضافة قطعة', newOutfit: 'إطلالة جديدة', photo: 'صورة', season: 'الموسم', occasion: 'المناسبة', planFor: 'التخطيط ليوم',
    wc: { tops: 'بلوزات', bottoms: 'تنانير وبناطيل', dresses: 'فساتين', abayas: 'عبايات', outerwear: 'معاطف', scarves: 'أوشحة', shoes: 'أحذية', bags: 'حقائب', accessories: 'إكسسوارات' },
    seasons: { all: 'طوال السنة', spring: 'الربيع', summer: 'الصيف', autumn: 'الخريف', winter: 'الشتاء' },
    occasions: { daily: 'يومي', uni: 'الجامعة', work: 'العمل', outing: 'نزهة', event: 'مناسبة', home: 'المنزل' },
    pickPieces: 'اختاري القطع', all: 'الكل', outfitToday: 'إطلالة اليوم',
    newNote: 'ملاحظة جديدة', body: 'المحتوى', collection: 'المجموعة', pin: 'تثبيت', search: 'بحث…',
    cols: { ideas: 'أفكار', inspiration: 'إلهام', lists: 'قوائم', remember: 'للتذكّر', personal: 'شخصي' },
    newDate: 'تاريخ جديد', type: 'النوع', yearly: 'يتكرّر كل سنة', daysLeft: 'يومًا متبقّيًا', isToday: 'اليوم!', tomorrow: 'غدًا',
    dt: { birthday: 'عيد ميلاد', deadline: 'موعد نهائي', appointment: 'موعد', event: 'مناسبة', milestone: 'إنجاز' },
    period: 'الفترة', bloomScore: 'نقاط الإزهار', tasksDone: 'مهام منجزة', habitRate: 'الالتزام بالعادات', focusHours: 'ساعات التركيز',
    avgMood: 'متوسط المزاج', avgSleep: 'متوسط النوم', prayerRate: 'الصلوات المؤدّاة', avgWater: 'متوسط الماء', insights: 'ملاحظات',
    calendar: 'تقويم الالتزام', focusByDay: 'التركيز حسب اليوم', moodTrend: 'المزاج', less: 'أقل', moreC: 'أكثر',
    ins: {
      bestHabit: 'أكثر عاداتكِ التزامًا هي «{0}» ({1}٪).',
      sleepMood: 'في الليالي التي نمتِ فيها {0} ساعات أو أكثر كان متوسط مزاجكِ {1}، مقابل {2} في غيرها.',
      bestDay: 'يوم {0} هو أكثر أيامكِ تركيزًا.',
      waterGoal: 'حقّقتِ هدف الماء في {0} من آخر {1} أيام.',
      prayerFull: 'حافظتِ على الصلوات الخمس في {0} أيام خلال هذه الفترة.',
      start: 'واصلي التسجيل لبضعة أيام وستبدأ Bloom بملاحظة الأنماط لكِ.'
    },
    profile: 'الملف الشخصي', yourName: 'اسمكِ', language: 'اللغة', theme: 'المظهر', light: 'فاتح', dark: 'داكن', auto: 'تلقائي',
    location: 'الموقع', city: 'المدينة', lat: 'خط العرض', lng: 'خط الطول', useLocation: 'استخدام موقعي', method: 'طريقة الحساب', asrMethod: 'العصر',
    asrStd: 'الجمهور (شافعي، مالكي، حنبلي)', asrHan: 'حنفي', targets: 'الأهداف اليومية', waterGoal: 'الماء (أكواب)', sleepGoal: 'النوم (ساعات)', stepsGoal: 'الخطوات', exerciseGoal: 'الرياضة (دقيقة)',
    focusLen: 'مدة التركيز (دقيقة)', backup: 'النسخ الاحتياطي', exportData: 'تصدير نسخة', importData: 'استيراد نسخة', resetAll: 'مسح كل شيء',
    exported: 'تم نسخ النسخة الاحتياطية وتنزيلها', imported: 'تمت استعادة النسخة', confirmReset: 'مسح كل بيانات Bloom على هذا الجهاز؟ لا يمكن التراجع.',
    confirmDelete: 'حذف هذا العنصر؟', install: 'تثبيت Bloom', installHint: 'على الآيفون: اضغطي مشاركة ثم «إضافة إلى الشاشة الرئيسية».',
    hijri: 'هجري', prayerLog: 'سجل الصلاة', prayed: 'صُلّيت', spiritual: 'روحاني',
    welcomeTitle: 'أهلًا بكِ في Bloom', welcomeBody: 'مساحتكِ الخاصة للتخطيط والنمو والعناية بنفسكِ. كل شيء يبقى على هذا الجهاز.', begin: 'لنبدأ', sampleData: 'ابدئي بأمثلة لطيفة',
    of: 'من', complete: 'مكتمل', open: 'فتح', viewAll: 'عرض الكل', wDays: ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'],
    stopwatchRunning: 'المؤقّت يعمل', unnamed: 'بدون عنوان'
  };

  const dict = { en, ar };
  function t(key, ...args) {
    const lang = Store.data.settings.lang;
    let v = key.split('.').reduce((o, k) => (o == null ? o : o[k]), dict[lang]);
    if (v == null) v = key.split('.').reduce((o, k) => (o == null ? o : o[k]), en);
    if (v == null) return key;
    if (typeof v === 'string' && args.length) v = v.replace(/\{(\d)\}/g, (_, i) => args[i]);
    return v;
  }
  const locale = () => (Store.data.settings.lang === 'ar' ? 'ar' : 'en-GB');
  const fmt = {
    date(k, opt = { weekday: 'long', day: 'numeric', month: 'long' }) { return new Intl.DateTimeFormat(locale(), opt).format(Store.D.parse(k)); },
    hijri(k, opt = { day: 'numeric', month: 'long', year: 'numeric' }) {
      try { return new Intl.DateTimeFormat((Store.data.settings.lang === 'ar' ? 'ar-SA' : 'en') + '-u-ca-islamic-umalqura', opt).format(Store.D.parse(k)); }
      catch (e) { return ''; }
    },
    hijriDay(k) { try { return new Intl.DateTimeFormat((Store.data.settings.lang === 'ar' ? 'ar-SA' : 'en') + '-u-ca-islamic-umalqura', { day: 'numeric' }).format(Store.D.parse(k)); } catch (e) { return ''; } },
    num(n) { return new Intl.NumberFormat(locale()).format(n); },
    clock(d) { return new Intl.DateTimeFormat(locale(), { hour: 'numeric', minute: '2-digit' }).format(d); },
    hhmm(s) { if (!s) return ''; const [h, m] = s.split(':').map(Number); const d = new Date(); d.setHours(h, m, 0, 0); return fmt.clock(d); }
  };
  window.I18n = { t, fmt, dict };
  window.t = t;
})();
