/**
 * Adopts a stylesheet into a shadow root using constructable stylesheets,
 * falling back to a <style> element in older browsers.
 *
 * @param {ShadowRoot} root
 * @param {string} cssText
 */
export function adoptStyles(root, cssText) {
  if ('adoptedStyleSheets' in Document.prototype && 'replaceSync' in CSSStyleSheet.prototype) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(cssText);
    root.adoptedStyleSheets = [sheet];
    return;
  }

  const style = document.createElement('style');
  style.textContent = cssText;
  root.append(style);
}
