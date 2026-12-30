import styles from './brand-logo.css';
import '../ui-icon/ui-icon.js';
import { KakeboElement, defineElement } from '../../lib/base-element.js';

const template = document.createElement('template');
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

/**
 * <kakebo-brand-logo>
 * Shared brand lockup used by the brand panel.
 */
export class KakeboBrandLogo extends KakeboElement {
  constructor() {
    super();
    this.applyStyles(styles);
    this.shadowRoot.append(template.content.cloneNode(true));
  }
}

defineElement('kakebo-brand-logo', KakeboBrandLogo);
