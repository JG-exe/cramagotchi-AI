import { describe, it, expect } from 'vitest';
import { addMonths, monthGrid, monthLabel } from './month-grid';

describe('month grid', () => {
  it('pads to full Monday-first weeks with the neighbouring months', () => {
    const grid = monthGrid(2026, 11); // 1 December 2026 is a Tuesday
    expect(grid.length).toBe(35);
    expect(grid[0]).toEqual({ day: 30, iso: null });
    expect(grid[1]).toEqual({ day: 1, iso: '2026-12-01' });
    expect(grid[31]).toEqual({ day: 31, iso: '2026-12-31' });
    expect(grid[34]).toEqual({ day: 3, iso: null });
  });

  it('adds no filler to a month that fills whole weeks, and knows leap years', () => {
    expect(monthGrid(2027, 1).length).toBe(28); // Monday 1 to Sunday 28 February
    expect(monthGrid(2028, 1).some(d => d.iso === '2028-02-29')).toBe(true);
  });

  it('rolls over year boundaries in both directions', () => {
    expect(addMonths(2026, 11, 1)).toEqual({ year: 2027, month: 0 });
    expect(addMonths(2026, 0, -1)).toEqual({ year: 2025, month: 11 });
    expect(monthLabel(2026, 11)).toBe('December 2026');
  });
});
