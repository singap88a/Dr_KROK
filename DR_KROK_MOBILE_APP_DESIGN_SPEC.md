# Dr. KROK — Student Mobile App
## Design System & UI/UX Build Specification (v1.0)

> **Who this is for:** Claude (Claude Desktop or claude.ai in the browser) with the **Figma connector** enabled, and later the engineers who will code the app.
> Read the whole file before drawing anything. Everything you need is here: product rules, brand tokens, components, every screen, every state, and the order to work in.
>
> **Phase 1 = design the full UI/UX in Figma** (this file → screens drawn in the Figma file below). **Phase 2 = code** (React Native/Expo, §2 and §15). Section **0** explains exactly how Phase 1 runs.
>
> **Language:** English only in Phase 1. The app will ship in **English + Ukrainian** later, so leave room for longer text (see §11).

---

## 0. HOW THIS FILE IS EXECUTED — Phase 1: draw everything in Figma

### 0.1 The target Figma file
| | |
|---|---|
| URL | https://www.figma.com/design/vK6xr43ayCg8XLQUOCegzR/krok-1?node-id=0-1 |
| fileKey | `vK6xr43ayCg8XLQUOCegzR` |
| Start node | `0:1` (the first page) |

Claude works **directly inside this Figma file** through the Figma connector (Figma MCP server). It creates the pages, variables, text styles, components and every screen itself. Nothing is drawn by hand. Nothing is coded in Phase 1.

### 0.2 Setup (done once by the person running it)
1. Open **Claude Desktop** or **claude.ai** in the browser (both work the same way).
2. **Settings → Connectors → Figma → Connect** and sign in with the Figma account that has **edit access** to the file above. (The file must be in a team/drafts where that account can edit.)
3. Start a new chat, **attach this .md file + `public/logo.png`** (from the web project), and paste the prompt from §0.7. Even better: drag the logo into the Figma file yourself first (on the `00 · Cover` page) so Claude can reuse it.
4. Keep the Figma file open in another tab to watch the screens appear live.
5. If the chat gets long or stops, start a new chat, attach the file again and say: *"Continue from the checklist in §0.6 — check the Figma file to see what's already done."*

### 0.3 Rules for Claude while working in Figma
1. **Load the Figma skills first.** Before any `use_figma` call load the `figma-use` skill, and use `figma-generate-library` (tokens/components) and `figma-generate-design` (screens). Call `create_session` with fileKey `vK6xr43ayCg8XLQUOCegzR` before the first file tool and reuse the session id.
2. **Inspect before writing.** Call `get_metadata` on the file first. Never delete or overwrite existing content you did not create; if the file already has pages, add yours next to them.
3. **Tokens before screens.** Create the color variables (Light + Dark modes), number variables (spacing, radius) and text styles from §4 first. **Every fill, stroke, radius, gap and text in a screen must be bound to a variable/style — no raw hex values.**
4. **Components before screens.** Build the components of §6 as real Figma components with variants (state, size, theme). Screens use **instances** only.
5. **Auto Layout everywhere.** Every frame, card, list and button uses Auto Layout so it resizes with longer (Ukrainian) text. No absolutely positioned text.
6. **Work in small batches.** One page, or 3–4 screens, per step. After each batch take a `get_screenshot`, compare against this spec, fix problems, then continue. Do not try to draw everything in one call.
7. **Real-looking content.** Use realistic English medical-student content (course names like "KROK 1 — Pathophysiology", lesson titles, Ukrainian universities, dates, `₴` amounts). No Lorem ipsum. No AI-looking filler copy (§14).
8. **Images:** course covers and avatars use neutral placeholder rectangles (`accent` fill + icon) or images generated in a restrained clinical style. The logo: upload `public/logo.png` from the web repo if provided; otherwise draw a placeholder circle `#1E6BC0` with a white "K" and label it `logo/placeholder`.
9. **Icons:** Phosphor icons (§5.2). Import them as vectors or from a Phosphor community library. Do not mix icon sets.
10. **Report progress** after each batch: what was created, what's next (§0.6 checklist).

### 0.4 Figma file structure to create
| Page | Content |
|---|---|
| `00 · Cover` | Cover frame 1920×1080: logo, "Dr. KROK — Student App", version, date, status. |
| `01 · Foundations` | Color variables shown as swatches (light + dark), type scale, spacing, radius, elevation, icon set, Pulse motif. |
| `02 · Components` | All components from §6 with every variant, organized in sections (Buttons, Inputs, Cards, Badges, Progress, Navigation, Feedback, Domain). |
| `03 · Flow map` | The navigation map of §7.3 as connected thumbnails/arrows. |
| `10 · Auth` | Splash, Login (collapsed + email expanded + error), Forgot password, Device error sheet → OTP → success. |
| `11 · Home` | Home (loaded, loading skeleton, dark). |
| `12 · Dashboard` | Dashboard (full scroll, all 4 Next Up variants, empty student, loading), Notifications, Logout dialog, Study Tracker report + day sheet. |
| `13 · My Courses` | My Courses (list, filters, empty), Tests history sheet, Live schedule sheet. |
| `14 · Course — Video` | Course view/lesson player, Course content sheet, Homework tab, Flashcards, Recreational quiz, In-video quiz, Suspended / Expired / Completed states. |
| `15 · Course — Live` | Live course view: not active, upcoming countdown, LIVE NOW, ended, waiting for batch. |
| `16 · Tests & Results` | Test runner (MCQ, match, connect), question navigator, leave dialog, Previous result, Results passed/failed, Certificate. |
| `17 · Dashboard sections` | My Profile (+ change password sheet), Onboarding steps + success, Materials (root, folder, image preview), Orders (+ status sheet + messages sheet), Favorites, Ratings. |
| `18 · Articles` | Articles list (+ search empty), Article detail (top + scrolled). |
| `19 · Account & Info` | Account, Settings/Appearance, About, Contact (+ success), Privacy/Terms text screen. |
| `20 · System states` | Offline banner, Error state, Maintenance, Protected Content (screen recording), App-switcher blur, Push permission pre-prompt, Toasts. |
| `21 · Dark mode` | Dark versions of the key screens: Login, Home, Dashboard, My Courses, Lesson player, Test runner, Article detail (switch the variable mode — do not redraw). |

### 0.5 Frame & layout conventions
- **Main device frame: iPhone 15/16 — 393 × 852.** Status bar 54, home indicator 34 (use safe-area spacers).
- **Small-device check:** duplicate Dashboard, My Courses and Lesson player at **360 × 780** (Android) on their pages.
- Long scrolling screens: one tall frame (height = full content) **plus** a 393×852 frame showing the first viewport.
- Bottom sheets: drawn on top of the dimmed parent screen in the same frame.
- Frame naming: `Page/Screen – State – Theme`, e.g. `Dashboard – Next Up: Live now – Light`.
- Layout grid on every screen: 4 columns, 20 margin, 12 gutter; 4-pt baseline.
- Frames placed left→right in flow order, 120 px apart; each page starts with a title text "Page name — short description".
- Add **prototype connections** for the main flow: Splash → Login → Dashboard → My Courses → Course view → Test → Results, and the 4 tabs.

### 0.6 Progress checklist (Claude updates this in the Cover page as a text list)
- [ ] Session + metadata check
- [ ] Foundations: variables (Light/Dark), text styles, effects
- [ ] Components (all of §6)
- [ ] Auth
- [ ] Dashboard + Notifications + Study Tracker
- [ ] My Courses + sheets
- [ ] Course — Video (all states)
- [ ] Course — Live (all states)
- [ ] Tests & Results & Certificate
- [ ] Dashboard sections (Profile, Onboarding, Materials, Orders, Favorites, Ratings)
- [ ] Home
- [ ] Articles
- [ ] Account, About, Contact
- [ ] System states
- [ ] Dark mode pass
- [ ] Small-device pass + prototype links
- [ ] Final review against §14 (anti-patterns) and §15.2

### 0.7 Prompt to paste (with this file attached)
```
You are the lead product designer for the Dr. KROK student mobile app.
The attached file DR_KROK_MOBILE_APP_DESIGN_SPEC.md is the full spec. Read all of it first.

Your job: design the complete app UI directly in this Figma file using the Figma connector:
https://www.figma.com/design/vK6xr43ayCg8XLQUOCegzR/krok-1?node-id=0-1
(fileKey: vK6xr43ayCg8XLQUOCegzR)

Follow section 0 exactly: load the Figma skills, create a session, inspect the file,
then build Foundations (variables + text styles) → Components → screens page by page,
in the order of the checklist in §0.6. Work in small batches, screenshot and self-review
after each batch, and tell me what you finished and what's next.
English only. Professional, calm, clinical — not an AI-looking design (see §14).
Never add store, purchase, catalog or instructor screens (see §1.2).
Start now with step 1.
```

### 0.8 What the person running it should check after each batch
- Colors are the platform colors (cyan `#0891B2`, green `#059669`), nothing purple, no gradients except the Home hero.
- No "Buy", "Enroll", store, books, instructors or register screen anywhere.
- Text is real and specific, no filler.
- Components are reused (selecting a button shows it's an instance).
- If something looks off, reply in the chat with the frame name and what to change, e.g. *"Dashboard – Light: the Next Up card is too tall, make it 160 high."*

> Sections 2, 12 and 15 are for **Phase 2 (code)**. In Phase 1, Claude uses them only as context (data fields, states), not to write code.

---

## Table of contents

0. How this file is executed — Phase 1 in Figma
1. Product definition & hard rules
2. Recommended tech stack (Phase 2)
3. Design direction — "Clinical Calm"
4. Design tokens (color, type, spacing, radius, elevation, motion)
5. Iconography, imagery & the logo
6. Component library
7. Navigation architecture
8. Screen-by-screen specification
9. Global states (loading, empty, error, offline, maintenance)
10. Content protection (no screenshots / no screen recording)
11. Localization readiness (EN now, UA later)
12. Data contracts & mapping from the web platform
13. Accessibility
14. Anti-patterns — what makes a design look "AI-generated" (forbidden)
15. Build order & definition of done

---

## 1. Product definition & hard rules

### 1.1 What the app is
The Dr. KROK app is a **post-purchase student companion**. Students buy on the website; the app is where they **study**: watch video courses, attend live courses, take tests, read articles, track progress.

It mirrors the student dashboard of the web platform (`src/pages/Profile/*` in the web repo), redesigned **mobile-first** and **without the side menu**.

### 1.2 What the app must NEVER show (hard rules)
These are business rules, not suggestions. They exist so the student has no path to buy anything inside the app.

| Never show | Notes |
|---|---|
| Store, books, booklets, medical tools, medical clothes, flash offers | No store screens at all. |
| Cart, checkout, "Buy now", "Enroll now", "Subscribe", prices of courses not owned | Remove every purchase CTA from reused web flows (e.g. lesson-locked placeholder, homework "Buy Now"). |
| Course catalog / courses the student has not bought | Only courses the student is enrolled in. No "Browse courses" buttons in empty states. |
| Instructor pages, merchant/seller pages, instructor carousels | Instructor/author name may appear as **plain, non-tappable text**. |
| University application / university representatives | Remove "Apply to universities" and university-rep promo. |
| Banners / ad sliders / flash offer banners | Banners can carry ad links that lead to purchases. |
| "Test yourself" public test, Jobs, Testimonials, AI chat (Gemini), Telegram floating icon | Out of scope for v1. |
| Any text like "buy on our website" or a link to a purchase page | Also an App Store risk (Apple guideline 3.1.1). |
| Sign-up / register screen | Accounts are created on the web. Login only. |

> Future features ship as app updates. Keep the codebase modular so a removed section can be added back later.

### 1.3 What the app DOES
- Login (Google, Apple, + email/password as fallback) with **single-device binding**.
- **Dashboard** (the most important screen): profile, stats, progress, live schedule, study streak, plus the dashboard sections: My Profile, My Courses, Materials, Orders, Favorites, Ratings, Notifications, Logout.
- **My Courses** → full course cycle: course view, lessons, video player, live sessions, homework, quizzes, tests, results, certificate. **Identical business logic to the web.**
- Home (short), Articles (list + detail), About, Contact.
- Content protection: block screenshots and screen recording.

### 1.4 Sub-page rule
- Inside the Dashboard, **only My Courses opens sub-pages** (course → lessons → tests/results/certificate).
- Favorites, Orders, Ratings, Materials, Notifications **do not navigate to detail pages**. Anything that opens on the web as a modal (order status, order messages, material image preview) stays as a **bottom sheet / modal** in the app.
- Favorites: show favorite **courses and live courses only** (filter out books). Tapping a favorite does **nothing** except: if the student is enrolled in that course, it may open the course (same as My Courses). Never open a purchase/details page.

### 1.5 Launch behavior (configurable)
Default launch route after login = **Home**. The client may later want the app to open directly on the **Dashboard**. Implement this as a single config flag:

```ts
// app.config / constants
export const INITIAL_TAB: 'home' | 'dashboard' = 'home';
```

---

## 2. Recommended tech stack

The web team already works in React, so the recommendation is **React Native with Expo**. The design tokens in §4 are framework-agnostic; if the team picks Flutter, translate them 1:1.

| Concern | Choice |
|---|---|
| Framework | Expo (latest SDK) + React Native + **TypeScript** |
| Routing | `expo-router` (file-based, typed routes) |
| Styling | NativeWind (Tailwind for RN). Tokens below map to the web's Tailwind config, so class names stay familiar (`bg-primary`, `text-text-secondary`, …). |
| Animation | `react-native-reanimated` + `react-native-gesture-handler` |
| Lists | `@shopify/flash-list` |
| Images | `expo-image` (blurhash placeholders, caching) |
| Video | `expo-video` |
| Bottom sheets | `@gorhom/bottom-sheet` |
| Secure storage | `expo-secure-store` (token + device id) |
| Screen protection | `expo-screen-capture` (+ iOS secure-layer technique, see §10) |
| Haptics | `expo-haptics` |
| Charts (study tracker) | `react-native-svg` + hand-built bars (no heavy chart lib) |
| i18n | `i18next` + `react-i18next` (same as web; reuse key names) |
| Icons | `phosphor-react-native` (see §5) |
| Fonts | `expo-font` — Manrope + JetBrains Mono (see §4.2) |

Folder structure:

```
app/                      # expo-router routes
  (auth)/login.tsx
  (auth)/forgot-password.tsx
  (tabs)/_layout.tsx      # bottom tab bar
  (tabs)/home.tsx
  (tabs)/dashboard/index.tsx
  (tabs)/articles/index.tsx
  (tabs)/account/index.tsx
  dashboard/profile.tsx
  dashboard/courses/index.tsx
  dashboard/materials.tsx
  dashboard/orders.tsx
  dashboard/favorites.tsx
  dashboard/ratings.tsx
  dashboard/notifications.tsx
  dashboard/study-tracker.tsx
  course/[id]/index.tsx          # course view (lessons player)
  course/[id]/test/[scope]/[testId].tsx
  course/[id]/results/[scope]/[testId].tsx
  course/[id]/certificate.tsx
  live/[id]/index.tsx
  articles/[slug].tsx
  about.tsx
  contact.tsx
  maintenance.tsx
src/
  theme/ (tokens.ts, typography.ts, ThemeProvider.tsx)
  components/ (ui primitives + domain components)
  features/ (auth, dashboard, courses, live, articles, …)
  data/ (api client, services, mocks, types)
  i18n/ (en.json, uk.json placeholder)
  security/ (ScreenGuard, Watermark)
```

---

## 3. Design direction — "Clinical Calm"

Dr. KROK prepares medical students for the KROK licensing exams. The audience is serious, stressed and studies late at night on a phone. The design language is:

**"Clinical Calm"** — the precision of a medical instrument, the calm of a quiet library.

Five principles:

1. **Study first, chrome last.** The interface disappears when the student is learning. The video, the question, the text take the full stage.
2. **One obvious next step.** Every screen answers "what should I do now?" with one primary action. The Dashboard opens with a *Next Up* card (the live session about to start, or the lesson to resume).
3. **Data that reads like vitals.** Progress, points, rank and streak are shown like readings on a patient monitor: big tabular numbers, small labels, thin lines. Precise, not playful.
4. **Color means something.** Cyan = brand/action. Green = done/passed. Rose = live. Amber = expiring/attention. Red = error/expired. Never use color just to decorate.
5. **Quiet surfaces, sharp hierarchy.** Light canvas, white cards, 1px borders, very few shadows. Hierarchy comes from type size and weight, not from gradients.

### 3.1 Signature element: "The Pulse"
A thin, single-stroke **ECG pulse line** is the brand motif. It is used **sparingly — only in these places**:

- **Splash screen**: the logo appears, then a pulse line draws left-to-right beneath it (600 ms) and fades.
- **Pull-to-refresh** indicator: a short pulse line that "beats" while refreshing.
- **Streak card** (Dashboard): a tiny pulse beat next to the streak number when the student studied today.
- **Empty states**: a flat line (no beat) with the empty-state message — a quiet, slightly witty touch ("Nothing here yet").

Stroke: 2px, `primary`, round caps. Never fill it, never add glow. If in doubt, leave it out.

### 3.2 Research-backed ideas applied
- **Minimal layouts reduce cognitive load** on mobile — one column, generous spacing, progressive disclosure (details in bottom sheets, not on the page).
- **Gamified progress** (streaks, points, rank, completion %) keeps students coming back — the web already has the data; the app makes it the center of the Dashboard.
- **Resume-first design**: the most common task is "continue where I stopped", so it is always one tap away (Dashboard *Next Up*, and Home *Continue* chip).
- **Bottom sheets over page navigation** for secondary info (course content list, filters, order status) — the student never loses the video context.

---

## 4. Design tokens

### 4.1 Color

The **values come from the web platform** (`src/index.css`). Do not invent new brand colors.

#### Brand & core (light mode)

| Token | Hex | Web source | Use |
|---|---|---|---|
| `primary` | `#0891B2` | `--primary` | Brand, active tab, progress fills, icons, large text |
| `primaryStrong` | `#0E7490` | (cyan-700, derived) | **Filled button background and small text links in light mode** — see contrast note |
| `primarySoft` | `#ECFEFF` | (cyan-50, derived) | Selected chips, tinted icon tiles, info banners |
| `primaryTint` | `#E0F9FA` | web hero gradient | Home hero background, splash background |
| `secondary` | `#059669` | `--secondary` | Success, completed, passed, certificate |
| `canvas` | `#F8FAFC` | `--surface` | **App screen background** |
| `card` | `#FFFFFF` | `--background` | Cards, sheets, tab bar |
| `accent` | `#E2E8F0` | `--accent` | Pressed/hover fill, skeletons, dividers |
| `border` | `#E2E8F0` | `--border` | 1px card borders, inputs |
| `text` | `#1E293B` | `--text` | Primary text |
| `textSecondary` | `#475569` | `--text-secondary` | Body secondary, labels |
| `textMuted` | `#64748B` | `--text-muted` | Captions, meta, placeholders |

> **Mapping note:** On the web, page = white and cards = `#F8FAFC`. On mobile we **invert the mapping** (canvas = `#F8FAFC`, cards = white). Same values, native-feeling depth.

#### Dark mode (`.dark` in web)

| Token | Hex |
|---|---|
| `primary` | `#0891B2` (fills) / `#22D3EE` for small text & icons on dark (cyan-400, derived) |
| `primaryStrong` | `#0891B2` |
| `primarySoft` | `rgba(8,145,178,0.14)` |
| `secondary` | `#34D399` |
| `canvas` | `#0F172A` |
| `card` | `#1E293B` |
| `accent` | `#334155` |
| `border` | `#334155` |
| `text` | `#F1F5F9` |
| `textSecondary` | `#CBD5E1` |
| `textMuted` | `#94A3B8` |

#### Semantic (same in both modes unless noted — already used on the web)

| Token | Hex | Meaning |
|---|---|---|
| `live` | `#F43F5E` (rose-500) | Live course badge, LIVE NOW, Join live |
| `warning` | `#F59E0B` (amber-500) | Expiring ≤ 7 days, attention, points |
| `danger` | `#EF4444` (red-500) | Expired, failed, errors, destructive |
| `gold` | `#EAB308` (yellow-500) | Ratings stars, 1st place / top-3 rank |
| `telegram` | `#0EA5E9` (sky-500) | Telegram group button only |
| `materials` | `#A855F7` (purple-500) | Materials icon tile only (web uses it) |

Tinted backgrounds for semantic chips/tiles: the semantic color at **10% opacity** (light) / **16%** (dark), with the text in the full color (use the 700 shade in light mode for text, e.g. emerald-700 `#047857`, rose-700 `#BE123C`, amber-700 `#B45309`).

#### Contrast note (important)
White text on `#0891B2` is **3.7:1**, which fails WCAG AA for normal-size text. Therefore:
- **Filled primary buttons use `primaryStrong` (#0E7490, 5.4:1)** in light mode. Visually still the brand cyan, slightly deeper.
- `#0891B2` is used for fills without small text (progress bars, active tab icon, badges with bold ≥ 12pt uppercase are OK at 3:1 for UI graphics), and for text ≥ 20pt bold.
- Small cyan text/links in light mode use `primaryStrong`.

#### Gradients
Only **one** gradient exists in the whole app: the Home hero background `#E0F9FA → #FFFFFF → #E0F9FA` (horizontal, copied from the web hero). Dark: `#0F172A → #1E293B → #0F172A`. No gradient text. No gradient buttons. Progress bars are flat.

### 4.2 Typography

Fonts must support **Latin + Cyrillic** (Ukrainian is coming).

- **UI / text:** **Manrope** (Google Fonts; weights 400, 500, 600, 700, 800). Geometric-humanist, very legible at small sizes, with Cyrillic support, and less overused than Inter.
- **Numbers / readouts:** **JetBrains Mono** (500, 700) — only for "vitals" numbers: stats, %, timers, countdowns, scores, ranks. Always tabular.
- Enable `fontVariant: ['tabular-nums']` anywhere numbers change (timers, progress).

| Style | Size / Line | Weight | Tracking | Use |
|---|---|---|---|---|
| `display` | 32 / 38 | 800 | -0.5 | Home hero title, big result score |
| `h1` | 26 / 32 | 700 | -0.3 | Screen titles (large title) |
| `h2` | 20 / 26 | 700 | -0.2 | Section headers |
| `h3` | 17 / 24 | 600 | 0 | Card titles, list titles |
| `body` | 15 / 22 | 400 | 0 | Body text |
| `bodyStrong` | 15 / 22 | 600 | 0 | Emphasis, button labels (16/20 600 for large buttons) |
| `caption` | 13 / 18 | 500 | 0 | Meta info, helper text |
| `micro` | 11 / 14 | 700 | +0.6, UPPERCASE | Badges, overlines ("LIVE", "VIDEO", "STUDENT SPACE") |
| `metricXL` | 34 / 38 | Mono 700 | -0.5 | Dashboard vitals, result % |
| `metric` | 22 / 26 | Mono 700 | 0 | Stat tiles, countdown |
| `metricSm` | 13 / 16 | Mono 500 | 0 | % on progress bars, durations |

Rules: max **2 weights per card**. Max line length for article body ≈ 65 characters (use 20px padding). Support Dynamic Type / font scaling up to **1.3×** without clipping (test it).

### 4.3 Spacing (4-pt grid)

`space`: 2, 4, 8, 12, 16, 20, 24, 32, 40, 56.

- Screen horizontal padding: **20**.
- Gap between cards in a list: **12**. Between sections: **32**.
- Card inner padding: **16** (compact) / **20** (hero cards).
- Minimum touch target: **44 × 44**.

### 4.4 Radius

| Token | Value | Use |
|---|---|---|
| `r-sm` | 8 | Small chips, input inner elements, thumbnails in rows |
| `r-md` | 12 | Buttons, inputs, icon tiles |
| `r-lg` | 16 | Cards (web uses `rounded-2xl`) |
| `r-xl` | 24 | Bottom sheets (top corners), hero cards |
| `r-full` | 999 | Pills, avatars, badges |

### 4.5 Elevation

Prefer **borders** to shadows (matches the web: `border border-border/70 shadow-sm`).

| Level | Spec | Use |
|---|---|---|
| `e0` | 1px `border`, no shadow | Default cards |
| `e1` | 1px border + shadow `0 1 2 rgba(15,23,42,0.05)` | Pressable cards |
| `e2` | shadow `0 8 24 rgba(15,23,42,0.08)` | Bottom sheets, floating tab bar, toasts |
| `e3` | shadow `0 16 40 rgba(15,23,42,0.14)` + scrim `rgba(15,23,42,0.45)` | Modals |

Dark mode: no shadows; use borders and the `card` vs `canvas` contrast.

### 4.6 Motion

| Token | Duration | Easing | Use |
|---|---|---|---|
| `fast` | 150 ms | ease-out | Press states, toggles |
| `base` | 250 ms | `cubic-bezier(0.16, 1, 0.3, 1)` (web `slideUp`) | Screen elements entering, chips |
| `slow` | 400 ms | same | Progress bar fill, sheet open |
| `spring` | damping 18, stiffness 220 | — | Bottom sheets, tab indicator |

- Press feedback: scale **0.98** + opacity 0.9 (web uses `active:scale-[0.99]`).
- List entrance: fade + 8px rise, stagger 30 ms, **max 6 items** (do not animate long lists).
- Progress bars animate from 0 → value once, on first view.
- Haptics: light impact on tab change, success notification on test passed / lesson completed, warning on device error.
- Respect **Reduce Motion**: disable stagger, pulse beat and parallax; keep opacity fades.

---

## 5. Iconography, imagery & the logo

### 5.1 Logo
- File: `public/logo.png` from the web repo — a **blue circle with a white rounded "K"**. Ask the team for an SVG / 1024px version for the app icon.
- **App icon:** the logo on a white or `#E0F9FA` background, no extra effects. Android adaptive icon: the K as the foreground layer, `#1E6BC0`-blue circle background (the logo's own blue).
- The logo blue (`≈ #1E6BC0`) is slightly different from the UI cyan `#0891B2`. **Never recolor the logo.** Use the logo only as provided; the UI uses the cyan tokens.
- The web can load a remote logo from settings (`image_logo_web`). The app uses the bundled logo (no network dependency on splash).
- Wordmark: "Dr. KROK" set in Manrope 800, `text` color, next to the logo in the Home header.

### 5.2 Icons
- Set: **Phosphor Icons** (`phosphor-react-native`). Weight **Regular** by default, **Fill** for the active tab and selected states. Sizes 20 (inline), 24 (tab/nav), 28 (empty states use 48).
- One icon set only. Never mix with emoji (the web uses emoji like 🔥🏆 in places; in the app replace them with icons).

Icon map (web react-icons → Phosphor):

| Concept | Phosphor |
|---|---|
| Home | `House` |
| Dashboard | `SquaresFour` |
| Articles | `Newspaper` |
| Account / More | `UserCircle` |
| My Courses | `GraduationCap` |
| Video course | `PlayCircle` |
| Live course | `Broadcast` |
| Materials | `Books` |
| Orders | `Receipt` |
| Favorites | `Heart` |
| Ratings | `Star` |
| Notifications | `Bell` |
| Study tracker / streak | `Fire` |
| Points | `Coins` |
| Rank | `Trophy` / `Medal` |
| Certificate | `Certificate` |
| Tests | `Exam` |
| Flashcards | `Cards` |
| Lock | `LockSimple` |
| Telegram | `TelegramLogo` |
| Logout | `SignOut` |
| Contact | `ChatCircleText` |
| About | `Info` |

### 5.3 Imagery
- Course thumbnails come from the API (`image` / `image_url`). Show them in **16:9** with `r-lg` and a blurhash/`accent` placeholder. Fallback: `accent` background + `PlayCircle`/`Broadcast` icon in `textMuted`.
- Avatars: API `imageprofile` / `avatar`, fallback = initials on `primarySoft` with `primaryStrong` text (do not use the generic `/user.png`).
- **No stock 3D illustrations, no AI-generated people, no floating blobs.** The web hero uses a Lottie animation (`src/components/animations/hero.json`); the app may reuse it **only on the Home hero**, scaled down, or replace it with the logo + Pulse motif.

---

## 6. Component library

Build these as primitives first, each with light/dark, pressed, disabled, loading states. **In Figma (Phase 1):** real components with variants on the `02 · Components` page. **In code (Phase 2):** show all of them on a hidden `/dev/components` gallery screen.

### 6.1 Buttons
| Variant | Spec |
|---|---|
| `Primary` | bg `primaryStrong`, text white 16/600, height 52, `r-md`, full width on mobile |
| `Secondary` | bg `primarySoft`, text `primaryStrong` |
| `Outline` | 1px `border`, text `text` |
| `Ghost` | no bg, text `primaryStrong` |
| `Destructive` | bg `danger` (logout confirm, remove) |
| `Live` | bg `live`, white text, leading `Broadcast` icon, pulsing dot when LIVE NOW |
| `Social` | Apple: black bg (white in dark), white Apple logo, label "Continue with Apple". Google: white bg, 1px border, Google "G" color logo, label "Continue with Google". Follow Apple & Google brand guidelines exactly. |

Sizes: L 52, M 44, S 36. Loading state = spinner replaces label, width locked.

### 6.2 Inputs
- Height 52, `r-md`, bg `card`, 1px `border`; focus = 1.5px `primary` border; error = `danger` border + caption under field.
- Floating label not required; use label above field (13/500 `textSecondary`).
- Password field with show/hide eye. OTP input = 6 separate boxes 48×56, auto-advance, paste support, mono font.
- Phone input with country code (web uses `react-phone-input-2`; Ukraine `+380` default).
- Select → opens a bottom sheet list (never a native dropdown).

### 6.3 Cards
- `Card` base: bg `card`, 1px `border`, `r-lg`, padding 16.
- `StatTile` (vitals): label (caption, `textMuted`), value (`metric`, mono), optional delta/badge; 2-column grid.
- `CourseCard` (full, see §8.6), `CourseRow` (compact: 72px thumb + title + progress line).
- `NextUpCard` (Dashboard hero action, §8.4).
- `SessionCard` (live lecture schedule row).
- `ArticleCard` (cover 16:9 + category overline + title + meta).
- `NotificationCard`, `OrderCard`, `FavoriteCard`, `RatingCard`, `MaterialRow` (folder/file).

### 6.4 Badges & chips
- `Badge` (micro type, `r-full`, 4×8 padding): `VIDEO` (primary), `LIVE` (live), `EXPIRED` (danger), `n DAYS LEFT` (warning if ≤7 else neutral dark), `COMPLETED 100%` (secondary), `FREE` (secondary), `LOCKED` (neutral + lock icon).
- `FilterChip`: height 36, `r-full`; selected = bg `primaryStrong` + white text; unselected = bg `card` + border.
- `SegmentedControl`: 2–3 segments, track `accent`, thumb `card` with `e1`, spring animation.

### 6.5 Progress
- `ProgressBar`: height 6, track `accent`, fill `primary` (→ `secondary` at 100%), `r-full`, value label in `metricSm`.
- `ProgressRing`: 44/64/96 sizes, stroke 6, same colors; center % in mono. (Web has `ProgressCircle.jsx`.)
- `StepDots` for onboarding.

### 6.6 Navigation
- `TabBar`: see §7.1.
- `Header`: large-title style (iOS) — title collapses into a 17/600 centered title on scroll. Left: back chevron. Right: max 2 icon buttons (e.g. notifications bell with badge).
- `BottomSheet`: `r-xl` top corners, grab handle 36×4 `accent`, max height 90%, scrim.

### 6.7 Feedback
- `Toast` (top, below status bar): success (left 4px `secondary` bar, as on web), error, info. Auto-dismiss 3.5s, swipe to dismiss.
- `Skeleton`: `accent` blocks with a gentle shimmer (1.2s), same shape as real content.
- `EmptyState`: 48px icon in a 72px `primarySoft` circle (or the flat Pulse line), title h3, one sentence, optional action (never a purchase action).
- `ErrorState`: icon `WarningCircle`, message, "Try again" Outline button.
- `ConfirmDialog`: centered modal for destructive actions (Logout, Remove favorite).
- `Banner` (inline): info / warning / danger tinted, icon + text + optional action — used for suspended / expired / waiting-for-batch states.

### 6.8 Domain components
- `VideoPlayer` with moving **watermark** (§10), custom controls, speed (0.5–2×), 10-s seek, fullscreen landscape, resume position.
- `LiveSessionStatus` (countdown / join / ended states, §8.8).
- `QuizQuestion` types: Multiple choice, Match, Connect (drag), Essay, Flashcards, Recreational (drag/categorize) — same types as the web `TestRunner/` and `Homework/`.
- `CountdownTimer` (mono, tabular).
- `RankBadge` (1st = gold trophy, top 3 = medal, else `n / total`).

---

## 7. Navigation architecture

### 7.1 Bottom tab bar (4 tabs)

| # | Tab | Icon | Destination |
|---|---|---|---|
| 1 | **Home** | `House` | Home screen |
| 2 | **Dashboard** | `SquaresFour` | Student dashboard hub (named exactly "Dashboard") |
| 3 | **Articles** | `Newspaper` | Articles list |
| 4 | **Account** | `UserCircle` (or the user's avatar 24px) | Account hub: My Profile, Settings, About, Contact, Logout |

Tab bar spec: height 64 + safe-area, bg `card`, top 1px `border` (no shadow in light, none in dark). Active = `primary` Fill icon + label 11/700; inactive = `textMuted` Regular icon + label 11/600. A 3px × 20px `primary` pill indicator above the active icon slides with a spring. Notification count badge (red dot with number) can appear on Dashboard tab when unread notifications > 0.

Hide the tab bar on: course view, lesson player, test runner, test results, certificate, article detail (immersive screens).

### 7.2 Global header actions
- **Bell** (notifications) on Home and Dashboard headers, with unread count badge → Notifications screen.
- No search in v1 (nothing to discover — the student only sees their own content). Exception: Articles has its own search field.

### 7.3 Navigation map

```
Splash
 └─ (not logged in) Login ── Forgot password
       └─ Device error sheet → OTP → success
 └─ (logged in) Tabs
     ├─ Home
     │   ├─ "Continue" chip → Course view
     │   ├─ About teaser → About
     │   └─ Bell → Notifications
     ├─ Dashboard
     │   ├─ Next Up → Course view / Live session
     │   ├─ My Profile
     │   ├─ My Courses → Course view (video | live)
     │   │      ├─ Lesson player (in place)
     │   │      ├─ Course content (bottom sheet)
     │   │      ├─ Test runner → Test results
     │   │      ├─ Final results
     │   │      └─ Certificate
     │   ├─ Materials (folders in place, image preview modal)
     │   ├─ Orders (status sheet, messages sheet)
     │   ├─ Favorites
     │   ├─ Ratings
     │   ├─ Notifications
     │   ├─ Study Tracker report
     │   └─ Logout (confirm dialog)
     ├─ Articles → Article detail
     └─ Account
         ├─ My Profile
         ├─ Settings (theme, language*, notifications, delete account)
         ├─ About
         ├─ Contact
         ├─ Privacy policy / Terms (in-app webview or text screens)
         └─ Logout
Maintenance (global override)
```
\* Language selector is shown but only "English" is enabled in v1 (Ukrainian shows "Coming soon"), or hide it — decision of the PM. Default: hidden.

---

## 8. Screen-by-screen specification

Each screen lists: **purpose · layout (top → bottom) · data · states · interactions**. Web references point to the source of truth for logic.

### 8.1 Splash
- Background `primaryTint` (light) / `canvas` (dark). Centered logo 96px. Pulse line draws under it (600 ms), then route.
- While splash shows: load fonts, read token + device id from secure storage, call `checkPlatformStatus` (maintenance), fetch settings (cached).
- Max 1.5 s; if the network is slow, continue to the cached state.

### 8.2 Login
**Purpose:** sign in an existing student.

Layout:
1. Top 40% — `primaryTint` area with the logo 72px, wordmark "Dr. KROK", tagline (from i18n: "Your KROK preparation, in your pocket.").
2. Card sheet (rising from bottom, `r-xl` top corners):
   - h1 "Welcome back"
   - body `textSecondary` "Sign in to continue your courses."
   - **Continue with Apple** (show first on iOS)
   - **Continue with Google**
   - Divider "or"
   - Ghost button "Sign in with email" → expands (animated height) to: Email field, Password field, "Forgot password?" link (right-aligned), Primary "Sign in".
3. Footer caption: "By continuing you agree to our Terms and Privacy Policy" (links open in-app text screens).

Rules:
- **No "Create account" / "Register" link.** No "buy" link.
- One device per account (see §8.3). The login request sends device info.
- Errors inline under the field (wrong credentials) or toast (network).
- Keyboard: screen scrolls; the Sign in button stays visible above the keyboard.

Web reference: `src/pages/auth/Login/LoginPage.jsx`, `src/components/Auth/AuthPage.jsx`, `src/context/api/authService.jsx`.

### 8.3 Device binding & device error flow
Business rule (same as web): **each account works on one device only.** The app sends its device identity with every login; the backend checks it.

Device payload sent with login (mirror `src/utils/device.js` / `deviceInfo.js`):
```json
{ "device_id": "<uuid v4 persisted>", "device_type": "ios|android", "device_name": "iPhone 15 Pro" }
```
- Generate `device_id` once, store in `expo-secure-store` (Keychain on iOS survives reinstall; Android Keystore). Never regenerate unless the user wipes the app data.
- Optional extras: OS version, app version, model.

When login fails with the device error (`deviceError` in the web response):
1. **Bottom sheet "This account is linked to another device"** — illustration: two phone icons with a link-break icon; text explains the one-device policy; actions: Primary "Verify & switch to this device", Ghost "Cancel".
2. **Send code** → calls `auth/device/send-otp`; shows "We sent a 6-digit code to a***@gmail.com".
3. **OTP step** — 6-box input, resend countdown 60 s (mono), Primary "Confirm device" → `auth/device/confirm` with `{ otp, device_id, device_type, device_name }`.
4. **Success** — check icon in `secondary` tint, "Device confirmed", auto-continue to app in 1.2 s.
Errors: wrong code (shake input 6px × 3, haptic warning, caption in `danger`), expired code (resend).

Web reference: `src/components/Auth/DeviceErrorModal.jsx`.

### 8.4 Dashboard (most important screen)

**Purpose:** the student's command center. Mirrors the web `StudentDashboard` + the profile sidebar sections, without the side menu.

Layout (scroll, top → bottom):

1. **Header row** (not large title): avatar 44 (tap → My Profile) · "Good evening," caption + student name h3 · right: Bell with badge.
2. **Identity strip** (from web `DashboardHeroBanner`): two small pills — University: *name*, Academic year: *value* ("Not specified" if missing). Overline `STUDENT SPACE` above the name is optional.
3. **Next Up card** (new, the signature action): one card, chooses its content by priority:
   1. A live session that is **LIVE NOW** → rose left accent bar, "LIVE NOW" badge with pulsing dot, course title, "Join live" Live button.
   2. A live session **starting within 24 h** → countdown (mono) "Starts in 02:14:09", course + lesson title, "View schedule".
   3. Otherwise **last watched course** → thumbnail 64, "Continue", course title, lesson title, progress bar, Primary "Resume".
   4. No courses → empty variant: "Your courses will appear here once you're enrolled." (no purchase CTA).
4. **Vitals grid** (from `DashboardStatsGrid`) — 2 columns × 3 rows of `StatTile`, each tappable to its section:
   - Courses (`total_enrolled_courses`) → My Courses
   - Points earned (`total_earned_points`, badge `overall_points_percentage%`) → My Courses
   - Rating (`user.stats.rating` "/ 5") → Ratings
   - Materials (`materials_count`) → Materials
   - Orders (`user.stats.orders`) → Orders
   - Streak days (`streak`) → Study Tracker
   Numbers in `metric` mono; label caption; tiny colored icon tile (semantic colors from §4.1 at 10%).
5. **Sections grid** — the dashboard menu, as a 3-column grid of square tiles (icon 24 in a 44 tinted tile + label 13/600). Order:
   My Courses · Materials · Orders · Favorites · Ratings · Notifications · My Profile · Study Tracker · Logout.
   Badges: Orders (unread order messages), Notifications (unread count). Logout tile uses `danger` text and opens the confirm dialog.
6. **My Learning Progress & Ranking** (from `DashboardCourseProgress`) — horizontal carousel of up to 4 compact course cards: type badge, title (2 lines), progress bar + %, rank badge. "View all courses" → My Courses.
7. **Live Lectures Schedule** (from `DashboardLiveSchedule`) — header + `SegmentedControl` [Active & upcoming | All scheduled] + course filter chip (opens sheet "All live courses / Course A / …"). List of `SessionCard`s (max 5, "See all" expands):
   - Date block left (day number mono 22 + month micro), course title, lesson title, time (local), status badge: LIVE NOW / Upcoming / Completed / Attended / Not scheduled / Date TBA; actions: "Join Zoom" (only when `can_join`), "Telegram" (if batch link), "Lessons" → course view.
   - Sort: live first, then upcoming, then by date (same as web `flattenedSchedule`).
   - Empty: "No live lecture sessions found for the selected filter."
8. **Study tracker card** (from `DashboardStudyTracker`) — left: flame icon + streak number (`metricXL`) "Days streak", best streak caption; right: today's study time (mono). Below: 7 vertical bars (last 7 days, height = minutes, today highlighted `primary`, zero days `accent`). Caption: "Study today to keep your streak!" or "Keep the momentum going!". Link "Monthly report & calendar" → Study Tracker.

**Data:** `getMyProfile`, `getMyCoursesProgress({per_page:4})`, `getMyLiveSchedule({only_lessons:1})`, study tracker context (`streak, today, thisWeek, thisMonth`), notifications count.
**States:** skeleton for each section independently (they load in parallel, like the web). Pull-to-refresh (Pulse indicator).
**Onboarding:** if the profile is incomplete, show the **Profile completion** flow (§8.5.1) as a full-screen modal after first login (web: `StudentOnboardingModal.jsx`, `ProfileCompletionModal.jsx`).

### 8.5 My Profile
**Purpose:** view and edit personal data (web `MyProfile.jsx` + `components/Profile/profile/*`).

Layout:
1. Avatar card: avatar 88 with camera badge (change photo → action sheet: Take photo / Choose from library / Remove), name h2, email caption, role/university caption.
2. **Points & Referral** card (web `ProfilePointsSection`): points balance (mono), referral code in a dashed-border box with "Copy" (toast "Copied!"). *(Keep only if the PM confirms referral is allowed in the app — it does not lead to a purchase screen.)*
3. **Personal details** form (web `ProfileDetailsForm`) grouped in cards: Full name, Email (read-only), Phone (country code), University (select sheet), Academic year (select sheet), City (web `CitySelector`), and the other fields the web form has. Validation rules = web `profileValidation.jsx`.
4. **Security**: "Change password" row → bottom sheet (current, new, confirm) — web `ChangePasswordModal.jsx`. Hidden for social-login-only accounts if the API says so.
5. Sticky bottom bar with Primary "Save changes" — appears only when the form is dirty.

States: saving (button loading), success toast, field errors inline, banners from web `ProfileBanners` (e.g. onboarding incomplete notice).

#### 8.5.1 Profile completion (onboarding)
Full-screen stepper (web `StudentOnboardingModal` + `components/Profile/onboarding/*`): `StepDots` + progress bar top, one question group per step, Back / Next, "Exit" asks for confirmation (web `OnboardingExitConfirm`), final success screen with check animation (web `OnboardingSuccessScreen`).

### 8.6 My Courses
**Purpose:** all enrolled courses; entry to the course cycle. **Logic must match the web exactly** (`src/pages/Profile/MyCourses.jsx`, `components/Profile/courses/*`).

Layout:
1. Large title "My Courses".
2. **Summary strip** (web `CoursesSummaryHeader`): horizontally scrollable vitals — Enrolled · In progress · Completed · Points earned · Tests passed.
3. **Filters** (web `CoursesFilterBar`): type chips [All courses | Video | Live] + status segmented [All | Active | Expired]. Sticky under the header when scrolling.
4. **Course list** — one `CourseCard` per course:
   - Thumbnail 16:9 with badges: top-left type (`VIDEO` primary / `LIVE` rose), top-right expiry (`EXPIRED` red / `Expires today` / `n days left` — amber if ≤ 7 days), bottom-right `100%` green if complete.
   - Category overline (primary), title h3 (2 lines).
   - Live only: **Batch row** — "Batch: *name*" + small Telegram button (external link).
   - **Progress block**: "Progress" + % (mono), bar, "*x* of *y* lessons" · "Last watched *date*" / "Not started yet".
   - **Installment block** (if `payment.is_installment`): "Installment plan", "*paid* / *total* months paid" or "Fully paid", thin green bar, remaining amount. (Informational only — no pay button.)
   - **Rank & points row**: rank badge (1st place champion / Top 3 scholar / *n / total*), course points.
   - **Tests row**: "*passed* / *solved* tests passed" → opens **Tests history** bottom sheet (web `TestsHistoryModal`).
   - **Certificate row**: eligible → green "Certificate eligible · Score *x*%" + "Get certificate" → Certificate screen; not eligible → caption "Required *r*% (current *c*%)".
   - Live only: "Schedule & timeline" → **Live course schedule** bottom sheet (web `LiveCourseScheduleModal`).
   - "Active until *date*" caption (video, when relevant).
   - Footer Primary button: **"Continue"** (video) / **"Join live"** style (live → opens the live course view).
   - Tap anywhere on the card → course view (`/course/[id]` or `/live/[id]`).
5. Pagination: infinite scroll (web uses `Pagination` component; map to pages).

Empty state: "You don't have any courses yet." — no browse/buy button.

### 8.7 Course view — Video course (lessons & player)
Web: `src/pages/Video_courses/course-lessons/CourseLessons.jsx`, hook `components/Courses/CourseLessons/hooks/useVideoCourseData.jsx`, `components/Courses/LessonPlayer/*`, `Sidebar/*`, `Homework/*`, `QuizSystem/*`, `ProgressSystem/*`.

Layout (immersive, tab bar hidden):
1. **Video area** (top, 16:9, sticky while scrolling the content below). Black background. Custom controls (play/pause, ±10 s, scrubber, time mono, speed, fullscreen). **Watermark overlay** (§10). If the lesson has no video: placeholder "No introductory video for this unit. You can browse the files and attachments below."
2. **Lesson header**: section name overline, lesson title h2, course progress mini-bar ("Course 42%") + "Course content" button (icon `ListBullets`) → opens **Course content sheet**.
3. **Lesson tabs** (sticky segmented, horizontally scrollable): mirror the tabs in web `LessonPlayerTabs.jsx` — e.g. *Overview* (description with Show more/less), *Attachments* (web `LessonAttachments`: Study materials files, Gallery images, Additional videos, Section attachments), *Homework* (§8.7.2), *Ask the instructor* (if the web shows it; opens contact — no instructor profile link).
4. **Prev / Next lesson** bar at the bottom (48 high, `card`, top border).

#### 8.7.1 Course content sheet (replaces the web sidebar)
- Bottom sheet, 90% height, header: course title, overall progress ring 44 + "*x* of *y* lessons".
- Accordion of sections (web `SectionItem`): section title, lessons count, section progress bar, status chips (Available / Locked / Has free). Inside: lessons (web `LessonItem`): status icon (completed ✓ green / in progress ring / not started circle / locked lock), title, duration (mono), current lesson highlighted with `primarySoft` row.
- Section tests row at the end of each section: "Section test(s) · *n* questions"; locked until section is 100% ("Complete the section 100% to unlock tests").
- **Final tests** at the bottom (web `FinalTests`).
- Locked lesson for content outside the student's plan: lock icon + caption "Not included in your access". **Never "Buy now"/"Enroll".**

#### 8.7.2 Homework tab
Web `LessonHomeworkSection.jsx`: filter chips [All | Quizzes | Flashcards | Essay | Recreational]; cards for: Periodic quizzes, Lesson end assessment, Lesson flash cards (card count), Essay assessment, Recreational quiz ("Interactive challenge"). Each card: icon tile, title, "*n* questions" / "*n* cards", points, status (Available / Locked / Done + score), "Start" button. Empty: "No homework available yet".
- **Flashcards**: full-screen deck, swipe/flip (3D flip 300 ms), progress "5 / 20".
- **Recreational quiz**: "Get ready! → GO!" intro, drag/categorize mechanics, results "You scored", "Retry (new shuffle)".
- **Essay**: text area + submit; result shows "Your answer" and points.

#### 8.7.3 Periodic in-video quiz
Web hook `useVideoPeriodicQuiz`: at defined timestamps the video pauses and a **quiz sheet** rises over the lower half (video stays visible, dimmed). Answer → feedback (correct green / incorrect red + correct answer) → video resumes. Cannot be dismissed without answering if the web enforces it.

#### 8.7.4 Course status overrides (banners replace the player)
Same logic as web (`CourseLessonsBanners.jsx`, `CourseCompletionBanners.jsx`):
- **Suspended by admin** (`enrollment.is_suspended` or `status==='suspended'`): full-width card replacing the player — `danger`-tinted icon `Prohibit`, title "Subscription suspended", message from API (the reason) or "Your subscription has been suspended temporarily. Please contact administration.", actions: Primary "Contact administration" → Contact screen (pre-filled subject with course name), Ghost "Back". Lesson content is not accessible.
- **Expired**: "Course access expired" (warning tint) + Back.
- **Completed**: "Course successfully passed!" (secondary tint, certificate shortcut if eligible).

### 8.8 Course view — Live course
Web: `src/pages/Live_courses/LiveCourseLessons/*`, hook `useLiveCourseData.jsx`, `LessonPlayer/LiveSessionStatus.jsx`, `InfoCards/BatchInfoCard.jsx`.

Same structure as 8.7, plus:
- **Batch info card** under the header: batch name, start date, instructor name (plain text), Telegram button.
- **Waiting for batch** (`is_assigned_to_batch === false`): banner "You'll be assigned to a batch soon" + schedule info if available; no lessons.
- **Live lesson status** replaces the video area when the lesson is a live session:
  - *Not active yet / not scheduled*: "Session is currently inactive — this session hasn't started yet. Check the schedule below for your local time."
  - *Upcoming*: big countdown "Starts in 02 : 14 : 09" (mono, `metricXL`), **Session schedule** table showing **Your local time** and **Ukraine time** side by side, caption "Link activates 5 min before start".
  - *Live now*: rose card, pulsing dot, Live button "Join live session" (opens Zoom link externally).
  - *Ended*: "The live session has ended." + recording if provided (plays in the protected player).
- **Schedule sheet** (from My Courses card and here): list of all lessons with dates (web `LiveCourseScheduleModal`).

### 8.9 Test runner
Web: `src/pages/Video_courses/CourseTestRunner.jsx`, `components/Courses/TestRunner/*`.

- Full screen, no tab bar. Header: close (X → confirm "Leave test? Your progress will be lost"), test title, timer (mono, turns `warning` < 2 min, `danger` < 30 s).
- Progress: "Question 4 of 20" + segmented progress (20 small segments).
- Question card: question text (17/600), optional image (tap to zoom), answers:
  - Multiple choice: full-width option rows 56+ high, `r-md`, letter tag A/B/C/D; selected = `primary` border + `primarySoft` bg.
  - Match / Connect: drag handles, drop zones ("Drop here"), haptic on drop.
- Bottom bar: Previous (Outline) · Next / Submit (Primary). Question navigator sheet (grid of numbers: answered / unanswered / flagged).
- **Previous result** screen if the test was taken before (web `PreviousTestResult`): last score, date, "Retake" / "Review answers".

### 8.10 Test results / Final results
Web: `src/pages/shared/TestResults.jsx`.
- Hero: big score ring 160 (mono % inside), Passed (secondary) / Not passed (danger) label, points earned, correct / wrong / skipped counts as 3 stat tiles.
- "Review answers" list: each question collapsed with ✓/✗, expand shows your answer vs correct answer.
- Actions: "Back to course", "Retake" (if allowed).
- Success haptic + one short confetti-free celebration: the ring fills and the check pops (no confetti, no emoji).

### 8.11 Certificate
Web: `src/pages/shared/Certificate.jsx`, `utils/certificateUtils.js`.
- Certificate preview (landscape image/PDF, pinch-zoom) inside a card; student name, course, date, score.
- Actions: "Download PDF" / "Share" (system share sheet). *Note: screen capture is blocked app-wide; sharing the generated certificate file is the allowed path.*

### 8.12 Materials
Web: `MyMaterials.jsx`, `components/Profile/materials/*`.
- Large title "My Materials". Breadcrumb row (Root › Level › Folder) — horizontally scrollable, tap to go up.
- List of `MaterialRow`: folder (icon `Folder` in purple tint, name, "*n* folders · *m* files") and file (type icon PDF/image, name, size). Tapping a folder drills **in place** (same screen, animated slide) — not a new route stack beyond this screen.
- Files: PDF opens in the in-app protected PDF viewer (sheet/full screen); image opens the image modal (web `MaterialImageModal`) with pinch-zoom.
- "Mark as complete" button where the web shows `completeButton`.

### 8.13 Orders
Web: `MyOrders.jsx`, `components/Profile/orders/*`.
- Large title "My Orders" + filter dropdown → sheet (web `OrderFilterDropdown`: all / pending / processing / shipped / delivered / completed / paid / cancelled).
- `OrderCard`: order number (mono), date, status badge (colors from web `OrderStatusBadge`), item count, total. **Items are shown as text only — no links to products.**
- Tap → **Order status sheet** (web `OrderStatusModal`: status timeline).
- Messages icon with unread badge → **Order messages sheet** (web `OrderMessagesModal`), messages marked read on open (same localStorage-keys logic, use AsyncStorage `dr_krok_read_messages`).

### 8.14 Favorites
Web: `MyFavorites.jsx`. Filters: [All | Courses | Live courses] (no Books, no Center courses unless the PM asks).
- Grid 2 columns of `FavoriteCard`: thumb, type badge, title, rating; heart button (filled `live` red) → remove with confirm/undo toast ("Removed from favorites" + Undo 4 s).
- No navigation to details (rule §1.4). If the course is enrolled, tapping opens the course view.
- Empty: "No favorites yet" — no browse button.

### 8.15 Ratings
Web: `MyRatings.jsx`, `ratings/RatingCard.jsx`.
- List of the student's reviews: course title, stars (gold), date, review text (3 lines + expand). Read-only in v1 unless the web allows edit.
- Empty: "You haven't rated any courses yet."

### 8.16 Notifications
Web: `MyNotifications.jsx`, `notifications/*`.
- Segmented: [Platform notifications | Order messages] with unread counts.
- Cards: unread = 3px `primary` left bar + bold title; read = normal. Time-ago caption. Swipe left → "Mark as read". Header action "Mark all as read".
- Read state stored like the web (`dr_krok_read_notifications`).
- Push notifications: design the permission pre-prompt screen (bell illustration, "Get notified before live sessions start", Allow / Not now). Wiring later.

### 8.17 Study Tracker report
Web: `StudyTrackerReport.jsx`, `components/Profile/tracker/*`.
- KPI cards (web `TrackerKpiCards`): current streak, best streak, total this month, active days.
- Month calendar heat-map (web `TrackerCalendarGrid`): 7-column grid, each day a rounded square with 4 intensity levels of `primary` (10/30/60/100%), today outlined; month switcher.
- Tap a day → **day sheet** (web `TrackerDayModal`): minutes studied, courses/lessons touched.

### 8.18 Logout
Confirm dialog (web `LogoutConfirmModal`): title "Log out?", text "You'll need to sign in again on this device.", buttons Cancel / Log out (danger). On logout: clear token, keep `device_id`.

### 8.19 Home
**Keep it short: 4 sections only.** Web `src/pages/Home/Home.jsx` minus books, universities, banners, carousels, instructors, merchants, flash offers, course previews.

1. **Header**: logo 32 + "Dr. KROK" wordmark · Bell.
2. **Hero** (web `Hero.jsx`, same content, mobile layout) on the single allowed gradient (§4.1):
   - Badge pill (`hero.badge`) on `accent` with `primary` text.
   - Title from settings: `title_one_section_one_home` + `title_tow_section_one_home` (second part in `primary`), `display` style.
   - Description from settings (`description_section_home`, HTML decoded, 3 lines max + "more").
   - Social proof row: users icon + "*12K+* users" (`total_clients`), 5 stars + "*4.8* rating" (`clients_rates`).
   - CTAs (**changed for the app**): Primary "Continue learning" → last course / My Courses; Outline "Open dashboard" → Dashboard tab. (The web CTAs "Go to courses" and "Start test" are removed — they lead to the catalog/public test.)
   - Optional visual: the web Lottie (`hero.json`) at 220px, or the logo + Pulse.
3. **Our impact in numbers** (web `StatsSection.jsx`): title "Our Impact in Numbers", subtitle; 2×2 vitals: Instructors · Students · Courses · Live courses (numbers animate count-up once, mono).
4. **Platform features** (web `Features.jsx`): title "Platform Features" + subtitle; 4 feature rows/cards: Video courses · Live sessions · Interactive quizzes · **Study materials & progress tracking** (replaces "Educational books"). No "Learn more" links to catalog pages.
5. **About teaser** (web `about.title/description`): card with "About Us" h2, one paragraph, Ghost button "Learn more" → About screen.

States: hero skeleton (like the web skeleton), stats skeleton. Settings come from the long-lived cache.

### 8.20 Articles
Web: `src/pages/Articles/Articles.jsx`, `ArticleDetail.jsx`, `utils/articleUtils.js`.

**List:**
- Large title "Articles", search field (debounced 300 ms), category chips (if the API provides categories).
- First item = **featured** card (full-width 16:9 cover, overline category, h2 title, meta: author · date · *n* min read).
- Rest = `ArticleCard` rows (thumb 96×72 right, overline, title h3 2 lines, meta caption).
- Infinite scroll. Empty search: "No articles match '*query*'".

**Detail** (immersive, tab bar hidden):
- Cover image full-bleed 16:9 with a collapsing header (title appears in the nav bar after scroll), reading progress bar (2px `primary`) under the nav bar.
- Overline category, title `h1`, meta row (author name — **plain text, not a link to the instructor** —, date, read time).
- Body: sanitized HTML/markdown rendered natively (web uses `marked` + `dompurify`): 17/28 body for reading comfort, h2/h3, lists, blockquotes (left 3px `primary` border), images full width `r-md`, tables scroll horizontally.
- Footer: share button, "More articles" (3 related, non-commercial). **Strip any link inside article content that points to store/catalog/instructor pages** (open other external links in the in-app browser).

### 8.21 About
Web: `src/pages/About/About.jsx`, `components/About/*`.
- Hero: logo + "About Dr. KROK" + mission paragraph.
- Sections from the web About components (mission, vision, story, values) as clean text blocks with small icon tiles.
- Stats strip reused from Home (optional).
- No instructor/merchant carousels, no purchase CTAs.

### 8.22 Contact
Web: `src/pages/ContactUs/Contact_Us.jsx`.
- Large title "Contact us", subtitle.
- Quick channels as tappable rows: Email, Phone, Telegram, other socials (from settings API) — icon tile + label + value + chevron; open native apps.
- Contact form: Name (prefilled), Email (prefilled), Phone, Subject (select sheet), Message (multiline, 5 rows, counter). Primary "Send message". Success screen inline (check + "We'll get back to you soon").
- When opened from a suspended course, the subject is pre-set to "Course suspension — *course name*".

### 8.23 Account (tab 4)
- Profile header card: avatar 56, name, email, chevron → My Profile.
- Group "Preferences": **Appearance** (System / Light / Dark — segmented), **Notifications** (toggle), **Language** (hidden in v1, see §7.3).
- Group "Support": Contact us · About · Privacy policy · Terms & conditions.
- Group "Account": Change password · **Delete account** (request flow → confirm dialog → contact/endpoint; required by Apple/Google policies when accounts can be created via social login) · Log out (danger).
- Footer: app version caption (mono), "Made for KROK students".

### 8.24 Maintenance (global)
Web: `src/pages/Maintenance/MaintenancePage.jsx`. If `isMaintenance` from `checkPlatformStatus`, show a full-screen page over everything: logo, flat Pulse line, title + message from API, expected time if provided, "Refresh" button. Dark background `#0F172A` like the web.

### 8.25 Forgot password
Web: `ForgotPasswordPage.jsx`. Email field → "Send reset link" → success state "Check your inbox" with "Back to sign in".

---

## 9. Global states

Every data screen must implement all five:

| State | Pattern |
|---|---|
| Loading | Skeletons that match the final layout (never a lone spinner on a full screen, except splash/route guards). |
| Empty | `EmptyState` — icon or flat Pulse, title, one sentence, optional **non-commercial** action. |
| Error | `ErrorState` with "Try again". Keep cached data visible with a top inline banner "Couldn't refresh" if available. |
| Offline | Persistent slim banner under the header "You're offline — showing saved data" (`warning` tint). Video requires network → show "Connect to the internet to watch this lesson". |
| Refreshing | Pull-to-refresh with Pulse indicator on all lists. |

Toasts for transient results (saved, copied, removed). Never use `alert()`.

---

## 10. Content protection (critical)

**Requirement:** no screen recording and no screenshots anywhere in the app.

### 10.1 Android
- Apply `FLAG_SECURE` to the whole app window from launch (via `expo-screen-capture` → `preventScreenCaptureAsync()` at the root, never release it). This blocks screenshots, screen recording, casting to non-secure displays, and blanks the app in the Recents screen.

### 10.2 iOS (platform limits — design for them)
iOS does not offer a public API that fully blocks screenshots. Combine:
1. **Screen recording / mirroring:** listen to capture state (`UIScreen.isCaptured` via `expo-screen-capture`/native module). When captured → immediately cover the app with the **Protected Content screen** (below) and pause any video.
2. **Screenshots:** render sensitive content (video player, PDF viewer, test questions, materials) inside a **secure layer** (the `UITextField.isSecureTextEntry` layer technique, e.g. a native wrapper like `expo-screen-capture-ios` / a custom `SecureView`). Screenshots then capture a blank area. Also listen for `userDidTakeScreenshotNotification` → show a toast "Screenshots aren't allowed for course content" and log the event to the backend (optional).
3. **App switcher:** when the app goes to background/inactive, show a blur + logo overlay so the app-switcher snapshot shows nothing.
4. **Video:** DRM/protected playback where the backend supports it (FairPlay/Widevine); otherwise the secure layer + capture detection.

### 10.3 Protected Content screen (design)
Full-screen `canvas` with logo, `ShieldCheck` icon in `primarySoft` circle, title "Screen recording isn't allowed", text "Stop recording or mirroring to continue studying.", no buttons (it disappears automatically when capture stops).

### 10.4 Watermark (deterrent, like the web)
On the video player (and PDF viewer): semi-transparent (white 18% on video, `text` 8% on documents) text with the student's **email or phone + user id**, 12pt mono, that **moves to a random position every 8–12 s** with a 600 ms fade. Must remain inside the fullscreen player too (the web hides the native fullscreen button for exactly this reason).

---

## 11. Localization readiness

- v1 ships **English only**, but no hard-coded strings: everything via `t('key')`.
- **Reuse the web key names** (`profile.dashboard.welcomeBack`, `myCourses.progress`, `liveCourses.startsIn`, …) and copy English values from the web `src/locales/en/translation.json` so the later Ukrainian file (`src/locales/ua` on the web) can be ported directly.
- Ukrainian strings are ~20–30% longer than English: no fixed-width buttons; titles allow 2 lines; tab labels must fit at 11pt (test with long pseudo-strings).
- Dates/times/numbers via `Intl` (or dayjs with locale), never string concatenation. Live sessions show local time + Ukraine time (`Europe/Kyiv`).
- Currency on orders: UAH `₴` as on the web.
- LTR only (no Arabic in the app).

---

## 12. Data contracts & mapping from the web platform

Build a typed data layer with **mock JSON matching these shapes** so the UI can be wired later without redesign. Endpoints/services exist on the web in `src/context/api/*` and `src/context/ApiContext.jsx`.

| UI area | Web service function | Key fields used by the UI |
|---|---|---|
| Login | `authService` login (email/password or `{type:'google'}`) + device data | token, user, `deviceError` |
| Device OTP | `auth/device/send-otp`, `auth/device/confirm` | `otp, device_id, device_type, device_name` |
| Settings (Home hero) | `getSettings` | `title_one_section_one_home`, `title_tow_section_one_home`, `description_section_home`, `total_clients`, `clients_rates`, social/contact links |
| Stats | stats endpoint used by `StatsSection` | instructors, students, courses, liveCourses counts |
| Profile | `getMyProfile` | `name, email, imageprofile/avatar, university, college_year, phone, stats{courses,orders,rating}, materials_count, points` |
| Courses progress | `getMyCoursesProgress` | `summary{total_enrolled_courses,in_progress_courses_count,completed…,total_earned_points,overall_points_percentage,tests passed}`, `all_courses.data[]` / `video_courses` / `live_courses` |
| Course card | (item of above) | `course_id/id, title, image, category, course_type/is_live, batch{name,telegram_link,instructor}, progress{percentage,completed_lessons,total_lessons,last_watched_at}, is_expired, days_remaining, expiry_date, payment{is_installment,paid_months,installment_months,remaining_months,remaining_amount}, rank{current_rank,total_students,is_first,is_top_three,rank_label,earned_points,top_score_percentage}, points, tests_summary{passed_tests_count,solved_tests_count}, tests[], certificate_eligibility{is_eligible,current_percentage,required_percentage}` |
| Live schedule | `getMyLiveSchedule({only_lessons:1})` | `course_id, course_title, slug, image, batch, schedule[]{started_at,date,is_active,is_upcoming,is_today,timing_status,can_join,…}` |
| Course outline | outline endpoint in `useVideoCourseData` / `useLiveCourseData` | `sections[] → lessons[]{id,title,percentage,progress_status,…}`, `enrollment_status{is_enrolled,is_expired,is_suspended,status,is_assigned_to_batch}` |
| Tests | `testsAndCertificatesService` | questions, types, timer, results |
| Study tracker | `studyTrackerService` / `StudyTrackerContext` | `streak, today, thisWeek, thisMonth`, daily logs |
| Orders | `getOrders`, `getMyOrderMessages` | id, number, date, status, items, total, messages[] |
| Notifications | `getNotifications` | id, title, body, created_at, type |
| Favorites | interactions service | items with type course / live_course |
| Ratings | interactions service | course, stars, comment, date |
| Articles | articles endpoints (`Articles.jsx`) | slug, title, cover, category, author, date, content, read time |
| Maintenance | `checkPlatformStatus` | `isMaintenance, maintenanceData` |

Mocks: create `src/data/mocks/*.json` covering **every state**: a student with 0 courses, one with video + live courses, an expired course, an expiring-in-3-days course, a suspended course with a reason, a live course waiting for batch, a live session LIVE NOW, upcoming in 2 h, ended, an installment course, a certificate-eligible course, 1st-place rank, 0 notifications and 12 unread, etc. Add a hidden **dev menu** (long-press the app version in Account) to switch mock scenarios.

---

## 13. Accessibility

- Text contrast ≥ 4.5:1 (body) and ≥ 3:1 (large text, UI graphics). See §4.1 contrast note.
- All touch targets ≥ 44×44; spacing between adjacent targets ≥ 8.
- Every icon button has an `accessibilityLabel`; badges are read ("3 unread notifications").
- Status is never shown by color alone (always icon/label + color).
- Support Dynamic Type up to 1.3×, Reduce Motion, Bold Text, Dark Mode (System default).
- Video: captions support if the API provides them; player controls reachable via screen reader.
- Focus order follows visual order; modals trap focus; sheets announce their title.

---

## 14. Anti-patterns — forbidden (the "AI-generated look")

The client explicitly asked for a professional design that does **not** look AI-generated. Do not do any of these:

1. Purple/indigo gradients, mesh gradients, gradient text, glowing borders, neon shadows.
2. Glassmorphism stacked on glassmorphism (frosted cards on frosted cards). One translucent surface max (the hero pills on images).
3. Emoji used as icons or decoration (🔥🚀✨🎉). Use Phosphor icons.
4. Generic 3D illustrations, floating blobs, abstract "AI" shapes, stock smiling-student photos.
5. Every card a different bright color ("rainbow dashboard"). Semantic colors only, as tinted icon tiles.
6. Huge rounded corners everywhere (> 24) and pill-shaped everything.
7. Centered text blocks everywhere. Left-align content; center only splash, empty states and result hero.
8. Over-animation: bouncing, parallax on every scroll, confetti. Motion must have a purpose.
9. Filler copy ("Unlock your potential", "Revolutionize your learning"). Write plain, specific, helpful text.
10. Inconsistent spacing. Everything on the 4-pt grid, screen padding always 20.
11. Shadows as the main separator. Use borders and canvas/card contrast.
12. Fake data visualizations that mean nothing. Every number and chart maps to real API data.

Quality references for the bar we want (study their restraint, not their branding): Apple Fitness/Health summary screens (vitals-style data), Linear mobile (type hierarchy, density), Things 3 (calm surfaces), Duolingo's streak mechanics (only the mechanic — not the cartoon style).

---

## 15. Build order & definition of done

### 15.1 Build order
1. Theme: tokens, fonts, light/dark, `ThemeProvider`, NativeWind config mirroring web names.
2. Primitives + `/dev/components` gallery (§6). Get these reviewed before screens.
3. Navigation shell: splash, auth stack, 4-tab bar, headers, route guards, maintenance override.
4. Security layer: `ScreenGuard` (Android FLAG_SECURE, iOS capture detection + secure view), app-switcher blur, watermark.
5. Login + device flow (mock), forgot password.
6. **Dashboard** (all 8 blocks) + Notifications + Logout.
7. **My Courses → course view (video) → lesson player → content sheet → homework → in-video quiz → test runner → results → certificate.**
8. Live course view + live states + schedule sheets.
9. My Profile + onboarding, Materials, Orders, Favorites, Ratings, Study Tracker.
10. Home, Articles (list + detail), About, Contact, Account/Settings.
11. Polish pass: motion, haptics, skeletons, empty/error/offline everywhere, dark mode audit, Dynamic Type audit.

### 15.2 Definition of done (per screen)
- [ ] Matches tokens (no hard-coded hex, no off-grid spacing).
- [ ] Light + dark verified.
- [ ] Loading / empty / error / offline states implemented with mocks.
- [ ] All strings via i18n keys (EN), long-string test passed.
- [ ] No purchase/catalog/instructor/store path reachable (rule §1.2).
- [ ] Screen protection active (cannot screenshot/record on Android; recording overlay on iOS).
- [ ] Touch targets ≥ 44, accessibility labels set.
- [ ] Tested on a small device (iPhone SE / 360-dp Android) and a large one (Pro Max / tablet portrait).
- [ ] Business logic matches the referenced web file (statuses, sorting, filters, conditions).

### 15.3 Open questions for the PM (do not block on them; use the defaults)
| Question | Default used in this spec |
|---|---|
| Launch on Home or Dashboard? | Home (`INITIAL_TAB` flag) |
| Keep Points & Referral in My Profile? | Keep (no purchase path) |
| Show the language selector before Ukrainian is ready? | Hidden |
| Favorites: include center courses? | No |
| Allow editing ratings in the app? | Read-only |
| Exact screenshot policy on iOS (secure view vs. detection only)? | Both: secure view for content + detection overlay |
