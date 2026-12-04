// one place for the app's look so screens stay consistent (status colours are in statuses.ts)
export const COLOURS = {
  background: "#F3F4F6",
  surface: "#FFFFFF",
  text: "#111827",
  // about 7:1 contrast so small hint text passes WCAG AA (4.5:1); #6B7280 only hit ~4.4:1
  muted: "#4B5563",
  border: "#D1D5DB",
  primary: "#1F2937",
  onPrimary: "#FFFFFF",
  error: "#B91C1C",
  errorBackground: "#FEF2F2",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const RADIUS = 8;

export const BORDER_WIDTH = {
  thin: 1,
  thick: 2,
  // coloured bar down the left edge of each card
  accent: 4,
};

// Notes box starts about four lines tall
export const MULTILINE_MIN_HEIGHT = 100;

// how faded a button looks while it can't be pressed
export const DISABLED_OPACITY = 0.5;

export const FONT_SIZE = {
  small: 13,
  body: 15,
  title: 17,
  heading: 22,
};

// a bit more than the body size so two-line messages don't feel cramped
export const LINE_HEIGHT = 22;
