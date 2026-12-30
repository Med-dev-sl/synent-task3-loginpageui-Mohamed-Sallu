import styles from './ui-icon.css';
import { icons } from './icons.js';
import { KakeboElement, defineElement } from '../../lib/base-element.js';

/**
 * <kakebo-icon name="mail">
 * Renders an accessible, decorative SVG icon from the shared registry.
 */
export class KakeboIcon extends KakeboElement {
  static observedAttributes = ['name'];

  constructor() {
    super();
    this.applyStyles(styles);
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'name' && oldValue !== newValue && this.isConnected) {
      this.render();
    }
  }

  render() {
    const name = this.getAttribute('name') ?? 'droplet';
    const paths = icons[name] ?? icons.droplet;

    this.shadowRoot.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round"
           aria-hidden="true" focusable="false">
        ${paths}
      </svg>
    `;
  }
}

defineElement('kakebo-icon', KakeboIcon);
