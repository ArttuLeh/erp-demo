import { describe, it, expect } from 'vitest';
import { createTimeScale } from '../utils/timeScale.ts';
import type { Employee } from '../types/types.ts';

// Helper: creates an employee with the given shift; other fields don't matter here.
const employee = (shiftStart: number, shiftEnd: number): Employee => ({
  id: `${shiftStart}-${shiftEnd}`,
  name: 'Test',
  workdays: [1],
  shiftStart,
  shiftEnd,
});

describe('createTimeScale', () => {
  it('spans from the earliest shift start to the latest shift end', () => {
    // 7:00–15:00 and 9:00–17:00 -> scale 7:00–17:00
    const scale = createTimeScale([employee(420, 900), employee(540, 1020)]);
    expect(scale.start).toBe(420);
    expect(scale.end).toBe(1020);
  });

  it('rounds start down and end up to full hours', () => {
    // 7:30–15:15 -> scale 7:00–16:00
    const scale = createTimeScale([employee(450, 915)]);
    expect(scale.start).toBe(420);
    expect(scale.end).toBe(960);
  });

  it('lists every full hour, including both ends', () => {
    // 8:00–11:00 -> 8, 9, 10, 11
    const scale = createTimeScale([employee(480, 660)]);
    expect(scale.hours).toEqual([480, 540, 600, 660]);
  });

  it('pct maps times to percentages of the scale width', () => {
    // 8:00–12:00 is a 4 hour span
    const { pct } = createTimeScale([employee(480, 720)]);
    expect(pct(480)).toBe(0); // start
    expect(pct(600)).toBe(50); // 10:00 is halfway
    expect(pct(720)).toBe(100); // end
  });

  it('uses at least a one hour span to avoid division by zero', () => {
    // Start and end are the same full hour -> span would be 0
    const { pct } = createTimeScale([employee(480, 480)]);
    expect(pct(510)).toBe(50); // 30 min of a 60 min span
  });
});
