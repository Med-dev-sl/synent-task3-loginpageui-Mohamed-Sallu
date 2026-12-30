import styles from './form-field.css';
import '../ui-icon/ui-icon.js';
import { KakeboElement, defineElement } from '../../lib/base-element.js';

const template = document.createElement('template');
template.innerHTML = `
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

/**
 * <kakebo-field>
 * Reusable labelled input with icon support, inline validation, and an
 * optional visibility toggle for password fields.
 *
 * Attributes:
 *   label, name, type, placeholder, icon, autocomplete, required, error
 *
 * Slots:
 *   action — optional content aligned with the label (e.g. "Forgot Password")
 *
 * Events:
 *   field-input — { value } (bubbles, composed)
 */
export class KakeboField extends KakeboElement {
  static observedAttributes = ['error'];

  constructor() {
    super();
    this.applyStyles(styles);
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
    if (name === 'error' && oldValue !== newValue && this._rendered) {
      this._syncError();
    }
  }

  get value() {
    return this._input?.value ?? '';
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
    this.shadowRoot.append(template.content.cloneNode(true));
    this._rendered = true;

    const root = this.shadowRoot;
    this._label = root.querySelector('.label');
    this._input = root.querySelector('.input');
    this._icon = root.querySelector('.icon');
    this._toggle = root.querySelector('.toggle');
    this._toggleIcon = root.querySelector('.toggle-icon');
    this._error = root.querySelector('.error');
    this._control = root.querySelector('.control');

    const type = this.getAttribute('type') || 'text';
    const icon = this.getAttribute('icon');
    const label = this.getAttribute('label') || '';
    const isPassword = type === 'password';

    this._label.textContent = label;
    this._label.htmlFor = 'control';

    this._input.type = type;
    this._input.id = 'control';
    this._input.name = this.getAttribute('name') || '';
    this._input.placeholder = this.getAttribute('placeholder') || '';
    this._input.autocomplete = this.getAttribute('autocomplete') || 'off';
    this._input.required = this.hasAttribute('required');

    if (icon) {
      this._icon.setAttribute('name', icon);
    } else {
      this._icon.remove();
      this._control.classList.add('control--no-icon');
    }

    if (isPassword) {
      this._input.setAttribute('autocapitalize', 'none');
      this._input.spellcheck = false;
      this._toggle.hidden = false;
      this._toggle.setAttribute('aria-label', 'Show password');
      this._toggle.setAttribute('aria-pressed', 'false');
      this._toggleIcon.setAttribute('name', 'eye');
      this._control.classList.add('control--with-toggle');
    } else {
      this._toggle.remove();
    }

    this._input.addEventListener('input', () => {
      if (this.hasAttribute('error')) {
        this.removeAttribute('error');
      }
      this.dispatchEvent(new CustomEvent('field-input', {
        detail: { value: this._input.value },
        bubbles: true,
        composed: true,
      }));
    });

    this._toggle?.addEventListener('click', () => this._toggleVisibility());

    this._syncError();
  }

  _syncError() {
    if (!this._error || !this._input) return;

    const message = this.getAttribute('error') || '';
    const hasError = message.length > 0;

    this._error.textContent = message;
    this._error.hidden = !hasError;

    if (hasError) {
      this._input.setAttribute('aria-invalid', 'true');
      this._input.setAttribute('aria-describedby', 'error');
    } else {
      this._input.removeAttribute('aria-invalid');
      this._input.removeAttribute('aria-describedby');
    }
  }

  _toggleVisibility() {
    const showPassword = this._input.type === 'password';

    this._input.type = showPassword ? 'text' : 'password';
    this._toggle.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
    this._toggle.setAttribute('aria-pressed', String(showPassword));
    this._toggleIcon.setAttribute('name', showPassword ? 'eye-off' : 'eye');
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
    let message = '';

    if (this._input.required && !value) {
      message = `Please enter your ${label.toLowerCase()}.`;
    } else if (this._input.type === 'email' && value && this._input.validity.typeMismatch) {
      message = 'Enter a valid email address.';
    }

    if (message) {
      this.setAttribute('error', message);
    } else {
      this.removeAttribute('error');
    }

    return !message;
  }

  clearError() {
    this.removeAttribute('error');
  }

  focus(options) {
    this._input?.focus(options);
  }
}

defineElement('kakebo-field', KakeboField);
