// Design tokens shared across the application.
// Keeping colors, fonts, spacing, and breakpoints in one file makes
// updates consistent and easy to explain during walkthroughs.

export const colors = {
  bg: '#FAF7F2',          // Primary warm off-white page background
  bgAlt: '#F0E9DF',       // Alternate sand section background
  surface: '#FFFFFF',     // White cards and form containers
  primary: '#1F4D3A',     // Deep forest green (main brand color)
  primaryDark: '#16382A', // Darker green for hover states
  footer: '#14352A',      // Dark green footer background
  accent: '#A94F2D',      // Terracotta accent (primary buttons, CTAs)
  accentDark: '#8B3E21',  // Darker terracotta for button hover states
  text: '#26302B',        // Main body text
  textMuted: '#536059',   // Secondary readable text
  textOnDark: '#FAF7F2',  // Light text on dark green / terracotta surfaces
  textOnDarkMuted: '#D6DDD8',
  border: '#DDD3C5',      // Thin hairline borders and dividers
  borderStrong: '#C5B8A6',
  error: '#9E2A2B',       // Dark red validation error text and border
  errorBg: '#FDF2F2',
  success: '#1F4D3A',
  successBg: '#EDF4F0',
};

export const fonts = {
  heading: "'Fraunces', Georgia, serif",
  body: "'Source Sans 3', system-ui, -apple-system, sans-serif",
};

export const spacing = {
  maxWidth: '1140px',
  sectionDesktop: '96px',
  sectionMobile: '56px',
  pagePaddingDesktop: '24px',
  pagePaddingMobile: '20px',
};

export const radii = {
  button: '6px',
  card: '8px',
  image: '6px',
  input: '6px',
};

export const shadows = {
  card: '0 2px 12px rgba(20, 53, 42, 0.06)',
  floating: '0 10px 30px rgba(20, 53, 42, 0.14)',
};

export const breakpoints = {
  mobile: '(max-width: 767px)',
  tablet: '(max-width: 1023px)',
};

export const transitions = {
  fast: 'all 0.18s ease',
  base: 'all 0.24s ease',
};
