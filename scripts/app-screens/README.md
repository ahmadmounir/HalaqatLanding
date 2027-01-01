# The app's screens on the landing page

The page shows real screens of the app (HalaqatUI), **in the visitor's language**: Arabic pictures in `public/lp/`,
English, Turkish, Russian and Uzbek ones with the same file names in `public/lp/en/`, `tr/`, `ru/` and `uz/`. `lib/screens.ts`
(`screen(name, language)`) gives each component the file and its size (`staff.tsx`, `apps.tsx`, `admin.tsx`, and the
JSON-LD screenshots in `lib/seo.ts`); a new picture or a new height goes there.

- the row «في يد كل معلم وإداري» (`staff.tsx`): `staff-*` (7), a teacher and an administrator on a phone;
- the apps row (`apps.tsx`): `student-home`, `student-mistakes`, `student-goals`, `student-certificate`, `parent-child`,
  `reciters`, `ayah-share`;
- the administrators' section (`admin.tsx`): `dashboard`, `dashboard-form` (desktop, 1220×760).

All are captured against a **fake API with made-up data**. Never point this at the real backend or use real people's
data. The made-up world is the tutorial films' one, and reads naturally in each language:

| | Arabic | English | Turkish | Russian | Uzbek |
|---|---|---|---|---|---|
| organization | مدرسة النور | Al-Noor School | Nur Kur'an Kursu | Школа ан-Нур | Nur Qur’on maktabi |
| teacher | أ. محمد سالم | Ustadh Muhammad Salim | Muhammed Salim Hoca | Устаз Мухаммад Салимов | Ustoz Muhammad Salimov |
| student / parent | يوسف أحمد / أحمد سعيد | Yusuf Ahmed / Ahmed Saeed | Yusuf Ahmed / Ahmed Said | Юсуф Саидов / Ахмед Саидов | Yusuf Saidov / Ahmad Saidov |
| halaqa | حلقة الفجر | Al-Fajr Halaqa | Fecr Halkası | Халака аль-Фаджр | Fajr halqasi |

Russian and Uzbek people carry family names, as a school there would (`surnames` in `names.mjs`; a woman's ends in
-а / -a). Uzbek is Latin script with ‘ (U+2018) and ’ (U+2019), never Cyrillic. Phones: +7 900 000 xxxx (RU flag) and
+998 90 000 xxxx (UZ flag).

The Quran text stays Arabic in every language, but the Turkish, Russian and Uzbek screens show it in the **Turkish mushaf**
(`pageNumbering: 'turkish'` in the fake APIs), like the hero does for these visitors. The hero's two pages are not app
screens and serve every language: `mushaf-582-*` (Madinah) and `mushaf-tr-581-*` (Turkish). The second is `.mp-body` of
`/tr` at 1440 px wide and DPR 3, after a click on the page, with 1.5% more on each side (`.is-turkish .mp-still img`).

## The fake APIs (read-only, port 5397)

- Staff screens and the desktop ones: `node mock-api.mjs 5397 <ar|en|tr|ru|uz>`. The Arabic texts are written in
  `mock-api.mjs`; the other languages' are in `names.mjs`, keyed by the Arabic (a missing key prints
  `no en text for …` and stays Arabic). The role (Teacher / Admin) comes from the unsigned demo token the capture
  browser puts in localStorage. It reads the mushaf pages from `HalaqatUI/public/mushaf/pages` and the default wording
  of the automatic messages from `HalaqatBackend/Resources/SharedResource*.resx`. Dates follow the day of the capture
  (the halaqa meets on Sunday, Tuesday and Thursday).
- Student and parent screens: Arabic from `HafizTutorialVideo/learners/capture` (`mock-api.mjs`, the film's tool);
  English and Turkish from `learners/mock-api-en.mjs` / `learners/mock-api-tr.mjs` here (the films' English and
  Turkish mocks with the landing's names above); Russian and Uzbek from `learners/mock-api-ru.mjs` / `mock-api-uz.mjs`
  (made from the English one with the same numbers). This world lives on **2026-11-09 18:30 Istanbul** (next recitation
  "tomorrow", Tuesday 10 Nov), so these captures fix the browser's clock (`CLOCK`).

## The app on a test port

From a clean copy of the committed app (never the owner's checkout, never ports 3000 / 3001 / 5261):

```sh
git -C ../HalaqatUI archive HEAD | tar -x -C <copy>
cmd /c mklink /J <copy>\node_modules D:\Ahmad\Work\Hafiz\HalaqatUI\node_modules
```

and in the copy a `vite.capture.config.ts`, so Vite keeps its cache in the copy (the owner's `node_modules/.vite` is
shared through the junction) and serves the phone field's flag pictures through the junction:

```ts
import base from './vite.config'
import { mergeConfig } from 'vite'
export default mergeConfig(base, { cacheDir: './.vite-capture', resolve: { preserveSymlinks: true } })
```

then `VITE_API_URL=http://localhost:5397/v1 VITE_COMMON_API_URL=http://localhost:5397/v1 node node_modules/vite/bin/vite.js --config vite.capture.config.ts --port 3059 --strictPort`.
The mushaf fonts load from files.alhafiz.app, so the machine needs internet. Afterwards remove the junction with
`cmd /c rmdir <copy>\node_modules` (never by deleting its contents).

## Captures

In a folder with `npm i puppeteer-core@24`, copy `shoot.mjs` there (Chrome at
`C:/Program Files/Google/Chrome/Application/chrome.exe`). `LANG_SCREENS` sets the app's language (default `ar`).

| pictures | API | command |
|---|---|---|
| staff, Arabic | `mock-api.mjs 5397 ar` | `node shoot.mjs <here>/jobs.json out-ar` |
| staff, English / Turkish | `mock-api.mjs 5397 en` / `tr` | `LANG_SCREENS=en node shoot.mjs <here>/jobs.en.json out-en` (`tr`: `jobs.tr.json`) |
| desktop, any language | `mock-api.mjs 5397 <lang>` | `LANG_SCREENS=<lang> node shoot.mjs <here>/jobs-desktop.json out-<lang>` |
| students / parents, English | `learners/mock-api-en.mjs 5397` | `LANG_SCREENS=en CLOCK=2026-11-09T15:30:00Z TZONE=Europe/London node shoot.mjs <here>/learners/jobs.en.json out-en` |
| students / parents, Turkish | `learners/mock-api-tr.mjs 5397` | `LANG_SCREENS=tr CLOCK=2026-11-09T15:30:00Z node shoot.mjs <here>/learners/jobs.tr.json out-tr` |
| staff, Russian / Uzbek | `mock-api.mjs 5397 ru` / `uz` | `LANG_SCREENS=ru node shoot.mjs <here>/jobs.ru.json out-ru` (`uz`: `jobs.uz.json`) |
| students / parents, Russian | `learners/mock-api-ru.mjs 5397` | `LANG_SCREENS=ru CLOCK=2026-11-09T15:30:00Z TZONE=Europe/Moscow node shoot.mjs <here>/learners/jobs.ru.json out-ru` |
| students / parents, Uzbek | `learners/mock-api-uz.mjs 5397` | `LANG_SCREENS=uz CLOCK=2026-11-09T15:30:00Z TZONE=Asia/Tashkent node shoot.mjs <here>/learners/jobs.uz.json out-uz` |

**The statistics page changed on 2026-12-14** (one page, no tabs, no goals; the season summary is
`?tab=recap&season=` with a landscape progress certificate). The Russian and Uzbek pictures were shot after it: their
`student-goals` is the top of that page (390×844, not the whole page: the frame shows only the top) and their
`student-certificate` is the certificate sheet at the frame's own 390×722. The Arabic, English and Turkish ones still show
the old goals tab and report card, and the caption «أهدافه» / "Goals" is the old one in every language.

The jobs differ by language only where a step finds something by its text (the surah picker's placeholder and
"68. Al-Qalam", the statistics tabs, "Listen", "Share the ayah"…). Staff phone screens are 390×722 CSS px at DPR 2 (the
frame's own proportions, nothing is cropped on the page); the student / parent ones 390×844 (`student-home` and
`student-goals` are the whole page); the desktop ones 1220×760 at DPR 2. The registration link in `staff-join` is
written into the field by the job (`portal.alhafiz.app/join/al-noor`, Turkish `/join/nur`), since the app would show
the test address.

## Publish

`python publish.py <out folder> [--lang en|tr] [names...]` writes WebP (quality 80): phone screens 540 px wide
(staff 540×1000), desktop 1220×760; Arabic to `public/lp/`, others to `public/lp/<lang>/`. Without names it takes
every `staff-*.png`. If a full-page picture's height changes, update it in `lib/screens.ts`.

Look at every picture before keeping it (cut-off or untranslated text). Stop both servers afterwards (port 5397 and
3059; Vite can outlive its shell, kill it by PID).
