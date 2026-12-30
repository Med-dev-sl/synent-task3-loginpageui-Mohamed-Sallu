/**
 * Inline icon registry. Every icon uses a 24×24 viewBox so sizing stays
 * consistent across components without loading an icon font.
 */
export const icons = {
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
  'arrow-right': `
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
  'eye-off': `
    <path d="m3 3 18 18"/>
    <path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3.2 4"/>
    <path d="M6.4 7.6A16.5 16.5 0 0 0 2.5 12S6 18 12 18c1.2 0 2.3-.2 3.3-.6"/>
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>
  `,
};
