import styles from './brand-panel.css';
import '../brand-logo/brand-logo.js';
import { KakeboElement, defineElement } from '../../lib/base-element.js';

const template = document.createElement('template');
template.innerHTML = `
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

/**
 * <kakebo-brand-panel>
 * Presentational brand story panel. Sits beside the login form on desktop and
 * collapses into a compact hero banner on small screens.
 */
export class KakeboBrandPanel extends KakeboElement {
  constructor() {
    super();
    this.applyStyles(styles);
    this.shadowRoot.append(template.content.cloneNode(true));
  }
}

defineElement('kakebo-brand-panel', KakeboBrandPanel);
