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
 * Everything downstream (tag pills, monster fills, XP bar, status
 * colours, focus rings) already color-mix()es from these six accent
 * tokens in CSS, so overriding the six tokens is enough.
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
