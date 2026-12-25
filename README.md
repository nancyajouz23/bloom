# Bloom 🌷 — a little space to grow

**Live:** https://nancyajouz23.github.io/bloom/ — on iPhone open it in Safari, tap Share → Add to Home Screen.

A private, installable life-management web app: today dashboard, planner, prayer times & Hijri
calendar, focus room, habits & routines, goals, journal, progress insights, wellbeing,
time tracking, wardrobe & outfit planner, notes and important dates. English + Arabic (RTL),
light + dark, works offline. See [PLAN.md](PLAN.md) for the product plan and roadmap.

## Run it on your computer

No build step, no dependencies. From this folder:

```powershell
python -m http.server 5180
```

Then open http://localhost:5180. (Opening `index.html` directly also works, but install/offline
needs a server.)

## Put it on your iPhone

1. Host the folder anywhere with HTTPS — the easiest is **GitHub Pages**
   (push this folder to a repo → Settings → Pages → deploy from `main`) or drag the folder onto
   **Netlify Drop**.
2. Open the link in Safari → Share → **Add to Home Screen**. It opens full-screen like an app.

## Your data

Everything is stored **only in the browser on that device** (localStorage + IndexedDB for
wardrobe photos). Use **Settings → Export backup** regularly, and **Import backup** to move your
data to another device. Cloud sync is planned for v2.

## Files

```
index.html            app shell
css/styles.css        the whole design system (pastel palette, light/dark, RTL)
js/store.js           data, dates, photo storage
js/i18n.js            English & Arabic text, date/Hijri formatting
js/ui.js              icons, modal forms, toasts, rings
js/prayer.js          offline prayer-time calculation
js/pages-today.js     Today, Planner, Focus room
js/pages-grow.js      Habits & routines, Goals, Journal, Progress
js/pages-life.js      Wellbeing, Time, Wardrobe, Notes, Dates, Prayers, Settings
js/app.js             router, navigation, Bloom score, sample data
sw.js, manifest.webmanifest, icons/   installable PWA
```
