/**
 * Pure colour math for the highlight picker: one base colour seeds the
 * whole accent family, in both themes.
 *
 * How derivation works — each accent role is measured once against the
 * stock palette (its hue offset, saturation ratio and lightness delta
 * from the default highlight, plus the light→dark "lift" the dark theme
 * applies on top). Given a user base, those measured relationships are
 * replayed against the base instead of the stock anchor. Picking the
 * default highlight therefore reproduces the stock palette exactly, and
 * any other pick produces a family with the same role character (muted
 * stays muted, hot stays hot).
 *
 * The full palette (neutrals included) is computed explicitly — every
 * token the app uses is overridden in both theme rules, so nothing
 * depends on the browser re-resolving color-mix() chains.
 */

export interface AccentRole {
  /** CSS custom property this role feeds. */
  readonly token: string;
  /** Stock light-mode hex (_colours.css :root). */
  readonly light: string;
  /** Stock dark-mode hex (_colours.css [data-theme="dark"]). */
  readonly dark: string;
}

export const ACCENT_ROLES: readonly AccentRole[] = [
  { token: '--color-sage-base', light: '#6E9E7B', dark: '#8FBC9B' },
  { token: '--color-ochre-base', light: '#D69749', dark: '#E5AC66' },
  { token: '--color-terracotta-base', light: '#D97757', dark: '#E2876A' },
  { token: '--color-moss-sleep', light: '#84A590', dark: '#A6C3B0' },
  { token: '--color-rose-clay', light: '#C97B7D', dark: '#D99295' },
  { token: '--color-plum-taupe', light: '#9E7B8F', dark: '#B395A8' },
];

/** The stock primary highlight — the derivation anchor. */
export const DEFAULT_HIGHLIGHT = '#6E9E7B';

export interface Hsl {
  /** 0–360 */
  h: number;
  /** 0–1 */
  s: number;
  /** 0–1 */
  l: number;
}

const HEX_RE = /^#[0-9a-f]{6}$/i;

export function isHexColour(value: string): boolean {
  return HEX_RE.test(value.trim());
}

/** '#RRGGBB' → HSL (h 0–360, s/l 0–1). */
export function hexToHsl(hex: string): Hsl {
  const value = hex.trim();
  if (!HEX_RE.test(value)) return { h: 0, s: 0, l: 0 };
  const r = parseInt(value.slice(1, 3), 16) / 255;
  const g = parseInt(value.slice(3, 5), 16) / 255;
  const b = parseInt(value.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);
  }
  return { h: (h + 360) % 360, s: clamp(s, 0, 1), l: clamp(l, 0, 1) };
}

/** HSL → '#RRGGBB' (lowercase). */
export function hslToHex({ h, s, l }: Hsl): string {
  const hue = (((h % 360) + 360) % 360) / 360;
  const sat = clamp(s, 0, 1);
  const lig = clamp(l, 0, 1);

  if (sat === 0) {
    const grey = Math.round(lig * 255);
    return '#' + toHexByte(grey) + toHexByte(grey) + toHexByte(grey);
  }

  const q = lig < 0.5 ? lig * (1 + sat) : lig + sat - lig * sat;
  const p = 2 * lig - q;
  const channel = (t: number): number => {
    let shifted = t;
    if (shifted < 0) shifted += 1;
    if (shifted > 1) shifted -= 1;
    if (shifted < 1 / 6) return p + (q - p) * 6 * shifted;
    if (shifted < 1 / 2) return q;
    if (shifted < 2 / 3) return p + (q - p) * (2 / 3 - shifted) * 6;
    return p;
  };
  return (
    '#' +
    toHexByte(Math.round(channel(hue + 1 / 3) * 255)) +
    toHexByte(Math.round(channel(hue) * 255)) +
    toHexByte(Math.round(channel(hue - 1 / 3) * 255))
  );
}

/** Shortest signed hue difference a→b in (-180, 180]. */
function hueDelta(from: number, to: number): number {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function toHexByte(byte: number): string {
  return clamp(byte, 0, 255).toString(16).padStart(2, '0');
}

export interface DerivedPalette {
  light: Record<string, string>;
  dark: Record<string, string>;
}

/**
 * Full palette from one base colour: neutrals take the base hue (with
 * the stock structure — lightness/saturation per token stay near their
 * stock values), accents replay the role relationships, and every
 * derived token (recessed surfaces, borders, shadows, tag pills, monster
 * fills, semantic aliases) is computed explicitly so the injected sheet
 * overrides ALL tokens — nothing depends on cascade recomputation.
 */
export function deriveFullPalette(baseHex: string): DerivedPalette {
  const base = hexToHsl(baseHex);

  /* ── Neutrals: base hue, stock lightness/saturation structure ── */
  const neutralHue = base.h;
  const bgSat = clamp(base.s * 0.6, 0.08, 0.45);
  const surfaceSat = clamp(base.s * 0.55, 0.08, 0.4);

  // Light mode's ceiling pulled down a touch (paper, not glow):
  const lightCream = { h: neutralHue, s: bgSat, l: 0.95 };
  const lightSurface = { h: neutralHue, s: surfaceSat, l: 0.965 };
  const lightInk = { h: neutralHue, s: 0.2, l: 0.15 };
  const lightMuted = { h: neutralHue, s: 0.14, l: 0.38 };

  // Dark keeps its darkness — but its floor is lifted off pure black:
  const darkBg = { h: neutralHue, s: 0.17, l: 0.13 };
  const darkSurface = { h: neutralHue, s: 0.2, l: 0.16 };
  const darkRoast = { h: neutralHue, s: 0.2, l: 0.1 };
  const darkInk = { h: neutralHue, s: 0.35, l: 0.9 };
  const darkMuted = { h: neutralHue, s: 0.22, l: 0.67 };

  /* ── Accents: role replay from the base (light) + stock dark lift ── */
  const accents = deriveAccentPalette(baseHex);
  const lightAccent = (token: string) => hexToHsl(accents.light[token]);
  const darkAccent = (token: string) => hexToHsl(accents.dark[token]);

  /* ── Explicit mixes (mirror the color-mix() chain in _colours.css) ── */
  const light = {
    '--color-cream-base': hslToHex(lightCream),
    '--color-surface-elevated': hslToHex(lightSurface),
    '--color-espresso-dark': hslToHex(lightInk),
    '--color-espresso-muted': hslToHex(lightMuted),
    '--color-monster-canvas': hslToHex(lightSurface),
    '--monster-ink': hslToHex(lightInk),
    '--monster-ink-soft': hslToHex(lightMuted),
    ...accents.light,

    '--color-bg-primary': hslToHex(lightCream),
    '--color-surface': hslToHex(lightSurface),
    '--color-surface-recessed': mixSrgb(hslToHex(lightInk), hslToHex(lightCream), 0.04),
    '--color-text-primary': hslToHex(lightInk),
    '--color-text-muted': hslToHex(lightMuted),
    '--color-accent-meal': accents.light['--color-sage-base'],
    '--color-accent-snack': accents.light['--color-ochre-base'],
    '--color-status-hungry': accents.light['--color-terracotta-base'],
    '--color-status-sleep': accents.light['--color-moss-sleep'],
    '--color-border-subtle': withAlpha(hslToHex(lightInk), 0.08),
    '--shadow-diffuse-sm': `0 4px 14px -2px ${withAlpha(hslToHex(lightInk), 0.06)}`,
    '--shadow-diffuse-md': `0 12px 32px -6px ${withAlpha(hslToHex(lightInk), 0.09)}`,
    '--shadow-inset-recessed':
      `inset 0 6px 16px ${withAlpha(hslToHex(lightInk), 0.08)}, ` +
      `inset 0 3px 8px ${withAlpha(hslToHex(lightInk), 0.05)}, ` +
      `inset 0 -2px 4px ${withAlpha(hslToHex(lightSurface), 0.65)}`,

    '--tag-sage-bg': mixSrgb(accents.light['--color-sage-base'], hslToHex(lightSurface), 0.14),
    '--tag-sage-fg': mixSrgb(accents.light['--color-sage-base'], hslToHex(lightInk), 0.7),
    '--tag-ochre-bg': mixSrgb(accents.light['--color-ochre-base'], hslToHex(lightSurface), 0.14),
    '--tag-ochre-fg': mixSrgb(accents.light['--color-ochre-base'], hslToHex(lightInk), 0.65),
    '--tag-rose-bg': mixSrgb(accents.light['--color-rose-clay'], hslToHex(lightSurface), 0.14),
    '--tag-rose-fg': mixSrgb(accents.light['--color-rose-clay'], hslToHex(lightInk), 0.7),
    '--tag-plum-bg': mixSrgb(accents.light['--color-plum-taupe'], hslToHex(lightSurface), 0.14),
    '--tag-plum-fg': mixSrgb(accents.light['--color-plum-taupe'], hslToHex(lightInk), 0.7),

    '--monster-fill-egg': mixSrgb(accents.light['--color-ochre-base'], hslToHex(lightSurface), 0.12),
    '--monster-fill-hatchling': mixSrgb(accents.light['--color-sage-base'], hslToHex(lightSurface), 0.14),
    '--monster-fill-scholar': mixSrgb(accents.light['--color-sage-base'], hslToHex(lightSurface), 0.18),
    '--monster-fill-graduated': mixSrgb(accents.light['--color-ochre-base'], hslToHex(lightSurface), 0.18),
    '--monster-blush': withAlpha(accents.light['--color-terracotta-base'], 0.28),
  };

  const darkCanvas = '#FFFDF9'; // creature art keeps its daylight canvas
  const dark = {
    '--color-cream-base': hslToHex(darkBg),
    '--color-surface-elevated': hslToHex(darkSurface),
    '--color-espresso-dark': hslToHex(darkInk),
    '--color-espresso-muted': hslToHex(darkMuted),
    '--color-roast-deep': hslToHex(darkRoast),
    '--color-monster-canvas': darkCanvas,
    '--monster-ink': '#2C221E',
    '--monster-ink-soft': '#6E5D55',
    ...accents.dark,

    '--color-bg-primary': hslToHex(darkBg),
    '--color-surface': hslToHex(darkSurface),
    '--color-surface-recessed': mixSrgb(hslToHex(darkRoast), hslToHex(darkBg), 0.26),
    '--color-text-primary': hslToHex(darkInk),
    '--color-text-muted': hslToHex(darkMuted),
    '--color-accent-meal': accents.dark['--color-sage-base'],
    '--color-accent-snack': accents.dark['--color-ochre-base'],
    '--color-status-hungry': accents.dark['--color-terracotta-base'],
    '--color-status-sleep': accents.dark['--color-moss-sleep'],
    '--color-border-subtle': withAlpha(hslToHex(darkInk), 0.12),
    '--shadow-diffuse-sm': `0 4px 14px -2px ${withAlpha(hslToHex(darkRoast), 0.55)}`,
    '--shadow-diffuse-md': `0 12px 32px -6px ${withAlpha(hslToHex(darkRoast), 0.65)}`,
    '--shadow-inset-recessed':
      `inset 0 6px 16px ${withAlpha(hslToHex(darkRoast), 0.45)}, ` +
      `inset 0 3px 8px ${withAlpha(hslToHex(darkRoast), 0.3)}, ` +
      `inset 0 -2px 4px ${withAlpha(hslToHex(darkSurface), 0.4)}`,

    '--tag-sage-bg': mixSrgb(accents.dark['--color-sage-base'], hslToHex(darkSurface), 0.14),
    '--tag-sage-fg': mixSrgb(accents.dark['--color-sage-base'], hslToHex(darkInk), 0.7),
    '--tag-ochre-bg': mixSrgb(accents.dark['--color-ochre-base'], hslToHex(darkSurface), 0.14),
    '--tag-ochre-fg': mixSrgb(accents.dark['--color-ochre-base'], hslToHex(darkInk), 0.65),
    '--tag-rose-bg': mixSrgb(accents.dark['--color-rose-clay'], hslToHex(darkSurface), 0.14),
    '--tag-rose-fg': mixSrgb(accents.dark['--color-rose-clay'], hslToHex(darkInk), 0.7),
    '--tag-plum-bg': mixSrgb(accents.dark['--color-plum-taupe'], hslToHex(darkSurface), 0.14),
    '--tag-plum-fg': mixSrgb(accents.dark['--color-plum-taupe'], hslToHex(darkInk), 0.7),

    '--monster-fill-egg': mixSrgb(accents.dark['--color-ochre-base'], darkCanvas, 0.12),
    '--monster-fill-hatchling': mixSrgb(accents.dark['--color-sage-base'], darkCanvas, 0.14),
    '--monster-fill-scholar': mixSrgb(accents.dark['--color-sage-base'], darkCanvas, 0.18),
    '--monster-fill-graduated': mixSrgb(accents.dark['--color-ochre-base'], darkCanvas, 0.18),
    '--monster-blush': withAlpha(accents.dark['--color-terracotta-base'], 0.28),
  };

  return { light, dark };
}

/** sRGB mix: `pct` of a into b (mirrors `color-mix(in srgb, a pct, b)`). */
export function mixSrgb(aHex: string, bHex: string, pct: number): string {
  const ar = parseInt(aHex.slice(1, 3), 16);
  const ag = parseInt(aHex.slice(3, 5), 16);
  const ab = parseInt(aHex.slice(5, 7), 16);
  const br = parseInt(bHex.slice(1, 3), 16);
  const bg = parseInt(bHex.slice(3, 5), 16);
  const bb = parseInt(bHex.slice(5, 7), 16);
  const to = (x: number, y: number) => Math.round(x * pct + y * (1 - pct));
  return '#' + toHexByte(to(ar, br)) + toHexByte(to(ag, bg)) + toHexByte(to(ab, bb));
}

/** '#RRGGBB' + alpha → 'rgba(r, g, b, a)'. */
export function withAlpha(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Derive the full accent family (light + dark) from one base colour.
 * Returns token → hex maps ready to be written into a stylesheet.
 */
export function deriveAccentPalette(baseHex: string): DerivedPalette {
  const base = hexToHsl(baseHex);
  const anchor = hexToHsl(DEFAULT_HIGHLIGHT);

  const light: Record<string, string> = {};
  const dark: Record<string, string> = {};

  for (const role of ACCENT_ROLES) {
    const stockLight = hexToHsl(role.light);
    const stockDark = hexToHsl(role.dark);

    // Role character measured against the stock anchor…
    const roleHue = hueDelta(anchor.h, stockLight.h);
    const roleSat = stockLight.s / (anchor.s || 1);
    const roleLight = stockLight.l - anchor.l;
    // …and the dark lift measured against the stock light value.
    const liftHue = hueDelta(stockLight.h, stockDark.h);
    const liftSat = stockDark.s / (stockLight.s || 1);
    const liftLight = stockDark.l - stockLight.l;

    const derivedLight: Hsl = {
      h: base.h + roleHue,
      s: clamp(base.s * roleSat, 0.04, 0.95),
      l: clamp(base.l + roleLight, 0.15, 0.85),
    };
    const derivedDark: Hsl = {
      h: derivedLight.h + liftHue,
      s: clamp(derivedLight.s * liftSat, 0.05, 0.95),
      l: clamp(derivedLight.l + liftLight, 0.2, 0.9),
    };

    light[role.token] = hslToHex(derivedLight);
    dark[role.token] = hslToHex(derivedDark);
  }

  return { light, dark };
}
