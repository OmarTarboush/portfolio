# Design Brief — Omar Tarboush portfolio + CV

## Now
- **Last change (2026-12-09):** new site built: 3D phone hero (three.js, lazy after idle; flat CSS phone fallback), pinned app story, offline-sync simulator (Jeebtak), Returnly roles demo (permissions + published store screens only), work + personal lists with pointer preview, experience, contact, phone bottom bar, AR⇄EN wipe. Light "bench" palette + Readex Pro. Page 10,157 px (was 17,652).
- **State:** built and checked locally (1280 EN light/dark, 390 AR); `next build` with GitHub Pages env passes. Not committed, not deployed.
- **Waiting on:** Omar reviews the new site; approve Direction + Values to lock them.
- **Next step:** Omar's feedback → fixes → commit + push.
## Project
- **What:** personal portfolio + downloadable CV for Omar Tarboush, Senior Flutter Developer.
- **Specialty:** card 7 Freelancer / portfolio · profile P10 *portfolio hire*.
- **Audience:** recruiters, hiring managers and tech leads at companies (UAE, KSA, Syria, remote), arriving from a link in the CV, LinkedIn or a message, often on a phone, skimming many candidates.
- **One action:** contact Omar (email / WhatsApp); fallback: download the CV.
- **Languages:** English (primary for hiring) + Arabic (RTL). Today one URL, language switched in client state.
- **Stack:** Next.js 16 App Router, React 19, Tailwind 4, `motion`, static export → GitHub Pages (`/portfolio` base path). Data in `lib/portfolio.ts`; CV built by `scripts/build_cv.py` (python-docx → LibreOffice PDF).

## Locked input (read from code, not re-derived)          [🔒 current, until a redesign is approved]
- **Palette** (`app/globals.css`): dark bg `#0f1218`, surface `#171c24`, fg `#f5f7fb`, muted `#9aa4b2`, accent `#1d9bf0`, secondary `#22c7a9`, warm `#f0b35b`; light theme equivalents. Dark/light toggle.
- **Type:** system UI sans for Latin, Tahoma/Arial for Arabic; heavy (900) headings.
- **Shapes:** large radii (28–36 px cards, pill buttons), blurred glass header.
- **Content model:** `profile`, `roles`, `projects` (icon, screenshots, store/web links, `web` flag), `experience`, `skillGroups`. Featured = Jeebtak, Returnly Hotel, Farahna.
- **CV document:** Arial, blue accent `#0B75D1`, 2 pages, sections Summary · Education · Skills · Experience · Mobile Apps · Web Products.

## Direction                         [open — proposed 2026-12-09]      <!-- frontend-design -->
Thesis: the workbench of a mobile engineer. The page is a bench lit from above: calm cool-grey surface, and on it real devices running Omar's real apps. The visitor does not read about the engineering, they handle it: turn the phone, cut the internet, switch the role.
Signature element: **the phone** — one physical 3D device that is the hero, travels with the scroll, and runs the sync simulator. Everything else is quiet and typographic so the phone stays the only bold thing.
Colour carries state, not decoration: amber = waiting offline (queued), green = synced, blue = Flutter / links. These three are the only accents.
Deliberately avoided: munzer.dev's look (near-black + indigo, Geist / Geist Mono, pixel name, design-tool selection box, ⌘K); cream + serif; near-black + one neon; identical rounded card grid; uppercase eyebrows; middle-dot meta strings; monospace data labels; numbered markers except where the content is a real sequence (the sync steps); fade-up on every section.
Risk taken: a light page in a field of dark developer portfolios, and a 3D object as the first thing a recruiter sees.
Layout: start-aligned (left in EN, right in AR); text column on the reading-start side, device on the reading-end side; one pinned scene; projects and experience as rows, not cards.

```
desktop                                   phone
┌──────────────────────────────────────┐  ┌──────────────┐
│ name, role, one line        [PHONE]  │  │ name, role   │
│ (Email) (WhatsApp) (CV)     3D, turns│  │ one line     │
├──────────────────────────────────────┤  │ (Email)(CV)  │
│ app story: text steps   | PHONE pin  │  │ [phone 45%]  │
│  Returnly → MedMeets →  | screen swap│  │ text under   │
├──────────────────────────────────────┤  ├──────────────┤
│ sync simulator: [phone] wire → server│  │ simulator    │
│ Returnly roles: Employee | Manager   │  │ stacked      │
├──────────────────────────────────────┤  ├──────────────┤
│ personal projects rows  (hover shot) │  │ rows + thumbs│
│ experience rows · contact            │  │ bottom bar   │
└──────────────────────────────────────┘  └──────────────┘
```

## Values                            [open — proposed 2026-12-09]      <!-- chosen with the Direction; ui-ux-pro-max catalog skipped: the palette is defined by state meaning, not product type -->
Palette (light, default): bench `#E9EDF2` · surface `#F7F9FB` · ink `#0E1726` · muted `#5B6678` · Flutter blue `#0B63CE` · queued amber `#C98410` · synced green `#16865C`
Palette (dark): bench `#0F1622` · surface `#162131` · ink `#EEF2F7` · muted `#93A0B4` · blue `#5AA9FF` · amber `#F2B13C` · green `#3CCB8F`
Device: graphite body `#1B1F27`, glass highlight from the top-left light.
Face: **Readex Pro** (one family, Latin + Arabic designed together, variable 200–700). Display 600 with −2% tracking (Latin only, never on Arabic); body 400; Arabic line-height +20 %.
Scale (rem): 0.875 · 1 · 1.125 · 1.375 · 2 · 3 · 4.5 (display clamp 2.6–4.5)
Radius: device 44 px; controls 12 px; rows none (hairline dividers). Hierarchy by size, not by one radius everywhere.

## Assets (audit 2026-12-09)
- Real product screens (class U) for 10 mobile apps (3 each, store-quality for Jeebtak, Returnly, H1, Aklat24, Mapy, Wonder Beauties); 3 live websites captured at 1440×900 (Farahna, Zakio, Ghassan Ahmad); app icons for all.
- **None:** portrait photo, client quotes, measured results (downloads, ratings, users), video/screen recordings, case write-ups.
- MedMeets: unpublished → icon + text only, no screens (Omar's decision, 2026-12-09).

## Decisions
- 2026-12-09 · Positioning: Senior Flutter Developer (Omar, approved).
- ~~2026-12-09 · Own products framed as "Founder & Lead Developer, Tarboush Tech"~~ → superseded same day: **no founder role anywhere; Jeebtak, Farahna, Zakio = "Personal projects"** (Omar, approved) [🔒 locked]
- 2026-12-09 · MedMeets and Returnly Hotel are We Got Nerds work (Omar, stated) [🔒 locked]
- 2026-12-09 · Screenshot frames hug the image and sit vertically centred in project cards (Omar, approved).

## Change log
- 2026-12-09 · CV + site content rewrite, new projects · `lib/portfolio.ts`, `scripts/build_cv.py`, `app/page.tsx` · positioning · approved
- 2026-12-09 · MedMeets screenshot removed; frames fit image · `app/page.tsx`, `lib/portfolio.ts` · project media · approved
- 2026-12-09 · Frames centred vertically · `app/page.tsx:722` · project card layout · approved
- 2026-12-09 · Brief created; site-lead review + 3 proposals · `design-brief.md`, `site-plan.md` · none yet · proposed
- 2026-12-09 · Founder framing removed; personal projects section; WGN bullets for MedMeets + Returnly; Freelance restored · `lib/portfolio.ts`, `scripts/build_cv.py`, `app/page.tsx`, `app/layout.tsx` · positioning · approved
- 2026-12-09 · Hero visible on first paint, name in H1, Arabic contact labels · `app/page.tsx` hero, `app/globals.css` `.hero-rise` · implementation (review quick fixes 1–3) · proposed
- 2026-12-09 · Studied munzer.dev; proposed combined direction; raised to K3 (3D phone, offline-sync simulator, role demo) at Omar's request for something stronger · `site-plan.md` · direction · proposed
- 2026-12-09 · Direction + Values proposed (workbench thesis, 3D phone signature, state colours, Readex Pro) · `design-brief.md` · Direction, Values · proposed
- 2026-12-09 · Returnly manager dashboard must not be shown publicly (Omar); removed the file, roles demo shows permissions + published store screens only · `public/uploads/projects`, `lib/site-copy.ts` · Decisions · approved [🔒 locked]
- 2026-12-09 · Built new site (Hero 3D, AppStory, SyncSimulator, RolesDemo, WorkList, page rewrite, globals.css, layout font) · `app/`, `components/site/`, `lib/site-copy.ts` · implementation · proposed
- 2026-12-09 · Roles section made general (Omar): Returnly-only demo replaced by 'One app, several kinds of people' (6 apps) + 'Everything I've plugged in' (20 integrations incl. Zoom Video SDK, linked both ways to apps); sources: portfolio.ts + app pubspecs · `components/site/Capabilities.tsx`, `lib/capabilities.ts` · implementation · approved
- 2026-12-09 · Zakio removed from multi-role apps (Omar: not what Zakio is for); kept in integrations · `lib/capabilities.ts` · implementation · approved
- 2026-12-09 · Integrations: removed internal-only tiles (Sentry, Supabase RLS); tests tile renamed to test automation (Patrol + integration tests); Zakio added from its backend: Telegram/YouTube APIs, AI assistant with model fallback, push, real-time, Google sign-in + 2-step; Zakio impact mentions the assistant · `lib/capabilities.ts`, `lib/portfolio.ts` · implementation · approved
- 2026-12-09 · CV synced with site: Zoom Video SDK, test automation, Telegram/YouTube, AI assistant, Farahna QR; portfolio link → GitHub Pages (old c-hive link was down) · `scripts/build_cv.py`, `public/Omar_Tarboush_CV.*`, `lib/portfolio.ts` · implementation · approved
- 2026-12-09 · Phone menu: see-through dropdown replaced by a solid full-screen panel (large links, contact + CV at bottom, scroll locked, Escape closes, bottom bar hidden while open) · `app/page.tsx` · implementation · approved
- 2026-12-09 · Phone menu redesigned (Omar asked for better): opens as a circle from the menu button; each link is a row with a one-line summary + true preview (app icons, sync dot amber→green, integration icons, briefcase, mail); current section highlighted (scroll-spy); contact card at the bottom with Email, WhatsApp, CV, LinkedIn; header CV hidden while open. Palette and type unchanged · `components/site/MobileMenu.tsx`, `app/page.tsx` · Implementation (menu) · proposed
- 2026-12-09 · Desktop header nav matches the phone menu: links sit in one pill; current section (scroll-spy) gets a raised chip with a blue dot that slides between links; hovering a link drops a card under it with the same one-line summary and preview as the phone menu, gliding between links. Shared `Preview` + `menuMeta` from MobileMenu. Palette and type unchanged · `components/site/DesktopNav.tsx`, `MobileMenu.tsx`, `app/page.tsx` · Implementation (header) · proposed
- 2026-12-09 · Language switch curtain now holds with a centred label in the target language ("التحويل إلى العربية" / "Switching to English"); curtain 560→1150 ms with a hold, locale swaps at 520 ms; direction set by the target language, not the page's current dir. Reduced motion unchanged (instant swap, no curtain) · `app/page.tsx`, `app/globals.css` · Motion (language switch) · requested by Omar
- 2026-12-09 · Language switch redone (Omar: more professional): ink curtain replaced by a frosted layer (bench/80 + blur) with caption "Switching to" / "التحويل إلى", the current language name rolling up and out while the target name rolls in, and a blue progress line that fills in reading direction; 1150 ms total, locale swaps at 520 ms behind the blur; old wipe CSS removed. Reduced motion unchanged (instant) · `components/site/LangSwitch.tsx`, `app/page.tsx`, `app/globals.css` · Motion (language switch) · proposed
- 2026-12-09 · Default theme is now dark on first visit (Omar asked); a saved light choice still wins and is applied by an inline pre-paint script so there is no dark flash. Palette values unchanged · `app/layout.tsx`, `app/page.tsx` · Implementation (theme default) · approved by Omar
- 2026-12-09 · Integrations rebuilt from a code audit (Aklat24, Returnly, MedMeets, Jeebtak; Farahna/Zakio earlier). Added tiles: real-time chat (Aklat24 Firestore, MedMeets), PIN/biometric app lock split from encryption, shopping (Aklat24, Wonder Beauties), booking/scheduling (MedMeets, Wonder Beauties, H1 Assignment); Returnly added to Maps (location picker + Places); deep links reworded to sharing products/profiles in and out of the app; Firebase tile now Auth/Firestore/Cloud Messaging incl. MedMeets, Jeebtak. H1 SMS/Mail/Assignment, Mapy, Wonder Beauties have no code on this machine: rows from store listings + Omar · `lib/capabilities.ts`, `components/site/Capabilities.tsx` · Content (integrations) · requested by Omar
- 2026-12-09 · APIs tile: added Wonder Beauties (Omar) and MedMeets, Jeebtak (Dio REST clients in code) · `lib/capabilities.ts` · Content (integrations) · requested by Omar
- 2026-12-09 · Email tile renamed "Email: one-time codes and IMAP mailboxes" and, with the OTP sign-in tile, now lists every app (Omar: all apps send OTP); Farahna left out as a website · `lib/capabilities.ts` · Content (integrations) · requested by Omar
- 2026-12-09 · Sign-in tile split: "OTP sign-in" (all apps) and "Google sign-in and two-step verification" (Jeebtak, Zakio only; Omar: Google sign-in is only in personal projects; Farahna's Google button is behind a server flag, left out) · `lib/capabilities.ts` · Content (integrations) · requested by Omar
- 2026-12-09 · New tile "PDF reports and export": Jeebtak, Returnly (report /pdf download), Zakio (report export), Farahna (guest list, seating plan); old tile narrowed to "Receipt scanning and Excel export" (Jeebtak). All checked in code · `lib/capabilities.ts`, `components/site/Capabilities.tsx` · Content (integrations) · requested by Omar
- 2026-12-09 · New tile "Arabic and English, right-to-left and left-to-right" listing all 11 apps (Omar: both languages in all apps) · `lib/capabilities.ts`, `components/site/Capabilities.tsx` · Content (integrations) · requested by Omar
- 2026-12-09 · "Encrypted data on the device" now lists all 9 mobile apps (Omar: every mobile app he built encrypts device data); Zakio, Farahna left off as websites · `lib/capabilities.ts` · Content (integrations) · requested by Omar
- 2026-12-09 · 10 new tiles from Omar's answers: coupons (Aklat24, MedMeets found in code; Wonder Beauties per Omar), camera/photo upload (all mobile except H1), ratings and social (Aklat24), dark mode (all except Wonder Beauties, Aklat24; Zakio has a theme switch; Farahna left off), scheduled reminders (Jeebtak), forced update (Aklat24, Jeebtak, MedMeets, Returnly), charts (Jeebtak, Returnly), home widgets (MedMeets, Returnly), store publishing (MedMeets, Returnly, Jeebtak) · `lib/capabilities.ts`, `components/site/Capabilities.tsx` · Content (integrations) · requested by Omar
- 2026-12-09 · Hosting: existing c-hive site found at omartarboosh.c-hive.com (old portfolio, served direct from c-hive server 144.91.123.70, not GitHub Pages). Corrected address everywhere (was omar.tarboush...); removed public/CNAME; kept GitHub Pages build at /portfolio so it still works. Built a root-base-path static export (`out/`) → omartarboosh-chive-site.zip for manual upload to c-hive hosting; CV rebuilt with the new link (2 pages). Not pushed · `next.config.ts`, `.github/workflows/pages.yml`, `lib/portfolio.ts`, `scripts/build_cv.py`, `README.md`, CV files · Implementation (hosting) · requested by Omar
