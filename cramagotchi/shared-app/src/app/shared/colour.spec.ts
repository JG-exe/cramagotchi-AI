import { deriveAccentPalette, hexToHsl, hslToHex, ACCENT_ROLES, DEFAULT_HIGHLIGHT } from './colour';

/**
 * Pure colour math contract:
 * - hexToHsl/hslToHex round-trip;
 * - deriving from the default highlight reproduces the stock palette
 *   (the whole point of measuring role offsets against it);
 * - any other base produces a full family: all six accents per theme;
 * - dark values sit on the same hues but lifted (the dark-mode lift);
 * - degenerate inputs clamp instead of NaN-ing.
 */
describe('colour math', () => {
  it('round-trips hex → hsl → hex', () => {
    for (const hex of ['#6E9E7B', '#D69749', '#221A15', '#FFFDF9', '#000000']) {
      const hsl = hexToHsl(hex);
      expect(hslToHex(hsl).toUpperCase()).toBe(hex.toUpperCase());
    }
  });

  it('deriving from the default highlight reproduces the stock light palette', () => {
    const { light } = deriveAccentPalette(DEFAULT_HIGHLIGHT);

    for (const role of ACCENT_ROLES) {
      expect(light[role.token]?.toUpperCase()).toBe(role.light.toUpperCase());
    }
  });

  it('deriving from the default highlight reproduces the stock dark palette', () => {
    const { dark } = deriveAccentPalette(DEFAULT_HIGHLIGHT);

    for (const role of ACCENT_ROLES) {
      // hsl round-trip may drift a single step per channel — allow ±2/255
      const derived = lightnessChannels(dark[role.token]);
      const stock = lightnessChannels(role.dark);
      for (let i = 0; i < 3; i++) {
        expect(Math.abs(derived[i] - stock[i])).toBeLessThanOrEqual(2);
      }
    }
  });

  it('produces all six accents for an arbitrary base in both themes', () => {
    const { light, dark } = deriveAccentPalette('#D97757'); // terracotta as base

    expect(Object.keys(light)).toHaveLength(ACCENT_ROLES.length);
    expect(Object.keys(dark)).toHaveLength(ACCENT_ROLES.length);
    // sage slot now carries the picked hue family — same hue as the base
    const baseHue = hexToHsl('#D97757').h;
    const sageHue = hexToHsl(light['--color-sage-base']).h;
    expect(Math.abs(sageHue - baseHue)).toBeLessThanOrEqual(1);
    // dark accent is a lift of the derived light accent
    const sageLight = hexToHsl(light['--color-sage-base']);
    const sageDark = hexToHsl(dark['--color-sage-base']);
    expect(sageDark.l).toBeGreaterThan(sageLight.l);
  });

  it('keeps muted roles muted for a saturated base (character preservation)', () => {
    const { light } = deriveAccentPalette('#C97B7D');
    const plum = hexToHsl(light['--color-plum-taupe']);
    const terracotta = hexToHsl(light['--color-terracotta-base']);

    expect(plum.s).toBeLessThan(terracotta.s);
  });

  it('clamps degenerate inputs instead of producing NaN', () => {
    const { light } = deriveAccentPalette('#000000');
    for (const role of ACCENT_ROLES) {
      expect(light[role.token]).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });
});

/** '#RRGGBB' → [r, g, b]. */
function lightnessChannels(hex: string | undefined): number[] {
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return [-99, -99, -99];
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}
