# KAKEBO Water — Login UI

A responsive, viewport-fitted login experience for **KAKEBO Water**, built with native Web Components, Shadow DOM, and design tokens. No UI framework or runtime dependencies.

## Preview

![KAKEBO Water login page on desktop](docs/screenshot.png)

<p align="center">
  <img src="docs/screenshot-mobile.png" alt="KAKEBO Water login page on mobile" width="300">
</p>

<p align="center"><sub>Desktop (1440×900) and mobile (390×844) previews.</sub></p>

## Quick start

The repository ships with a prebuilt bundle (`assets/app.js`), so you can open `index.html` in a browser right away.

For development:

```bash
npm install
npm run build     # bundle src/main.js -> assets/app.js
npm run watch     # rebuild on change
npm run serve     # static server at http://localhost:4173
npm run dev       # build, then serve
```

## Project structure

```text
.
├── index.html                         # Page shell: fonts, global CSS, bundle, <kakebo-login>
├── vercel.json                        # Static deployment settings for Vercel
├── package.json
├── README.md
├── PROJECT_REPORT.md                  # Engineering report: architecture, QA matrix, roadmap
├── docs/
│   ├── screenshot.png                 # Desktop preview (1440×900)
│   └── screenshot-mobile.png          # Mobile preview (390×844)
├── assets/
│   └── app.js                         # Generated bundle (do not edit by hand)
├── src/
│   ├── main.js                        # Application entry point
│   ├── lib/
│   │   ├── base-element.js            # Shadow DOM base class + element registry helper
│   │   └── styles.js                  # Constructable stylesheet adoption with fallback
│   ├── styles/
│   │   ├── tokens.css                 # Global design tokens (colors, type, spacing, shadows)
│   │   └── base.css                   # Global reset and page-level base styles
│   └── components/
│       ├── kakebo-login/              # Page layout, viewport fitting, ambient background
│       ├── brand-panel/               # Brand story panel (compact banner on mobile)
│       ├── brand-logo/                # Shared KAKEBO Water lockup
│       ├── login-form/                # Form UI, validation, public custom events
│       ├── form-field/                # Reusable labelled input (icon, errors, password toggle)
│       └── ui-icon/                   # Inline SVG icon registry + renderer
```

Each component folder contains its own `.js` (markup + behaviour) and `.css` (encapsulated styles). Component CSS is imported as text and adopted into that component's shadow root, so styles never leak between components. Shared values flow through CSS custom properties defined in `src/styles/tokens.css`.

## Component tree

```text
<kakebo-login>
├── <kakebo-brand-panel>
│   └── <kakebo-brand-logo>
│       └── <kakebo-icon>
└── <kakebo-login-form>
    ├── <kakebo-field> (email)
    │   └── <kakebo-icon>
    ├── <kakebo-field> (password, "Forgot Password" action slot)
    │   ├── <kakebo-icon>
    │   └── <kakebo-icon> (visibility toggle)
    └── <kakebo-icon>
```

## Viewport behaviour

The card is sized against the dynamic viewport height (`100dvh`) and never scrolls the page:

- **Desktop:** two-column card, `height: min(700px, 100dvh - page padding)`; spacing, type, controls, and artwork scale with viewport height using `clamp()` and `vh` units.
- **Mobile (`≤ 780px`):** the brand panel collapses into a compact banner above the form; the card fills the space between 10–16px page gutters, with tightened mobile spacing.
- **Short viewports:** secondary copy is reduced/hidden (`max-height` rules) so the email field, password field, Forgot Password link, and submit button remain visible. The form panel has an internal scroll fallback for extreme sizes or validation messages.
- **Motion:** respects `prefers-reduced-motion`.

## `kakebo-field` API

```html
<kakebo-field
  label="Email address"
  name="email"
  type="email"
  placeholder="you@example.com"
  icon="mail"
  autocomplete="email"
  required
>
</kakebo-field>
```

| Attribute | Purpose |
| --- | --- |
| `label` | Label text; also used to generate validation messages |
| `name` | Native input name |
| `type` | `text`, `email`, `password`, etc. Password fields get a visibility toggle |
| `placeholder` | Input placeholder |
| `icon` | Icon name from `ui-icon/icons.js` |
| `autocomplete` | Native autocomplete hint |
| `required` | Marks the field as required |
| `error` | Validation message; presence shows the error state |

Slots: `action` (rendered beside the label, used for "Forgot Password").

Public methods: `validate()`, `clearError()`, `focus(options)`. Properties: `value`, `input`.

## Form events

`<kakebo-login-form>` is UI-only by default. It validates input and emits cancelable, bubbling, composed events so an application or auth layer can take over:

| Event | `detail` | Fired when |
| --- | --- | --- |
| `login-submit` | `{ email, password, remember }` | Valid form submitted |
| `forgot-password` | `{ email }` | "Forgot Password" activated |
| `create-account` | `{}` | "Create an account" activated |

```js
const login = document.querySelector('kakebo-login');

login.addEventListener('login-submit', async (event) => {
  event.preventDefault(); // suppress the built-in demo notice
  const { email, password, remember } = event.detail;
  // call your authentication service
});
```

Calling `event.preventDefault()` in a listener suppresses the demo notice for `login-submit` and `forgot-password`. `create-account` emits its event without showing any notice.

## Deploying to Vercel

Yes — this is a static site and deploys to Vercel without a server. `vercel.json` configures the build:

| Setting | Value |
| --- | --- |
| Framework preset | Other (`framework: null`) |
| Build command | `npm run build` |
| Output directory | `.` |
| Install command | Default (`npm install`) |

**Option 1 — Vercel dashboard**

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected settings from `vercel.json`, then click **Deploy**.

**Option 2 — Vercel CLI**

```bash
npm install -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

No environment variables are required. `npm run build` bundles `src/` into `assets/app.js` during deployment; the generated bundle is also committed so `index.html` works locally without a build step.

## Project report

The full engineering report — objectives, design system, component architecture, viewport QA matrix, accessibility audit, security notes, and roadmap — is available in [PROJECT_REPORT.md](PROJECT_REPORT.md).

| Metric | Result |
| --- | --- |
| Custom elements | 6 |
| Runtime dependencies | 0 |
| Source files | 18 (1,898 lines of JS/CSS) |
| Production bundle | `assets/app.js`, 40.4 kB |
| Lighthouse (local audit) | Accessibility 100 · Best Practices 100 |
| Viewport fit | Verified from 360×640 mobile to 1440×900 desktop without page scroll |

## Accessibility

- Semantic landmarks and heading hierarchy across shadow roots
- Native labels tied to inputs inside each field's shadow root
- `aria-invalid`, `aria-describedby`, and `role="alert"` for validation errors
- `aria-label` and `aria-pressed` on the password visibility toggle
- Visible `:focus-visible` rings for links, buttons, checkbox, inputs, and toggle
- Decorative artwork marked `aria-hidden`
