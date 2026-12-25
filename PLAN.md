# Bloom — A little space to grow 🌷

A private, all-in-one life space: tasks, schedule, habits, goals, journal, wellbeing,
time, focus, wardrobe, notes, important dates, prayer times and the Hijri calendar —
connected, so progress in one area shows up everywhere else.

## Product decisions

| Decision | Choice | Why |
|---|---|---|
| Platform | Installable **PWA** (web app + manifest + service worker) | One codebase for desktop, tablet and iPhone ("Add to Home Screen"), works offline |
| Stack | **Vanilla HTML / CSS / JS**, no build step | Zero tooling, opens anywhere, easy to edit and to host (GitHub Pages, Netlify) |
| Data | **On-device** (localStorage for records, IndexedDB for wardrobe photos) + JSON backup/restore | Private by default, no account, no server. Sync is a v2 item |
| Languages | English + Arabic, full **RTL** layout switch | Requested |
| Look | Warm ivory, dusty rose, soft sage, with pastel blush / lavender / butter / sky accents; Cormorant Garamond + DM Sans (Tajawal + Amiri for Arabic); thin line icons; rounded cards; gentle motion | Requested "soft, elegant, feminine, minimal" |
| Spiritual | Offline prayer-time calculation (MWL / ISNA / Egypt / Umm al-Qura / Karachi, Shafi'i or Hanafi Asr), Hijri dates via `Intl` Umm al-Qura calendar, daily 5-prayer log, spiritual habits | Requested; no network needed |

## Information architecture

- **Today** — Dashboard, Planner, Focus Room
- **Grow** — Habits & Routines, Goals, Journal, Progress (insights)
- **Life** — Wellbeing, Time, Wardrobe, Notes, Important Dates
- **Settings** — profile, language, theme, location & prayer method, daily targets, backup

Desktop/tablet: left sidebar. iPhone: bottom tab bar (Today · Planner · Habits · Journal · More).

## How areas connect

- Tasks can belong to a **goal**; finishing them moves the goal forward alongside its milestones.
- Focus sessions can be attached to a **task**, and automatically become **time entries**.
- Prayers, habits, tasks, water, sleep and journaling feed one daily **Bloom score**,
  drawn as a consistency calendar on Progress.
- Important dates and planned **outfits** appear on the planner calendar and on Today.
- Progress compares areas: sleep vs. mood, best focus day, most consistent habit.

## Data model (v1)

```
settings  { name, lang, theme, lat, lng, city, method, asr, targets… }
tasks     [{ id, title, date, time, priority, done, goalId, note }]
events    [{ id, title, date, time, end, note }]
habits    [{ id, name, cat, color, days[0-6], log{date:true} }]
routines  [{ id, name, part, steps[{id,text}], log{date:[stepId]} }]
goals     [{ id, title, why, term, area, deadline, milestones[{id,text,done}] }]
journal   { date: { mood, energy, text, grateful[3] } }
well      { date: { water, sleep, exercise, steps } }
prayers   { date: { fajr, dhuhr, asr, maghrib, isha } }
time      [{ id, date, minutes, cat, label, source, taskId }]
notes     [{ id, title, body, col, color, pinned, updated }]
dates     [{ id, title, date, type, yearly }]
wardrobe  { items[{ id, name, cat, color, season, img }], outfits[{ id, name, occasion, items[], date }] }
```

## Roadmap

**v1 (this version)** — everything above, local-only, EN/AR, light/dark, installable.

**v2**
- Optional cloud sync + login (Supabase/Firebase) so phone and laptop share data
- Push reminders for prayers, habits and deadlines
- Recurring tasks/events, drag-and-drop planner
- Custom wellbeing trackers (vitamins, cycle, skincare)
- Outfit suggestions by weather / occasion, "worn last" stats
- Quran reading tracker (juz / pages), adhkar counter
- Weekly review ritual (guided reflection every Friday)


---

## v1.1 — personal features

Deen page (prayer status on time / late / missed, Quran, sadaqa, Hijri-aware fasting reminders and record, Ramadan mode with khatma, PIN-encrypted private duas), Body & care (workouts, weight toward a goal, skincare, meals, sleep rhythm, wind-down), daily reflection questions, "I'm bored" ideas, tiny starts for habits, light day mode, Analytics and an automatic Sunday recap. The day turns over at 4am.
