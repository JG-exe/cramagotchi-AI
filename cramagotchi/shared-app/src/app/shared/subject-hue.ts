/**
 * Deterministically maps a subject tag to a hue (0-359).
 * Same tag always yields the same colour; different tags usually differ.
 */
export function subjectHue(subjectTag: string): number {
  let hash = 0;
  for (let i = 0; i < subjectTag.length; i++) {
    hash = (hash * 31 + subjectTag.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 360;
}
