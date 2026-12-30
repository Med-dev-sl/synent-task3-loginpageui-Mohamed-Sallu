import styles from './kakebo-login.css';
import '../brand-panel/brand-panel.js';
import '../login-form/login-form.js';
import { KakeboElement, defineElement } from '../../lib/base-element.js';

const template = document.createElement('template');
template.innerHTML = `
  <main class="stage">
    <div class="ambient ambient--one" aria-hidden="true"></div>
    <div class="ambient ambient--two" aria-hidden="true"></div>

    <div class="shell">
      <kakebo-brand-panel></kakebo-brand-panel>
      <kakebo-login-form></kakebo-login-form>
    </div>
  </main>
`;

/**
 * <kakebo-login>
 * Page-level layout component. Owns the viewport-fitted shell and composes
 * the brand panel with the login form.
 */
export class KakeboLogin extends KakeboElement {
  constructor() {
    super();
    this.applyStyles(styles);
    this.shadowRoot.append(template.content.cloneNode(true));
  }
}

defineElement('kakebo-login', KakeboLogin);
