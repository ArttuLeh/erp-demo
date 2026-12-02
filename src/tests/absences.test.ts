import { describe, it, expect } from 'vitest';
import { findAbsence } from '../components/absence/absences.ts';
import type { Absence } from '../types/types.ts';

// Test data: e1 is sick on Monday, e2 is on holiday on Tuesday.
const absences: Absence[] = [
  { employeeId: 'e1', weekday: 1, reason: 'sick' },
  { employeeId: 'e2', weekday: 2, reason: 'holiday' },
];

describe('findAbsence', () => {
  it('returns the reason when the employee is absent that day', () => {
    expect(findAbsence(absences, 'e1', 1)).toBe('sick');
    expect(findAbsence(absences, 'e2', 2)).toBe('holiday');
  });

  it('returns undefined when the employee is absent on another day', () => {
    expect(findAbsence(absences, 'e1', 2)).toBeUndefined();
  });

  it('returns undefined for an employee with no absences', () => {
    expect(findAbsence(absences, 'e3', 1)).toBeUndefined();
  });

  it('returns undefined for an empty list', () => {
    expect(findAbsence([], 'e1', 1)).toBeUndefined();
  });
});
