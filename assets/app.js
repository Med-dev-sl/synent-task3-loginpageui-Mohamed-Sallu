(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/components/kakebo-login/kakebo-login.css
  var kakebo_login_default = ':host {\n  --page-pad: clamp(12px, 2.6vh, 28px);\n\n  display: block;\n  height: 100vh;\n  height: 100dvh;\n  min-height: 0;\n  color: var(--color-ink);\n  font-family: var(--font-sans);\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\n.stage {\n  position: relative;\n  display: grid;\n  place-items: center;\n  height: 100%;\n  padding: var(--page-pad) clamp(12px, 3vw, 32px);\n  overflow: hidden;\n  isolation: isolate;\n  background:\n    radial-gradient(1100px 650px at 5% -10%, #f6ffff 0%, transparent 55%),\n    linear-gradient(145deg, #dff4f6 0%, #eaf8f8 45%, #d5eef2 100%);\n}\n\n/* Soft dotted texture that fades away from the centre */\n.stage::before {\n  content: "";\n  position: absolute;\n  inset: 0;\n  z-index: -2;\n  background-image: radial-gradient(rgba(11, 109, 125, 0.16) 1px, transparent 1px);\n  background-size: 26px 26px;\n  -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 15%, transparent 78%);\n  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 15%, transparent 78%);\n  pointer-events: none;\n}\n\n.ambient {\n  position: absolute;\n  z-index: -1;\n  border-radius: 50%;\n  filter: blur(10px);\n  pointer-events: none;\n}\n\n.ambient--one {\n  top: -180px;\n  right: -130px;\n  width: 520px;\n  height: 520px;\n  background: radial-gradient(circle at 35% 35%, rgba(90, 213, 225, 0.5), rgba(90, 213, 225, 0) 68%);\n}\n\n.ambient--two {\n  bottom: -230px;\n  left: -160px;\n  width: 560px;\n  height: 560px;\n  background: radial-gradient(circle at 60% 40%, rgba(18, 169, 185, 0.26), rgba(18, 169, 185, 0) 68%);\n}\n\n/* --------------------------------------------------------------------------\n   Viewport-fitted card\n   -------------------------------------------------------------------------- */\n\n.shell {\n  position: relative;\n  display: grid;\n  grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);\n  width: min(1120px, 100%);\n  height: min(700px, calc(100dvh - var(--page-pad) - var(--page-pad)));\n  min-height: 0;\n  max-height: 700px;\n  overflow: hidden;\n  border-radius: clamp(22px, 4.4vh, 32px);\n  background: var(--color-surface);\n  box-shadow: var(--shadow-shell);\n  animation: shell-in 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;\n}\n\nkakebo-brand-panel,\nkakebo-login-form {\n  min-width: 0;\n  min-height: 0;\n}\n\n@keyframes shell-in {\n  from {\n    opacity: 0;\n    transform: translateY(16px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n\n/* --------------------------------------------------------------------------\n   Mobile: stacked card with a compact brand banner\n   -------------------------------------------------------------------------- */\n\n@media (max-width: 780px) {\n  :host {\n    --page-pad: clamp(10px, 2vh, 16px);\n  }\n\n  .stage {\n    padding: var(--page-pad) clamp(10px, 3vw, 16px);\n  }\n\n  .shell {\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-rows: auto minmax(0, 1fr);\n    width: min(470px, 100%);\n    height: min(820px, calc(100dvh - var(--page-pad) - var(--page-pad)));\n    max-height: 820px;\n    border-radius: clamp(22px, 5vw, 28px);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .shell {\n    animation: none;\n  }\n}\n';

  // src/components/brand-panel/brand-panel.css
  var brand_panel_default = ':host {\n  display: block;\n  min-width: 0;\n  min-height: 0;\n  height: 100%;\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\n.panel {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  height: 100%;\n  padding: clamp(24px, 4.2vh, 46px) clamp(28px, 4.2vw, 52px) 0;\n  overflow: hidden;\n  color: #ffffff;\n  background:\n    radial-gradient(640px 420px at 88% -8%, rgba(125, 231, 240, 0.62) 0%, rgba(125, 231, 240, 0) 62%),\n    radial-gradient(420px 360px at 0% 100%, rgba(4, 48, 60, 0.55) 0%, rgba(4, 48, 60, 0) 70%),\n    linear-gradient(158deg, #0f98a9 0%, #0b7488 42%, #075264 78%, #063f4d 100%);\n}\n\n.panel::before {\n  content: "";\n  position: absolute;\n  top: 32%;\n  left: -22%;\n  width: 520px;\n  height: 520px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(160, 242, 247, 0.3) 0%, rgba(160, 242, 247, 0) 66%);\n  pointer-events: none;\n}\n\n.header,\n.copy,\n.footer {\n  position: relative;\n  z-index: 2;\n}\n\n.header {\n  display: flex;\n  align-items: center;\n}\n\n/* --------------------------------------------------------------------------\n   Editorial copy\n   -------------------------------------------------------------------------- */\n\n.copy {\n  margin-top: auto;\n  padding-bottom: clamp(64px, 16vh, 136px);\n}\n\n.eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  margin: 0 0 clamp(10px, 2vh, 20px);\n  color: #b7f2f6;\n  font-size: 0.72rem;\n  font-weight: 700;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n}\n\n.eyebrow::before {\n  content: "";\n  width: 26px;\n  height: 1.5px;\n  border-radius: 2px;\n  background: currentColor;\n}\n\nh1 {\n  margin: 0 0 clamp(10px, 2vh, 18px);\n  font-size: clamp(1.9rem, min(3.5vw, 5.8vh), 3.1rem);\n  font-weight: 700;\n  line-height: 1.08;\n  letter-spacing: -0.03em;\n}\n\n.lead {\n  max-width: 252px;\n  margin: 0;\n  color: rgba(226, 249, 251, 0.84);\n  font-size: clamp(0.86rem, 1.7vh, 0.98rem);\n  line-height: 1.68;\n}\n\n/* --------------------------------------------------------------------------\n   Trust footer\n   -------------------------------------------------------------------------- */\n\n.footer {\n  padding: clamp(12px, 2.2vh, 18px) 0 clamp(16px, 2.8vh, 26px);\n  border-top: 1px solid rgba(255, 255, 255, 0.16);\n}\n\n.trust {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n\n.trust__avatars {\n  display: flex;\n  flex-shrink: 0;\n}\n\n.trust__avatars span {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  margin-left: -9px;\n  border: 2px solid #0c7b8e;\n  border-radius: 50%;\n  background: linear-gradient(145deg, #c9f5f8, #76d9e2);\n  color: #084b5a;\n  font-size: 0.62rem;\n  font-weight: 800;\n  letter-spacing: 0.02em;\n}\n\n.trust__avatars span:first-child {\n  margin-left: 0;\n}\n\n.trust__avatars span:nth-child(2) {\n  background: linear-gradient(145deg, #f4fbfc, #a8e2e7);\n}\n\n.trust__avatars span:nth-child(3) {\n  background: linear-gradient(145deg, #ffd9a8, #f3a65c);\n  color: #5c3308;\n}\n\n.trust p {\n  margin: 0;\n  color: rgba(226, 249, 251, 0.8);\n  font-size: 0.8rem;\n  line-height: 1.4;\n}\n\n.trust strong {\n  color: #ffffff;\n  font-weight: 700;\n}\n\n/* --------------------------------------------------------------------------\n   Decorative glass bubbles\n   -------------------------------------------------------------------------- */\n\n.bubbles {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  pointer-events: none;\n}\n\n.bubble {\n  position: absolute;\n  display: block;\n  border-radius: 50%;\n  background:\n    radial-gradient(circle at 30% 28%, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.16) 24%, rgba(255, 255, 255, 0.04) 55%, rgba(255, 255, 255, 0.14) 100%);\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22), 0 12px 30px -10px rgba(0, 30, 40, 0.35);\n  animation: float 9s ease-in-out infinite;\n}\n\n.bubble--lg {\n  top: -48px;\n  right: -86px;\n  width: 210px;\n  height: 210px;\n  opacity: 0.85;\n}\n\n.bubble--md {\n  top: 50%;\n  right: 22px;\n  width: 78px;\n  height: 78px;\n  animation-delay: -3s;\n  animation-duration: 11s;\n}\n\n.bubble--sm {\n  top: 42%;\n  right: 108px;\n  width: 28px;\n  height: 28px;\n  animation-delay: -5s;\n  animation-duration: 7.5s;\n}\n\n.bubble--xs {\n  top: 66%;\n  right: 142px;\n  width: 14px;\n  height: 14px;\n  opacity: 0.8;\n  animation-delay: -1.5s;\n}\n\n.bubble--ring {\n  top: 50%;\n  right: -168px;\n  width: 280px;\n  height: 280px;\n  background: transparent;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);\n  animation: none;\n}\n\n@keyframes float {\n  0%,\n  100% {\n    transform: translate3d(0, 0, 0);\n  }\n  50% {\n    transform: translate3d(0, -14px, 0);\n  }\n}\n\n.waves {\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  z-index: 1;\n  width: 100%;\n  height: clamp(112px, 22vh, 168px);\n  pointer-events: none;\n}\n\n/* --------------------------------------------------------------------------\n   Compact sidebar / tablets\n   -------------------------------------------------------------------------- */\n\n@media (max-width: 980px) {\n  .panel {\n    padding: clamp(24px, 4.2vh, 40px) clamp(26px, 4vw, 38px) 0;\n  }\n\n  .bubble--md,\n  .bubble--sm,\n  .bubble--xs,\n  .bubble--ring {\n    display: none;\n  }\n}\n\n/* --------------------------------------------------------------------------\n   Mobile: compact hero banner\n   -------------------------------------------------------------------------- */\n\n@media (max-width: 780px) {\n  .panel {\n    padding: clamp(14px, 2.2vh, 20px) clamp(18px, 5.5vw, 28px) 0;\n  }\n\n  .copy {\n    padding: clamp(10px, 2vh, 16px) 0 clamp(20px, 3.6vh, 28px);\n  }\n\n  .eyebrow,\n  .lead,\n  .footer {\n    display: none;\n  }\n\n  h1 {\n    max-width: 19ch;\n    margin: 0;\n    font-size: clamp(1.22rem, 5.4vw, 1.6rem);\n    line-height: 1.16;\n  }\n\n  .br-desktop {\n    display: none;\n  }\n\n  .waves {\n    height: clamp(38px, 6vh, 48px);\n  }\n\n  .bubble--lg {\n    top: -46px;\n    right: -62px;\n    width: 152px;\n    height: 152px;\n  }\n\n  .bubble--md {\n    display: block;\n    top: clamp(42px, 8vh, 60px);\n    right: 22px;\n    width: 46px;\n    height: 46px;\n  }\n\n  .bubble--sm {\n    display: block;\n    top: clamp(14px, 3vh, 24px);\n    right: 98px;\n    width: 22px;\n    height: 22px;\n  }\n}\n\n@media (max-width: 380px) {\n  .panel {\n    padding-right: 22px;\n    padding-left: 22px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .bubble {\n    animation: none;\n  }\n}\n';

  // src/components/brand-logo/brand-logo.css
  var brand_logo_default = ":host {\n  display: inline-flex;\n  color: #ffffff;\n}\n\n.brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 12px;\n  border-radius: 12px;\n  color: inherit;\n  text-decoration: none;\n}\n\n.brand:focus-visible {\n  outline: 2px solid #ffffff;\n  outline-offset: 6px;\n}\n\n.brand__mark {\n  display: grid;\n  place-items: center;\n  width: clamp(36px, 5vh, 42px);\n  height: clamp(36px, 5vh, 42px);\n  color: #b9f4f8;\n  font-size: clamp(36px, 5vh, 42px);\n  filter: drop-shadow(0 6px 14px rgba(0, 25, 33, 0.35));\n}\n\n.brand__mark kakebo-icon {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n\n.brand__wordmark {\n  display: flex;\n  flex-direction: column;\n  line-height: 1;\n}\n\n.brand__name {\n  font-size: clamp(1.02rem, 2.2vh, 1.2rem);\n  font-weight: 800;\n  letter-spacing: 0.14em;\n}\n\n.brand__sub {\n  margin-top: 5px;\n  color: #a9ebf0;\n  font-size: 0.6rem;\n  font-weight: 600;\n  letter-spacing: 0.5em;\n}\n\n@media (max-width: 780px) {\n  .brand {\n    gap: 10px;\n  }\n\n  .brand__mark {\n    width: 36px;\n    height: 36px;\n    font-size: 36px;\n  }\n\n  .brand__name {\n    font-size: 1.05rem;\n  }\n\n  .brand__sub {\n    margin-top: 4px;\n    font-size: 0.54rem;\n  }\n}\n";

  // src/components/ui-icon/ui-icon.css
  var ui_icon_default = ":host {\n  display: inline-grid;\n  place-items: center;\n  width: 1em;\n  height: 1em;\n  flex-shrink: 0;\n  line-height: 0;\n  vertical-align: middle;\n}\n\nsvg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n";

  // src/components/ui-icon/icons.js
  var icons = {
    droplet: `
    <path d="M12 2.8C12 2.8 5.4 10.1 5.4 14.6a6.6 6.6 0 0 0 13.2 0C18.6 10.1 12 2.8 12 2.8Z" fill="currentColor" stroke="none"/>
    <path d="M8.9 15.1c.3 1.7 1.5 2.7 3.1 2.9" stroke="#0B5B6B" stroke-width="1.8"/>
  `,
    mail: `
    <rect x="3" y="5" width="18" height="14" rx="3"/>
    <path d="m4 7 8 6 8-6"/>
  `,
    lock: `
    <rect x="4" y="10" width="16" height="11" rx="3"/>
    <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
    <path d="M12 14.5V17"/>
  `,
    "arrow-right": `
    <path d="M5 12h14"/>
    <path d="m13 6 6 6-6 6"/>
  `,
    check: `
    <path d="m5 12.5 4.2 4.2L19 6.8"/>
  `,
    eye: `
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/>
    <circle cx="12" cy="12" r="3"/>
  `,
    "eye-off": `
    <path d="m3 3 18 18"/>
    <path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3.2 4"/>
    <path d="M6.4 7.6A16.5 16.5 0 0 0 2.5 12S6 18 12 18c1.2 0 2.3-.2 3.3-.6"/>
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>
  `
  };

  // src/lib/styles.js
  function adoptStyles(root, cssText) {
    if ("adoptedStyleSheets" in Document.prototype && "replaceSync" in CSSStyleSheet.prototype) {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(cssText);
      root.adoptedStyleSheets = [sheet];
      return;
    }
    const style = document.createElement("style");
    style.textContent = cssText;
    root.append(style);
  }

  // src/lib/base-element.js
  var KakeboElement = class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }
    /**
     * @param {string} cssText - Component stylesheet compiled into the bundle.
     */
    applyStyles(cssText) {
      adoptStyles(this.shadowRoot, cssText);
    }
  };
  function defineElement(tagName, elementClass) {
    if (!customElements.get(tagName)) {
      customElements.define(tagName, elementClass);
    }
  }

  // src/components/ui-icon/ui-icon.js
  var KakeboIcon = class extends KakeboElement {
    constructor() {
      super();
      this.applyStyles(ui_icon_default);
    }
    connectedCallback() {
      this.render();
    }
    attributeChangedCallback(name, oldValue, newValue) {
      if (name === "name" && oldValue !== newValue && this.isConnected) {
        this.render();
      }
    }
    render() {
      const name = this.getAttribute("name") ?? "droplet";
      const paths = icons[name] ?? icons.droplet;
      this.shadowRoot.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round"
           aria-hidden="true" focusable="false">
        ${paths}
      </svg>
    `;
    }
  };
  __publicField(KakeboIcon, "observedAttributes", ["name"]);
  defineElement("kakebo-icon", KakeboIcon);

  // src/components/brand-logo/brand-logo.js
  var template = document.createElement("template");
  template.innerHTML = `
  <a class="brand" href="#home" part="link">
    <span class="brand__mark" aria-hidden="true">
      <kakebo-icon name="droplet"></kakebo-icon>
    </span>
    <span class="brand__wordmark">
      <span class="brand__name">KAKEBO</span>
      <span class="brand__sub">WATER</span>
    </span>
  </a>
`;
  var KakeboBrandLogo = class extends KakeboElement {
    constructor() {
      super();
      this.applyStyles(brand_logo_default);
      this.shadowRoot.append(template.content.cloneNode(true));
    }
  };
  defineElement("kakebo-brand-logo", KakeboBrandLogo);

  // src/components/brand-panel/brand-panel.js
  var template2 = document.createElement("template");
  template2.innerHTML = `
  <aside class="panel" aria-label="About KAKEBO Water">
    <div class="bubbles" aria-hidden="true">
      <span class="bubble bubble--lg"></span>
      <span class="bubble bubble--md"></span>
      <span class="bubble bubble--sm"></span>
      <span class="bubble bubble--xs"></span>
      <span class="bubble bubble--ring"></span>
    </div>

    <div class="header">
      <kakebo-brand-logo></kakebo-brand-logo>
    </div>

    <div class="copy">
      <p class="eyebrow">Pure by nature</p>
      <h1>Refreshment,<br>the way nature<br class="br-desktop">
        intended.</h1>
      <p class="lead">
        Crystal-clear water, carefully sourced and bottled fresh for every moment of your day.
      </p>
    </div>

    <div class="footer">
      <div class="trust">
        <div class="trust__avatars" aria-hidden="true">
          <span>JM</span>
          <span>AK</span>
          <span>WN</span>
        </div>
        <p><strong>10,000+</strong> refreshing moments every day</p>
      </div>
    </div>

    <svg class="waves" viewBox="0 0 620 170" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-20 90C80 30 170 30 270 85C370 140 470 140 580 80C610 63 635 48 660 40V190H-20V90Z" fill="rgba(255,255,255,0.07)"/>
      <path d="M-20 120C80 60 180 60 280 112C380 164 480 158 590 100C615 87 640 75 660 68V190H-20V120Z" fill="rgba(255,255,255,0.09)"/>
      <path d="M-20 148C90 98 190 104 290 140C390 176 500 172 620 122C640 114 655 108 670 104V190H-20V148Z" fill="rgba(255,255,255,0.13)"/>
    </svg>
  </aside>
`;
  var KakeboBrandPanel = class extends KakeboElement {
    constructor() {
      super();
      this.applyStyles(brand_panel_default);
      this.shadowRoot.append(template2.content.cloneNode(true));
    }
  };
  defineElement("kakebo-brand-panel", KakeboBrandPanel);

  // src/components/login-form/login-form.css
  var login_form_default = ':host {\n  display: block;\n  min-width: 0;\n  min-height: 0;\n  height: 100%;\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\n.form-panel {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  height: 100%;\n  min-height: 0;\n  padding: clamp(18px, 4vh, 40px) clamp(24px, 4vw, 52px) clamp(14px, 2.6vh, 28px);\n  overflow-y: auto;\n  background:\n    radial-gradient(520px 300px at 100% 0%, rgba(213, 245, 247, 0.55) 0%, rgba(213, 245, 247, 0) 70%),\n    var(--color-surface);\n  scrollbar-color: rgba(10, 138, 155, 0.28) transparent;\n  scrollbar-width: thin;\n}\n\n.form-panel::-webkit-scrollbar {\n  width: 6px;\n}\n\n.form-panel::-webkit-scrollbar-thumb {\n  border-radius: 999px;\n  background: rgba(10, 138, 155, 0.28);\n}\n\n.form-wrap {\n  flex: 0 0 auto;\n  width: 100%;\n  max-width: 390px;\n  margin: auto;\n}\n\n/* --------------------------------------------------------------------------\n   Header\n   -------------------------------------------------------------------------- */\n\n.eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  margin: 0 0 clamp(8px, 1.6vh, 14px);\n  color: var(--aqua-600);\n  font-size: 0.68rem;\n  font-weight: 700;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n}\n\n.eyebrow::before {\n  content: "";\n  width: 26px;\n  height: 1.5px;\n  border-radius: 2px;\n  background: currentColor;\n}\n\nh2 {\n  margin: 0 0 clamp(6px, 1.3vh, 12px);\n  color: var(--color-ink);\n  font-size: clamp(1.45rem, min(2.2vw, 4vh), 2rem);\n  font-weight: 800;\n  line-height: 1.18;\n  letter-spacing: -0.03em;\n}\n\n.intro {\n  margin: 0 0 clamp(14px, 3vh, 28px);\n  color: var(--color-ink-soft);\n  font-size: clamp(0.88rem, 1.75vh, 0.95rem);\n  line-height: 1.6;\n}\n\n/* --------------------------------------------------------------------------\n   Form\n   -------------------------------------------------------------------------- */\n\n.login-form {\n  display: flex;\n  flex-direction: column;\n  gap: clamp(10px, 1.9vh, 18px);\n}\n\n.forgot-link {\n  border-radius: 4px;\n  color: var(--aqua-700);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-decoration: none;\n  white-space: nowrap;\n  transition: color 0.18s ease;\n}\n\n.forgot-link:hover {\n  color: var(--aqua-500);\n  text-decoration: underline;\n  text-underline-offset: 4px;\n}\n\n.forgot-link:focus-visible,\n.signup a:focus-visible,\n.form-footer a:focus-visible {\n  outline: var(--focus-outline);\n  outline-offset: 3px;\n}\n\n.form-meta {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: -2px;\n}\n\n.checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--color-ink-soft);\n  font-size: 0.86rem;\n  font-weight: 600;\n  cursor: pointer;\n  user-select: none;\n  -webkit-tap-highlight-color: transparent;\n}\n\n.checkbox input {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n\n.checkbox__box {\n  display: grid;\n  place-items: center;\n  width: 19px;\n  height: 19px;\n  border: 1.5px solid #c6d9dd;\n  border-radius: 6px;\n  background: var(--color-surface-soft);\n  color: #ffffff;\n  transition:\n    border-color 0.18s ease,\n    background-color 0.18s ease,\n    box-shadow 0.18s ease;\n}\n\n.checkbox__box kakebo-icon {\n  width: 12px;\n  height: 12px;\n  font-size: 12px;\n  opacity: 0;\n  transform: scale(0.6);\n  transition:\n    opacity 0.16s ease,\n    transform 0.16s ease;\n}\n\n.checkbox input:checked + .checkbox__box {\n  border-color: var(--aqua-600);\n  background: var(--aqua-600);\n}\n\n.checkbox input:checked + .checkbox__box kakebo-icon {\n  opacity: 1;\n  transform: scale(1);\n}\n\n.checkbox input:focus-visible + .checkbox__box {\n  outline: var(--focus-outline);\n  outline-offset: 3px;\n}\n\n.checkbox:hover .checkbox__box {\n  border-color: var(--aqua-400);\n}\n\n.submit-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  width: 100%;\n  height: clamp(46px, 7.2vh, 54px);\n  margin-top: 2px;\n  padding: 0 24px;\n  border: 0;\n  border-radius: var(--radius-control);\n  background: linear-gradient(135deg, #10a7b8 0%, #0a7f91 55%, #08697a 100%);\n  box-shadow: var(--shadow-button);\n  color: #ffffff;\n  font: inherit;\n  font-size: 0.96rem;\n  font-weight: 700;\n  letter-spacing: 0.01em;\n  cursor: pointer;\n  transition:\n    transform 0.18s ease,\n    box-shadow 0.18s ease,\n    filter 0.18s ease;\n}\n\n.submit-button kakebo-icon {\n  font-size: 19px;\n  transition: transform 0.2s ease;\n}\n\n.submit-button:hover {\n  box-shadow: var(--shadow-button-hover);\n  filter: brightness(1.06);\n  transform: translateY(-1px);\n}\n\n.submit-button:hover kakebo-icon {\n  transform: translateX(3px);\n}\n\n.submit-button:active {\n  filter: brightness(0.98);\n  transform: translateY(0);\n}\n\n.submit-button:focus-visible {\n  outline: 3px solid rgba(18, 169, 185, 0.45);\n  outline-offset: 3px;\n}\n\n.form-notice {\n  margin: 0;\n  padding: 8px 12px;\n  border: 1px solid rgba(18, 169, 185, 0.16);\n  border-radius: 10px;\n  background: var(--aqua-50);\n  color: var(--aqua-700);\n  font-size: 0.78rem;\n  font-weight: 600;\n  line-height: 1.45;\n  text-align: center;\n}\n\n.form-notice[hidden] {\n  display: none;\n}\n\n.signup {\n  margin: clamp(12px, 2.4vh, 24px) 0 0;\n  color: var(--color-ink-soft);\n  font-size: 0.88rem;\n  text-align: center;\n}\n\n.signup a {\n  margin-left: 3px;\n  border-radius: 4px;\n  color: var(--aqua-700);\n  font-weight: 700;\n  text-decoration: none;\n}\n\n.signup a:hover {\n  color: var(--aqua-500);\n  text-decoration: underline;\n  text-underline-offset: 4px;\n}\n\n/* --------------------------------------------------------------------------\n   Footer\n   -------------------------------------------------------------------------- */\n\n.form-footer {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  width: 100%;\n  max-width: 390px;\n  margin: 0 auto;\n  padding-top: clamp(10px, 2vh, 20px);\n  border-top: 1px solid var(--color-footer-line);\n  color: var(--color-ink-faint);\n  font-size: 0.76rem;\n  font-weight: 500;\n}\n\n.form-footer p {\n  margin: 0;\n}\n\n.form-footer nav {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.form-footer a {\n  border-radius: 4px;\n  color: inherit;\n  text-decoration: none;\n  transition: color 0.18s ease;\n}\n\n.form-footer a:hover {\n  color: var(--aqua-700);\n}\n\n/* --------------------------------------------------------------------------\n   Mobile\n   -------------------------------------------------------------------------- */\n\n@media (max-width: 780px) {\n  .form-panel {\n    padding: clamp(14px, 2.6vh, 22px) clamp(20px, 6vw, 28px) clamp(12px, 2.2vh, 18px);\n  }\n\n  .eyebrow {\n    margin-bottom: clamp(5px, 1vh, 10px);\n    font-size: 0.64rem;\n  }\n\n  h2 {\n    margin-bottom: clamp(4px, 1vh, 8px);\n    font-size: clamp(1.35rem, 5.4vw, 1.7rem);\n  }\n\n  .intro {\n    margin-bottom: clamp(12px, 2.3vh, 18px);\n    font-size: 0.86rem;\n    line-height: 1.5;\n  }\n\n  .login-form {\n    gap: clamp(9px, 1.7vh, 14px);\n  }\n\n  .signup {\n    margin-top: clamp(10px, 2vh, 16px);\n    font-size: 0.84rem;\n  }\n\n  .form-footer {\n    padding-top: clamp(8px, 1.6vh, 14px);\n    font-size: 0.72rem;\n  }\n}\n\n@media (max-width: 380px) {\n  .form-panel {\n    padding-right: 22px;\n    padding-left: 22px;\n  }\n}\n\n/* Short mobile viewports: keep the essentials and drop secondary copy. */\n@media (max-width: 780px) and (max-height: 600px) {\n  .intro {\n    display: none;\n  }\n\n  h2 {\n    margin-bottom: clamp(8px, 1.6vh, 12px);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .forgot-link,\n  .checkbox__box,\n  .checkbox__box kakebo-icon,\n  .submit-button,\n  .submit-button kakebo-icon,\n  .form-footer a {\n    transition: none;\n  }\n}\n';

  // src/components/form-field/form-field.css
  var form_field_default = ':host {\n  display: block;\n  min-width: 0;\n}\n\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: clamp(5px, 1vh, 8px);\n}\n\n.label-row {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 18px;\n}\n\n.label {\n  color: var(--color-ink-strong);\n  font-size: 0.84rem;\n  font-weight: 700;\n  line-height: 1.3;\n  letter-spacing: -0.005em;\n}\n\nslot[name="action"]::slotted(*) {\n  flex-shrink: 0;\n}\n\n.control {\n  position: relative;\n}\n\n.icon {\n  position: absolute;\n  top: 50%;\n  left: 16px;\n  color: var(--color-ink-faint);\n  font-size: 20px;\n  pointer-events: none;\n  transform: translateY(-50%);\n  transition: color 0.18s ease;\n}\n\n.input {\n  display: block;\n  width: 100%;\n  height: clamp(44px, 6.8vh, 52px);\n  padding: 0 16px 0 48px;\n  border: 1.5px solid var(--color-line);\n  border-radius: var(--radius-control);\n  outline: none;\n  background: var(--color-surface-soft);\n  color: var(--color-ink);\n  font: inherit;\n  font-size: 0.94rem;\n  font-weight: 500;\n  transition:\n    border-color 0.18s ease,\n    background-color 0.18s ease,\n    box-shadow 0.18s ease;\n}\n\n.control--no-icon .input {\n  padding-left: 16px;\n}\n\n.control--with-toggle .input {\n  padding-right: 48px;\n}\n\n.input::placeholder {\n  color: var(--color-placeholder);\n  font-weight: 500;\n  opacity: 1;\n}\n\n.input:hover {\n  border-color: var(--color-line-strong);\n  background: #fbfdfd;\n}\n\n.input:focus {\n  border-color: var(--aqua-500);\n  background: var(--color-surface);\n  box-shadow: var(--focus-ring);\n}\n\n:host(:focus-within) .icon {\n  color: var(--aqua-600);\n}\n\n.input:-webkit-autofill,\n.input:-webkit-autofill:hover,\n.input:-webkit-autofill:focus {\n  -webkit-text-fill-color: var(--color-ink);\n  -webkit-box-shadow: 0 0 0 1000px #f1fafb inset;\n  transition: background-color 9999s ease-out 0s;\n}\n\n.input:-webkit-autofill:focus {\n  -webkit-box-shadow: 0 0 0 1000px #ffffff inset, var(--focus-ring);\n}\n\n/* Error state is driven by the `error` attribute on the host. */\n:host([error]) .input {\n  border-color: var(--color-danger);\n  background: #fffafb;\n}\n\n:host([error]) .input:focus {\n  box-shadow: 0 0 0 4px rgba(214, 69, 93, 0.12);\n}\n\n:host([error]) .icon {\n  color: var(--color-danger);\n}\n\n.error {\n  margin: 0;\n  color: var(--color-danger);\n  font-size: 0.76rem;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.error[hidden] {\n  display: none;\n}\n\n/* Password visibility toggle */\n.toggle {\n  position: absolute;\n  top: 50%;\n  right: 8px;\n  display: grid;\n  place-items: center;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: var(--color-ink-faint);\n  font-size: 20px;\n  cursor: pointer;\n  transform: translateY(-50%);\n  transition:\n    color 0.18s ease,\n    background-color 0.18s ease;\n}\n\n.toggle[hidden] {\n  display: none;\n}\n\n.toggle:hover {\n  background: rgba(18, 169, 185, 0.08);\n  color: var(--aqua-700);\n}\n\n.toggle:focus-visible {\n  outline: var(--focus-outline);\n  outline-offset: 1px;\n}\n\n@media (max-width: 780px) {\n  .input {\n    height: clamp(44px, 6.4vh, 48px);\n    padding-left: 42px;\n    font-size: 0.9rem;\n  }\n\n  .control--no-icon .input {\n    padding-left: 14px;\n  }\n\n  .control--with-toggle .input {\n    padding-right: 44px;\n  }\n\n  .icon {\n    left: 14px;\n    font-size: 18px;\n  }\n\n  .label {\n    font-size: 0.8rem;\n  }\n\n  .toggle {\n    right: 6px;\n    width: 34px;\n    height: 34px;\n    font-size: 18px;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .icon,\n  .input,\n  .toggle {\n    transition: none;\n  }\n}\n';

  // src/components/form-field/form-field.js
  var template3 = document.createElement("template");
  template3.innerHTML = `
  <div class="field">
    <div class="label-row">
      <label class="label" for="control"></label>
      <slot name="action"></slot>
    </div>

    <div class="control">
      <kakebo-icon class="icon" aria-hidden="true"></kakebo-icon>
      <input class="input" id="control" part="input">
      <button class="toggle" type="button" part="toggle" hidden>
        <kakebo-icon class="toggle-icon" aria-hidden="true"></kakebo-icon>
      </button>
    </div>

    <p class="error" id="error" role="alert" hidden></p>
  </div>
`;
  var KakeboField = class extends KakeboElement {
    constructor() {
      super();
      this.applyStyles(form_field_default);
      this._rendered = false;
    }
    connectedCallback() {
      if (!this._rendered) {
        this._render();
        return;
      }
      this._syncError();
    }
    attributeChangedCallback(name, oldValue, newValue) {
      if (name === "error" && oldValue !== newValue && this._rendered) {
        this._syncError();
      }
    }
    get value() {
      return this._input?.value ?? "";
    }
    set value(nextValue) {
      if (this._input) {
        this._input.value = nextValue;
      }
    }
    get input() {
      return this._input;
    }
    _render() {
      this.shadowRoot.append(template3.content.cloneNode(true));
      this._rendered = true;
      const root = this.shadowRoot;
      this._label = root.querySelector(".label");
      this._input = root.querySelector(".input");
      this._icon = root.querySelector(".icon");
      this._toggle = root.querySelector(".toggle");
      this._toggleIcon = root.querySelector(".toggle-icon");
      this._error = root.querySelector(".error");
      this._control = root.querySelector(".control");
      const type = this.getAttribute("type") || "text";
      const icon = this.getAttribute("icon");
      const label = this.getAttribute("label") || "";
      const isPassword = type === "password";
      this._label.textContent = label;
      this._label.htmlFor = "control";
      this._input.type = type;
      this._input.id = "control";
      this._input.name = this.getAttribute("name") || "";
      this._input.placeholder = this.getAttribute("placeholder") || "";
      this._input.autocomplete = this.getAttribute("autocomplete") || "off";
      this._input.required = this.hasAttribute("required");
      if (icon) {
        this._icon.setAttribute("name", icon);
      } else {
        this._icon.remove();
        this._control.classList.add("control--no-icon");
      }
      if (isPassword) {
        this._input.setAttribute("autocapitalize", "none");
        this._input.spellcheck = false;
        this._toggle.hidden = false;
        this._toggle.setAttribute("aria-label", "Show password");
        this._toggle.setAttribute("aria-pressed", "false");
        this._toggleIcon.setAttribute("name", "eye");
        this._control.classList.add("control--with-toggle");
      } else {
        this._toggle.remove();
      }
      this._input.addEventListener("input", () => {
        if (this.hasAttribute("error")) {
          this.removeAttribute("error");
        }
        this.dispatchEvent(new CustomEvent("field-input", {
          detail: { value: this._input.value },
          bubbles: true,
          composed: true
        }));
      });
      this._toggle?.addEventListener("click", () => this._toggleVisibility());
      this._syncError();
    }
    _syncError() {
      if (!this._error || !this._input) return;
      const message = this.getAttribute("error") || "";
      const hasError = message.length > 0;
      this._error.textContent = message;
      this._error.hidden = !hasError;
      if (hasError) {
        this._input.setAttribute("aria-invalid", "true");
        this._input.setAttribute("aria-describedby", "error");
      } else {
        this._input.removeAttribute("aria-invalid");
        this._input.removeAttribute("aria-describedby");
      }
    }
    _toggleVisibility() {
      const showPassword = this._input.type === "password";
      this._input.type = showPassword ? "text" : "password";
      this._toggle.setAttribute("aria-label", showPassword ? "Hide password" : "Show password");
      this._toggle.setAttribute("aria-pressed", String(showPassword));
      this._toggleIcon.setAttribute("name", showPassword ? "eye-off" : "eye");
      this._input.focus({ preventScroll: true });
      this._input.setSelectionRange(this._input.value.length, this._input.value.length);
    }
    /**
     * Validates the current value and toggles the inline error state.
     * @returns {boolean} True when valid.
     */
    validate() {
      if (!this._input) return true;
      const label = this._label.textContent.trim();
      const value = this._input.value.trim();
      let message = "";
      if (this._input.required && !value) {
        message = `Please enter your ${label.toLowerCase()}.`;
      } else if (this._input.type === "email" && value && this._input.validity.typeMismatch) {
        message = "Enter a valid email address.";
      }
      if (message) {
        this.setAttribute("error", message);
      } else {
        this.removeAttribute("error");
      }
      return !message;
    }
    clearError() {
      this.removeAttribute("error");
    }
    focus(options) {
      this._input?.focus(options);
    }
  };
  __publicField(KakeboField, "observedAttributes", ["error"]);
  defineElement("kakebo-field", KakeboField);

  // src/components/login-form/login-form.js
  var template4 = document.createElement("template");
  template4.innerHTML = `
  <section class="form-panel" aria-labelledby="signin-heading">
    <div class="form-wrap">
      <header class="form-header">
        <p class="eyebrow">Welcome back</p>
        <h2 id="signin-heading">Sign in to your account</h2>
        <p class="intro">Enter your details to continue to KAKEBO Water.</p>
      </header>

      <form class="login-form" novalidate>
        <kakebo-field
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          icon="mail"
          autocomplete="email"
          required
        ></kakebo-field>

        <kakebo-field
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          icon="lock"
          autocomplete="current-password"
          required
        >
          <a slot="action" class="forgot-link" href="#forgot-password">Forgot Password</a>
        </kakebo-field>

        <div class="form-meta">
          <label class="checkbox" for="remember">
            <input type="checkbox" id="remember" name="remember">
            <span class="checkbox__box" aria-hidden="true">
              <kakebo-icon name="check"></kakebo-icon>
            </span>
            <span>Keep me signed in</span>
          </label>
        </div>

        <button type="submit" class="submit-button" part="submit-button">
          <span>Sign in</span>
          <kakebo-icon name="arrow-right" aria-hidden="true"></kakebo-icon>
        </button>

        <p class="form-notice" role="status" aria-live="polite" hidden></p>
      </form>

      <p class="signup">
        New to KAKEBO Water? <a href="#create-account">Create an account</a>
      </p>
    </div>

    <footer class="form-footer">
      <p>&copy; 2026 KAKEBO Water</p>
      <nav aria-label="Legal">
        <a href="#privacy">Privacy</a>
        <span aria-hidden="true">&middot;</span>
        <a href="#terms">Terms</a>
      </nav>
    </footer>
  </section>
`;
  var KakeboLoginForm = class extends KakeboElement {
    constructor() {
      super();
      this.applyStyles(login_form_default);
      this.shadowRoot.append(template4.content.cloneNode(true));
      this._form = this.shadowRoot.querySelector(".login-form");
      this._fields = [...this.shadowRoot.querySelectorAll("kakebo-field")];
      this._emailField = this._fields.find((field) => field.getAttribute("name") === "email");
      this._passwordField = this._fields.find((field) => field.getAttribute("name") === "password");
      this._remember = this.shadowRoot.getElementById("remember");
      this._notice = this.shadowRoot.querySelector(".form-notice");
      this._forgotLink = this.shadowRoot.querySelector(".forgot-link");
      this._signupLink = this.shadowRoot.querySelector(".signup a");
      this._handleSubmit = this._handleSubmit.bind(this);
      this._handleForgotPassword = this._handleForgotPassword.bind(this);
      this._handleCreateAccount = this._handleCreateAccount.bind(this);
      this._hideNotice = this._hideNotice.bind(this);
    }
    connectedCallback() {
      if (this._connected) return;
      this._connected = true;
      this._form.addEventListener("submit", this._handleSubmit);
      this._form.addEventListener("field-input", this._hideNotice);
      this._forgotLink.addEventListener("click", this._handleForgotPassword);
      this._signupLink.addEventListener("click", this._handleCreateAccount);
    }
    disconnectedCallback() {
      if (!this._connected) return;
      this._connected = false;
      this._form.removeEventListener("submit", this._handleSubmit);
      this._form.removeEventListener("field-input", this._hideNotice);
      this._forgotLink.removeEventListener("click", this._handleForgotPassword);
      this._signupLink.removeEventListener("click", this._handleCreateAccount);
    }
    _handleSubmit(event) {
      event.preventDefault();
      this._hideNotice();
      const validationResults = this._fields.map((field) => field.validate());
      if (validationResults.includes(false)) {
        const firstInvalidField = this._fields.find((field) => field.hasAttribute("error"));
        firstInvalidField?.focus({ preventScroll: true });
        return;
      }
      const detail = Object.fromEntries(
        this._fields.map((field) => [field.getAttribute("name"), field.value.trim()])
      );
      detail.password = this._passwordField.value;
      detail.remember = this._remember.checked;
      this._emit("login-submit", detail, "Details look good \u2014 connect your auth handler to continue.");
    }
    _handleForgotPassword(event) {
      event.preventDefault();
      this._emit(
        "forgot-password",
        { email: this._emailField.value.trim() },
        "Password reset is not connected in this demo."
      );
    }
    _handleCreateAccount(event) {
      event.preventDefault();
      this._emit("create-account", {}, "Account creation is not connected in this demo.");
    }
    _emit(name, detail, fallbackMessage) {
      this._hideNotice();
      const customEvent = new CustomEvent(name, {
        detail,
        bubbles: true,
        composed: true,
        cancelable: true
      });
      const notHandled = this.dispatchEvent(customEvent);
      if (notHandled) {
        this._showNotice(fallbackMessage);
      }
    }
    _showNotice(message) {
      this._notice.textContent = message;
      this._notice.hidden = false;
    }
    _hideNotice() {
      this._notice.hidden = true;
      this._notice.textContent = "";
    }
  };
  defineElement("kakebo-login-form", KakeboLoginForm);

  // src/components/kakebo-login/kakebo-login.js
  var template5 = document.createElement("template");
  template5.innerHTML = `
  <main class="stage">
    <div class="ambient ambient--one" aria-hidden="true"></div>
    <div class="ambient ambient--two" aria-hidden="true"></div>

    <div class="shell">
      <kakebo-brand-panel></kakebo-brand-panel>
      <kakebo-login-form></kakebo-login-form>
    </div>
  </main>
`;
  var KakeboLogin = class extends KakeboElement {
    constructor() {
      super();
      this.applyStyles(kakebo_login_default);
      this.shadowRoot.append(template5.content.cloneNode(true));
    }
  };
  defineElement("kakebo-login", KakeboLogin);
})();
