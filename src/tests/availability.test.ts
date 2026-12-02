import { describe, it, expect } from 'vitest';
import { findFreeEmployees } from '../utils/availability.ts';
import type { Absence, Assignment, Employee } from '../types/types.ts';

// Helper: creates an employee working Mon–Fri 8:00–16:00 by default.
const employee = (id: string, changes: Partial<Employee> = {}): Employee => ({
  id,
  name: id,
  workdays: [1, 2, 3, 4, 5],
  shiftStart: 480, // 8:00
  shiftEnd: 960, // 16:00
  ...changes,
});

// Helper: creates a Monday assignment for the given employee and time.
const assignment = (
  id: string,
  employeeId: string,
  start: number,
  end: number,
): Assignment => ({ id, employeeId, siteId: 's1', weekday: 1, start, end });

// The assignment we try to reassign: e1's Monday 10:00–12:00.
const target = assignment('a1', 'e1', 600, 720);

// Small helper that returns only the ids, so expectations are easy to read.
const freeIds = (
  employees: Employee[],
  assignments: Assignment[] = [target],
  absences: Absence[] = [],
) =>
  findFreeEmployees(target, employees, assignments, absences).map((e) => e.id);

describe('findFreeEmployees', () => {
  it('returns available employees', () => {
    expect(freeIds([employee('e2'), employee('e3')])).toEqual(['e2', 'e3']);
  });

  it('excludes the current employee of the assignment', () => {
    expect(freeIds([employee('e1'), employee('e2')])).toEqual(['e2']);
  });

  it('excludes employees who do not work on that weekday', () => {
    const e2 = employee('e2', { workdays: [2, 3] }); // no Monday
    expect(freeIds([e2])).toEqual([]);
  });

  it('excludes employees who are absent that day', () => {
    const absences: Absence[] = [
      { employeeId: 'e2', weekday: 1, reason: 'sick' },
    ];
    expect(freeIds([employee('e2')], [target], absences)).toEqual([]);
  });

  it('includes employees who are absent on a different day', () => {
    const absences: Absence[] = [
      { employeeId: 'e2', weekday: 3, reason: 'holiday' },
    ];
    expect(freeIds([employee('e2')], [target], absences)).toEqual(['e2']);
  });

  it('excludes employees whose shift does not cover the assignment', () => {
    const startsLate = employee('e2', { shiftStart: 660 }); // starts 11:00
    const endsEarly = employee('e3', { shiftEnd: 660 }); // ends 11:00
    expect(freeIds([startsLate, endsEarly])).toEqual([]);
  });

  it('includes employees whose shift exactly matches the assignment', () => {
    const exact = employee('e2', { shiftStart: 600, shiftEnd: 720 });
    expect(freeIds([exact])).toEqual(['e2']);
  });

  it('excludes employees with an overlapping assignment', () => {
    const busy = assignment('a2', 'e2', 660, 780); // 11:00–13:00
    expect(freeIds([employee('e2')], [target, busy])).toEqual([]);
  });

  it('includes employees whose assignment ends exactly when this one starts', () => {
    const before = assignment('a2', 'e2', 480, 600); // 8:00–10:00
    const after = assignment('a3', 'e2', 720, 840); // 12:00–14:00
    expect(freeIds([employee('e2')], [target, before, after])).toEqual(['e2']);
  });

  it('ignores assignments on other weekdays', () => {
    const otherDay = {
      ...assignment('a2', 'e2', 600, 720),
      weekday: 2 as const,
    };
    expect(freeIds([employee('e2')], [target, otherDay])).toEqual(['e2']);
  });
});
