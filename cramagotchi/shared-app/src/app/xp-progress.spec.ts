import { xpProgressFor } from './services/monster-store.service';

/**
 * The XP-bar math (xpProgressFor) is the single implementation shared by
 * the store and every test mock — these specs pin the tiered progress
 * semantics: progress is measured within the current evolution window,
 * never as a fraction of the 300-XP total.
 */
describe('xpProgressFor', () => {
  it('measures progress within the EGG window (0–50)', () => {
    expect(xpProgressFor(0)).toEqual({ current: 0, next: 50, percent: 0 });
    expect(xpProgressFor(25)).toEqual({ current: 25, next: 50, percent: 50 });
  });

  it('measures progress within the HATCHLING window (50–150)', () => {
    // 100 XP is halfway to 150 — not two-thirds of the way to 300.
    expect(xpProgressFor(100)).toEqual({ current: 100, next: 150, percent: 50 });
    expect(xpProgressFor(149)).toEqual({ current: 149, next: 150, percent: 99 });
  });

  it('measures progress within the SCHOLAR window (150–300)', () => {
    expect(xpProgressFor(225)).toEqual({ current: 225, next: 300, percent: 50 });
  });

  it('maxes out at the final window with percent 100', () => {
    expect(xpProgressFor(300)).toEqual({ current: 300, next: 300, percent: 100 });
    expect(xpProgressFor(999)).toEqual({ current: 999, next: 300, percent: 100 });
  });
});
