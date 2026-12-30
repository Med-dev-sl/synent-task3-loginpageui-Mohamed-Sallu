import styles from './login-form.css';
import '../form-field/form-field.js';
import '../ui-icon/ui-icon.js';
import { KakeboElement, defineElement } from '../../lib/base-element.js';

const template = document.createElement('template');
template.innerHTML = `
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

/**
 * <kakebo-login-form>
 * Owns the form UI, validation flow, and public events.
 *
 * Events (all bubble and cross the shadow boundary):
 *   login-submit    detail: { email, password, remember }
 *   forgot-password detail: { email }
 *   create-account  detail: {}
 *
 * Every event is cancelable. Call event.preventDefault() in your listener to
 * take over the flow and suppress the built-in demo notice.
 */
export class KakeboLoginForm extends KakeboElement {
  constructor() {
    super();
    this.applyStyles(styles);
    this.shadowRoot.append(template.content.cloneNode(true));

    this._form = this.shadowRoot.querySelector('.login-form');
    this._fields = [...this.shadowRoot.querySelectorAll('kakebo-field')];
    this._emailField = this._fields.find((field) => field.getAttribute('name') === 'email');
    this._passwordField = this._fields.find((field) => field.getAttribute('name') === 'password');
    this._remember = this.shadowRoot.getElementById('remember');
    this._notice = this.shadowRoot.querySelector('.form-notice');
    this._forgotLink = this.shadowRoot.querySelector('.forgot-link');
    this._signupLink = this.shadowRoot.querySelector('.signup a');

    this._handleSubmit = this._handleSubmit.bind(this);
    this._handleForgotPassword = this._handleForgotPassword.bind(this);
    this._handleCreateAccount = this._handleCreateAccount.bind(this);
    this._hideNotice = this._hideNotice.bind(this);
  }

  connectedCallback() {
    if (this._connected) return;
    this._connected = true;

    this._form.addEventListener('submit', this._handleSubmit);
    this._form.addEventListener('field-input', this._hideNotice);
    this._forgotLink.addEventListener('click', this._handleForgotPassword);
    this._signupLink.addEventListener('click', this._handleCreateAccount);
  }

  disconnectedCallback() {
    if (!this._connected) return;
    this._connected = false;

    this._form.removeEventListener('submit', this._handleSubmit);
    this._form.removeEventListener('field-input', this._hideNotice);
    this._forgotLink.removeEventListener('click', this._handleForgotPassword);
    this._signupLink.removeEventListener('click', this._handleCreateAccount);
  }

  _handleSubmit(event) {
    event.preventDefault();
    this._hideNotice();

    const validationResults = this._fields.map((field) => field.validate());
    if (validationResults.includes(false)) {
      const firstInvalidField = this._fields.find((field) => field.hasAttribute('error'));
      firstInvalidField?.focus({ preventScroll: true });
      return;
    }

    const detail = Object.fromEntries(
      this._fields.map((field) => [field.getAttribute('name'), field.value.trim()]),
    );
    detail.password = this._passwordField.value;
    detail.remember = this._remember.checked;

    this._emit('login-submit', detail, 'Details look good — connect your auth handler to continue.');
  }

  _handleForgotPassword(event) {
    event.preventDefault();
    this._emit(
      'forgot-password',
      { email: this._emailField.value.trim() },
      'Password reset is not connected in this demo.',
    );
  }

  _handleCreateAccount(event) {
    event.preventDefault();
    this._emit('create-account', {}, 'Account creation is not connected in this demo.');
  }

  _emit(name, detail, fallbackMessage) {
    this._hideNotice();

    const customEvent = new CustomEvent(name, {
      detail,
      bubbles: true,
      composed: true,
      cancelable: true,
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
    this._notice.textContent = '';
  }
}

defineElement('kakebo-login-form', KakeboLoginForm);
