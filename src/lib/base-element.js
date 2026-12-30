import { adoptStyles } from './styles.js';

/**
 * Minimal base class for KAKEBO's shadow-DOM components.
 * Handles encapsulation and shared style adoption so feature components can
 * focus on rendering and behaviour.
 */
export class KakeboElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  /**
   * @param {string} cssText - Component stylesheet compiled into the bundle.
   */
  applyStyles(cssText) {
    adoptStyles(this.shadowRoot, cssText);
  }
}

/**
 * Registers a custom element once, keeping hot reloads safe.
 *
 * @param {string} tagName
 * @param {CustomElementConstructor} elementClass
 */
export function defineElement(tagName, elementClass) {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, elementClass);
  }
}
