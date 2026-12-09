# Site plan — Omar Tarboush portfolio

Status: **proposals shown, waiting for Omar's choice** (2026-12-09). Steps 5–7 open after the pick.

Specialty: **7 Freelancer / portfolio**, profile **P10 portfolio hire**. Visitor: a recruiter or tech lead, from a CV / LinkedIn link, often on a phone, comparing many candidates. One action: **contact** (email / WhatsApp); fallback: **download CV**.
Visitor's five questions: (1) what does he do, at what level? (2) show me relevant work fast; (3) what was *his* part? (4) available, where, which time zone? (5) how do I reach him?

---

## Review of the current site (Step 7 rubric, 2026-12-09)

Recorded in the in-app browser: desktop width, 800 px, 375 px phone; English and Arabic; dev build (`next dev --webpack`). Measured: page height 17,652 px desktop / 20,029 px phone; project section 10,893 px (62 % of the page); no horizontal overflow; 0 console errors; 0 JSON-LD blocks.

| # | Criterion | Score | Evidence | Fix |
|---|---|---|---|---|
| 1 | Ten-second clarity | **1** | H1 is a slogan ("Secure Flutter apps, shipped…"); the name appears only as "OT" in the phone header; no availability | H1 = name + role; one line on who it is for; availability line |
| 2 | Specialty fit | 2 | Work first, contact and CV present | Add availability / location / time zone (card 7 must-have) |
| 3 | Distinctiveness from real assets | 2 | Real store screens and live sites | Layout itself is a generic template |
| 4 | Hierarchy and pacing | **1** | 12 project cards of identical shape and size, every section = big heading + card stack + same fade-up | One peak (featured work), then a dense index for the rest |
| 5 | Proof at the point of doubt | 2 (blocked by client facts: no quotes, no measured results) | Store / site links sit beside each project | `[NEED]` one named reference or a number per featured app |
| 6 | Engagement terms (pricing replaced by "how to hire me") | **1** | Nothing about notice period, relocation, remote, time zone | `[NEED: availability, relocation, remote — Omar]` |
| 7 | Header and footer | 2 | Glass header, phone menu, CV button, progress bar; footer is one thin line | Footer with email, WhatsApp, LinkedIn, CV |
| 8 | Motion | **1** | Every section uses the same fade-up; hero is server-rendered at `opacity:0` (blank until JS runs — observed blank first screen at 375 px) | Text visible on first paint; one signature scene |
| 9 | Phone composition | **1** | Blank first screen before hydration; 20,029 px to scroll; name missing | Phone-first first screen; compact list for secondary work |
| 10 | Every language | **1** | Arabic has no URL of its own (no `/ar`, no hreflang); Email / WhatsApp buttons stay English in Arabic; Arabic headline breaks as "وAndroid."; Tahoma for Arabic | `/en` + `/ar` routes, all labels written in Arabic, Arabic web font |

Five criteria below 2 → **the gate fails**. Three of them (1, 8 hero, 10 labels) are cheap fixes that should go in whatever is chosen.

### Quick fixes (independent of the redesign) — 1–3 applied 2026-12-09
1. Hero text visible on first paint (no `opacity:0` in server HTML).
2. Name + "Senior Flutter Developer" as the first words on the page, phone included.
3. Arabic: Email / WhatsApp labels in Arabic; fix headline bidi.
4. Collapse "More applications" (9 giant cards) into a compact list with thumbnails.
5. Portfolio link in the CV → a URL that answers (c-hive did not respond on 2026-12-09).

---

## Asset audit

| Asset | Have | Class |
|---|---|---|
| Product screens | 10 mobile apps (3 store-quality screens each), MedMeets text-only | **U, A2** |
| Live sites | Farahna, Zakio, Ghassan Ahmad (1440×900 captures) | U |
| Icons | all 13 | — |
| Portrait | none → `[NEED: portrait, optional]` | — |
| Video / screen recordings | none → `[NEED: 5–8 s screen clips per featured app, optional]` | — |
| Quotes / references | none → `[NEED: one named reference, optional]` | — |
| Numbers | 4+ years, 12+ apps, 3 markets, 1,200+ Jeebtak tests (Aug 2026), store listings | partial |
| Availability / relocation / time zone | unknown → `[NEED]` | — |

---

## Candidates (5 derived, 3 shown)

| | One sentence | Lead | Shown? |
|---|---|---|---|
| A | Opens with name + role + availability, argues by an index of every app, shows a screen when you point at a name, ends with contact | browse | **shown** |
| B | Opens with one featured product, argues by telling how it was engineered, shows architecture and screens chapter by chapter, ends with contact | story | **shown** |
| C | Opens with a phone holding a real app, argues by changing the app inside it as you scroll, shows real screens, ends with contact | show | **shown** |
| D | Opens with numbers (years, apps, markets, tests) | trust | dropped: the numbers are thin without measured results; fails G5 risk of padding |
| E | Opens with a contact form | act | dropped: recruiters want to see work before writing; P10 profile |

Axes: A `browse · one-long · text · type-led · K1 · D2` — B `story · hub · split · drawn+capture · K2 · D3` — C `show · chapters · screen · capture-led · K2 · D2`. Each pair differs on ≥ 4 axes. Swap test passed.

### Proposal A — "Scan everything"
- **Idea:** recruiters skim; give them one screen of facts and a list they can scan in 20 seconds.
- **First screen:** Omar Tarboush · Senior Flutter Developer · Damascus, open to UAE / KSA / remote `[NEED]` · ( Email ) ( WhatsApp ) ( CV )
- **Order:** first screen → index of 13 projects (name · what it is · platform · year · store/site) → experience rows → skills (one line per group) → contact.
- **Signature scene (I09, names that show their picture):** start — plain list of names; middle — pointing at "Returnly Hotel" floats its real screen beside the pointer; end — tapping opens a drawer with 3 screens + what I delivered + links. Phone: rows carry a small thumbnail; tap → bottom sheet. Reduced: thumbnails inline.
- **Needs:** nothing new. **Tier 1.** Page ≈ 4,000 px.
- **Wrong when:** the visitor wants depth on *how* you engineer.

### Proposal B — "How I build"
- **Idea:** senior roles are won by showing decisions, not screens. Three case pages carry the weight.
- **First screen:** name + role + one sentence; beside it the three featured products as tabs.
- **Order:** home (featured three, rest as list, experience, contact) + case pages for Jeebtak, Returnly Hotel, Farahna.
- **Signature scene (S09, long case told by the scroll):** start — the problem ("a shop owner with no internet must not lose a sale"); middle — an architecture drawing builds step by step (Drift mirror → outbox → sync → NestJS) while a chapter rail shows where you are; end — result block: 1,200+ tests, live on jeebtak.com. Phone: rail becomes a top progress bar. Reduced: an article.
- **Needs:** Omar writes 3 short cases (problem, my role, decisions, result); diagrams drawn as SVG. **Tier 2.**
- **Wrong when:** there's no time to write the cases before applying.

### Proposal C — "Phone in hand"
- **Idea:** a Flutter developer's work lives in a phone; keep one phone on screen and let the apps change inside it.
- **First screen:** name + role + availability on one side; a phone showing Jeebtak's real screen on the other.
- **Order:** first screen → pinned phone chapters (Jeebtak → Returnly → H1 SMS → Aklat24 → Mapy) each with one line of what I delivered + store links → web products row (3 live sites) → experience → contact.
- **Signature scene (S01, picture stays, text steps):** start — phone shows Jeebtak dashboard, text names "offline-first accounting"; middle — scrolling swaps the screen to Returnly's report form, text changes to "OTP login, photo reports"; end — the phone slides away and the web products row arrives. Phone: phone sticky at the top (45 % height), text scrolls under. Reduced: ordinary stacked sections. RTL: text column on the right.
- **Needs:** nothing new (real screens exist); optional 5–8 s screen clips make it stronger. **Tier 2.**
- **Wrong when:** most visitors are on old phones with slow data.

### Gates
All three pass G1–G7. A and C buildable today; B needs Omar's writing (one acquisition, ~1 evening per case).

### Ratings (no totals)
| | Action fit | Arrival fit | Proof today | Effort | Stands apart | Stays true |
|---|---|---|---|---|---|---|
| A | strong — contact in first screen | strong — fastest on phone | fair — screens are one tap away | strong | fair | strong |
| B | fair — contact after the story | fair — depth suits desktop | strong *if written* | weak | strong | fair |
| C | strong | fair–strong | strong — real screens lead | fair | strong | strong |

### Recommendation
Goal: get hired as senior at a new company → decisive criteria **Proof today** and **Stands apart** → **C**. A as its "all projects" index (mix allowed).

### Registry
Empty for card 7 → no repeat.

---

## Fields 1–12 (Step 5) — open after the choice.

---

## Reference: munzer.dev (studied 2026-12-09, Omar's friend's site)

What makes it read as senior, measured in the browser:
- **Short:** 7,285 px total (ours 17,652). Seven sections: hero · selected projects · systems · client work · experience · lab · contact.
- **Hero with a personal mechanic:** name drawn as a draggable pixel grid on a canvas, design-tool selection box around the H1, live Damascus clock, ⌘K search.
- **"Systems I've built" — the strongest part:** tabs per project; Role / Team / Outcome; an architecture diagram (Clients → API → Domains → Data) where clicking any box dims the rest, draws its connections and explains what he built there. This proves engineering level, not just screens.
- **Side rail:** section scroll-spy + Email / CV / GitHub / LinkedIn always visible on desktop.
- **Lab:** personal projects as a short list row (name · one line · stack · link).
- Geist + Geist Mono, dark, one indigo accent.

**Do not copy:** he also lists *WeGotNerds HR* — recruiters may see both sites side by side, so the hero mechanic, palette and type must be ours. Take the *principles* (short page, system diagrams, personal projects as a list, always-visible contact), not the look.

### Direction now proposed: C + B-lite + A ("phone in hand, systems you can open")
1. **Hero — a phone you can use:** name + role + availability; beside it a real phone frame showing Jeebtak; swipe / click the phone to change app; hover lifts and tilts it toward the pointer. (Flutter-native signature; not a pixel name.)
2. **Pinned phone chapters (S01):** scroll changes the app inside the phone (Returnly → MedMeets → H1 SMS → Aklat24 → Mapy), one line of what I delivered each, store links.
3. **Systems you can open (B-lite):** Jeebtak offline sync (Drift mirror → outbox → sync engine → NestJS → Postgres) and Returnly Hotel (app → API → roles); click a box → its links light up + what I built. Role / Team / Outcome per system.
4. **Personal projects list:** Jeebtak · Farahna · Zakio as rows; hover shows the screen beside the pointer (I09); phone: thumbnail rows.
5. **Experience rows + always-visible contact** (desktop rail, phone bottom bar).
Hover on every control: magnetic buttons, card lift, link underline draw, diagram box focus. Reduced-motion: all static, nothing hidden.
Motion ceiling: **K2** (one pinned scene + one interactive diagram), not K3.
[NEED] Team size + your role per system (Returnly, Jeebtak); availability / relocation line.

### Raised to "stronger than the reference" (Omar, 2026-12-09: «بدي شي أقوى من هيك») — motion ceiling K3
Where munzer.dev *shows* a diagram you click, ours lets the visitor *run* the engineering.
1. **3D phone hero (K3, three.js / R3F):** a real phone model with the app screens as live textures; it turns toward the pointer, and the scroll carries it through the page. On the phone itself: swipe between Jeebtak / Returnly / H1 SMS screens. Low-tier + phone: a flat CSS phone with the same swipe. Reduced motion: still image.
2. **Scroll film of the apps (S01 in 3D):** the phone stays and turns while each app's screens slide in; one line per app of what I delivered; store links at each stop.
3. **Offline-sync simulator (signature, unique to Omar):** a mini Jeebtak on screen + an "internet" switch. Turn it off, record a sale → it waits in the outbox queue; turn it on → watch the packet travel Drift → sync engine → NestJS → Postgres and the counter confirm. Proves offline-first engineering in 10 seconds, in the visitor's hands.
4. **Returnly roles demo:** toggle Employee / Manager and the same phone screen re-renders for that role (RBAC shown, not described).
5. **Personal projects as live windows:** Farahna / Zakio / Jeebtak rows; hover opens a floating window of the live site screenshot following the pointer; phone: swipe rail.
6. **Cursor with a job (X01) on desktop:** over app screens the cursor becomes a finger-tap circle with ripple; magnetic buttons; every card lifts with a light that follows the pointer.
7. **Arabic ⇄ English switch as a moment:** the layout mirrors with a wipe from the reading side; numbers stay isolated.
Budget: one 3D scene (lazy-loaded after the first paint, text never waits for it); hero text is the LCP. Separate phone composition, not a shrunk desktop.
[NEED] availability line; your role + team size on Returnly and MedMeets; OK to show Jeebtak's sync flow publicly.
