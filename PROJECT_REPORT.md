# KAKEBO Water — Project Report

**Project:** KAKEBO Water login interface  
**Version:** 2.0.0  
**Date:** 1 January 2027  
**Status:** Complete — UI, documentation, and deployment configuration ready

---

## 1. Executive summary

KAKEBO Water is a responsive, accessible login interface built as a static, component-based web application. It was originally delivered as a single HTML file and stylesheet, then refactored into six native Web Components with encapsulated styles, shared design tokens, a small build step, and no runtime dependencies.

The final product:

- Presents a branded split-screen login on desktop and a compact, stacked card on mobile.
- Fits the viewport without page scroll from **360×640** mobile through **1440×900** desktop.
- Includes email and password fields, a password visibility toggle, **Forgot Password**, remember-me, validation, and a login action.
- Exposes cancelable custom events so an authentication service can be connected later.
- Deploys to Vercel as a static site using the included `vercel.json`.
- Scores **100** in Lighthouse Accessibility and **100** in Best Practices on the local audit.

Preview images are stored in [`docs/screenshot.png`](docs/screenshot.png) and [`docs/screenshot-mobile.png`](docs/screenshot-mobile.png).

---

## 2. Requirements traceability

| Requirement | Delivered |
| --- | --- |
| Email field | `<kakebo-field type="email">` with mail icon, placeholder, autocomplete, and validation |
| Password field | `<kakebo-field type="password">` with lock icon, visibility toggle, and validation |
| Login button | Gradient **Sign in** submit button with arrow icon and hover/focus/active states |
| "Forgot Password" text | Action link aligned with the password label, routed through the field's `action` slot |
| Modern, aligned UI | Two-column card, glass-bubble and wave artwork, consistent 14px controls, 8px spacing rhythm, applied Manrope typography |
| KAKEBO Water branding | Shared `<kakebo-brand-logo>` lockup, custom droplet mark, aqua brand palette, brand-story panel |
| Fit the screen | `100dvh`-bounded shell, fluid `clamp()` sizing, compact mobile hero, short-viewport rules, no page scroll |
| Software-engineering structure | Component folders, design tokens, base class, helper modules, README, build script, deployment config, report |
| Component-based structure | Six custom elements, explicit parent → child imports, Shadow DOM encapsulation, reusable field and icon APIs |
| Hosting | Vercel static configuration in `vercel.json`; prebuilt bundle also opens directly from `index.html` |
| Screenshots and report | README preview snippet, `docs/` images, and this report |

---

## 3. Design system

| Token group | Values |
| --- | --- |
| Typography | `Manrope` (Google Fonts) with Avenir Next / Segoe UI / system fallbacks |
| Brand aqua scale | `#eefbfc`, `#d5f5f7`, `#7bdfe6`, `#35c6d3`, `#12a9b9`, `#0a8a9b`, `#0b6d7d`, `#073f4c` |
| Ink | `#11282e` primary, `#1e3b42` strong, `#587077` soft, `#8aa0a6` faint |
| Surfaces | White card, `#f8fbfc` input background, `#e3f4f5` page fallback |
| Feedback | Error `#d6455d`; aqua focus rings |
| Shape | Card radius `32px` desktop, controls `14px` |
| Elevation | Layered deep-teal shell shadow and inset-highlight button shadow |
| Motion | 0.65s shell entrance, floating bubbles, 0.18s control transitions; disabled under `prefers-reduced-motion` |

Decorative bubbles, wave layers, dotted texture, and ambient glows are CSS/SVG only; no raster artwork is required.

---

## 4. Architecture

### 4.1 Component tree

```text
<kakebo-login>                         Page layout, ambient background, fitted shell
├── <kakebo-brand-panel>               Brand story, trust row, bubbles, waves
│   └── <kakebo-brand-logo>            Droplet mark + KAKEBO WATER wordmark
│       └── <kakebo-icon>              Inline SVG renderer
└── <kakebo-login-form>                Header, form, footer, validation orchestration
    ├── <kakebo-field>                 Email input
    │   └── <kakebo-icon>
    ├── <kakebo-field>                 Password input + "Forgot Password" action slot
    │   ├── <kakebo-icon>
    │   └── <kakebo-icon>              Visibility toggle icon
    ├── <kakebo-icon>                  Submit arrow, checkbox check
    └── <kakebo-icon>
```

### 4.2 Component responsibilities

| Component | Responsibility | Key API |
| --- | --- | --- |
| `kakebo-login` | Desktop/mobile grid, viewport-fit rules, page ambience | CSS custom element, no public methods |
| `kakebo-brand-panel` | Brand narrative and decorative artwork; collapses to banner on mobile | Presentational |
| `kakebo-brand-logo` | Reusable brand lockup and accessible home link | Presentational |
| `kakebo-login-form` | Form composition, checkbox state, event emission, demo notices | Events: `login-submit`, `forgot-password`, `create-account` |
| `kakebo-field` | Label/input wiring, icon, validation UI, password visibility toggle | `validate()`, `clearError()`, `focus()`, `value`, `input`; event `field-input` |
| `kakebo-icon` | Maps icon names to inline SVG paths | Attribute: `name` |
| `KakeboElement` (base) | Attaches Shadow DOM and adopts component CSS | `applyStyles(cssText)` |

### 4.3 Styling isolation

- Component CSS lives beside its component and is imported as a text string by esbuild.
- Each component adopts its CSS through a constructable `CSSStyleSheet`; a `<style>` fallback is included for older browsers.
- Cross-component theming uses CSS custom properties from `src/styles/tokens.css`, which inherit through shadow boundaries.
- Markup is generated inside shadow roots, so shadow-scoped DOM IDs and ARIA references stay valid.

### 4.4 Build pipeline

| Stage | Tool / output |
| --- | --- |
| Source entry | `src/main.js` |
| Bundler | esbuild `0.28.x` (only development dependency) |
| CSS handling | `--loader:.css=text`, injected into shadow roots at runtime |
| Bundle format | IIFE, `es2020` target, committed at `assets/app.js` |
| Output size | **40.4 kB** before gzip |
| Runtime dependencies | **0** |
| Local development | `npm run build`, `npm run watch`, `npm run serve`, `npm run dev` |
| Production | Static files copied/served from the repository root; Vercel runs `npm run build` |

### 4.5 Event-driven integration

`<kakebo-login-form>` is UI-only. It emits bubbling, composed, cancelable events:

| Event | Detail | Default behaviour unless `preventDefault()` is called |
| --- | --- | --- |
| `login-submit` | `{ email, password, remember }` | Shows the demo notice |
| `forgot-password` | `{ email }` | Shows the demo notice |
| `create-account` | `{}` | Silent — no notice is shown |

The `create-account` notice was explicitly removed at the client's request; only the custom event remains.

---

## 5. Viewport and responsive QA

Measurements were collected in headless Chromium with device-metrics emulation. "Fits" means the card remains fully inside the viewport and the document does not scroll.

| Viewport | Layout mode | Shell size | Document scroll | Fits |
| --- | --- | --- | --- | --- |
| 1440×900 | Desktop two-column | 1120×700 | 1440×900 | Yes |
| 1366×768 | Desktop two-column | 1120×700 | 1366×768 | Yes |
| 1280×720 | Desktop two-column, fluid height | 1120×682.5 | 1280×720 | Yes |
| 1024×600 | Desktop short viewport | 962.6×568.8 | 1024×600 | Yes |
| 390×844 | Mobile stacked card | 366.6×812 | 390×844 | Yes |
| 375×667 | Mobile compact spacing | 352.5×640.3 | 375×667 | Yes |
| 360×640 | Mobile compact spacing | 338.4×614.4 | 360×640 | Yes |
| 390×600 | Mobile short viewport (intro hidden) | 366.6×576 | 390×600 | Yes |

**Overflow handling**

- In the default state, the form panel has zero internal overflow at every tested viewport.
- With both validation messages visible, 1024×600, 375×667, and 390×600 still show no form overflow; 360×640 requires 4px of internal scroll, handled by the form panel's scroll fallback.
- At widths ≤ 780px the brand panel becomes a compact banner, secondary copy and trust row are hidden, and the headline tightens to a two-line layout.
- Below 600px viewport height on mobile, the form intro is hidden to keep controls and footer on screen.

Golden-path visual checks were also performed at 1440×900, 1024×600, 390×844, and 375×667; assets are committed under `docs/`.

---

## 6. Functional verification

| Scenario | Expected | Result |
| --- | --- | --- |
| Submit empty form | Both fields show inline errors; focus moves to email | Pass |
| Enter invalid email | "Enter a valid email address."; password unaffected when valid | Pass |
| Enter valid credentials | `login-submit` fires with `{ email, password, remember }` | Pass |
| Keep me signed in | `remember: true` in event detail | Pass |
| Toggle password visibility | Input switches `password` ↔ `text`; `aria-pressed` and icon update; focus retained | Pass |
| Click "Forgot Password" | `forgot-password` fires with current email; demo notice unless prevented | Pass |
| Click "Create an account" | `create-account` fires; no notice text; hash unchanged | Pass |
| Typing after an error | Field error clears immediately | Pass |
| Browser console | No errors on load | Pass |

---

## 7. Accessibility and quality audit

Lighthouse was run against the local `file://` build through the in-app browser.

| Category | Score | Notes |
| --- | --- | --- |
| Accessibility | **100** | 0 failing audits |
| Best Practices | **100** | 0 failing audits |
| SEO | 80 | The only failure was `robots.txt` validation for the local `file://` context |

Accessibility measures in the implementation:

- Native `<label for>` associations inside each field's shadow root.
- `aria-invalid` and `aria-describedby` toggled with field errors; errors use `role="alert"`.
- Password toggle exposes `aria-label` ("Show password" / "Hide password") and `aria-pressed`.
- Section labelled by the `h2` inside the login form; brand landmark labels the brand story.
- Visible `:focus-visible` outlines on links, submit button, checkbox, toggle, and brand link.
- Decorative icons, avatars, bubbles, and waves are hidden from assistive technology.
- `prefers-reduced-motion` disables entrance/floating animations and transitions.

Earlier issues found and fixed during QA:

1. Initial brand link `aria-label` did not match visible text — removed the override so the accessible name is "KAKEBO WATER".
2. Footer links rendered with user-agent blue inside Shadow DOM — fixed with explicit color inheritance.
3. Form validation initially short-circuited on the first invalid field, leaving the password error unshown — changed to validate every field before focusing the first invalid one.

---

## 8. Deployment

`vercel.json`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": null,
  "buildCommand": "npm run build",
  "outputDirectory": ".",
  "cleanUrls": true
}
```

- **Type:** static site; no serverless functions, environment variables, or database.
- **Install:** `npm install` (installs only esbuild).
- **Build:** bundles `src/` into `assets/app.js`.
- **Serve:** repository root, with `index.html` as the entry point.
- **Direct-open compatibility:** because the bundle is committed, `index.html` also works offline from `file://`.
- **External dependency at runtime:** Google Fonts stylesheet; falls back to system fonts if unavailable.

---

## 9. Known limitations

- **No authentication backend:** valid submissions only emit an event and display a demo notice; no credentials are stored or sent.
- **Demo notices:** `login-submit` and `forgot-password` show informational notices unless an integration calls `preventDefault()`. `create-account` is intentionally silent.
- **Hash links:** Privacy, Terms, and other links are placeholder fragments until routed.
- **External font:** typography relies on Google Fonts; self-hosting would remove the external request.
- **No automated test suite:** QA was performed through scripted browser checks and Lighthouse reports rather than committed unit/E2E tests.
- **Robots.txt:** not included; Lighthouse SEO score on a hosted domain can be raised by adding a valid `robots.txt`.
- **Legacy browsers:** constructable stylesheets are required for the preferred path; a `<style>` fallback covers older engines, and modern evergreen browsers are the target.

---

## 10. Recommended next steps

1. Connect `login-submit` to the authentication API, with loading, error, and rate-limit states.
2. Route `forgot-password` and `create-account` to real flows.
3. Add automated tests with Vitest for validation/event logic and Playwright for viewport fit and interactions.
4. Self-host Manrope or switch to a variable font subset to eliminate the third-party font request.
5. Replace placeholder legal links with real routes and add `robots.txt` / social preview metadata.
6. Optionally add a CI workflow that runs `npm run build` and the test suite on every pull request.

---

## 11. Repository statistics

| Item | Value |
| --- | --- |
| Source files under `src/` | 18 |
| Source lines (JS + CSS) | 1,898 |
| Custom elements | 6: `kakebo-login`, `kakebo-brand-panel`, `kakebo-brand-logo`, `kakebo-login-form`, `kakebo-field`, `kakebo-icon` (plus `KakeboElement` base class) |
| Runtime dependencies | 0 |
| Development dependencies | 1 (`esbuild`) |
| Built bundle | `assets/app.js` — 40.4 kB |
| Documentation | `README.md`, `PROJECT_REPORT.md`, `docs/screenshot.png`, `docs/screenshot-mobile.png` |
| Deployment config | `vercel.json` |

*End of report.*
