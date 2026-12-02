import type { Absence, Assignment, Employee } from '../types/types.ts';
import { findAbsence } from '../components/absence/absences.ts';

// Do two time intervals overlap? Consecutive intervals (10–12 and 12–14) do not overlap.
const overlaps = (a: Assignment, b: Assignment) =>
  a.start < b.end && b.start < a.end;

/**
 *  returns employees who can be reassigned to the given assignment. Conditions:
 *  1. not the current employee of the assignment
 *  2. the weekday is one of their workdays and they are not absent
 *  3. the assignment fits within their shift
 *  4. they do not have an overlapping assignment
 */

export function findFreeEmployees(
  assignment: Assignment,
  employees: Employee[],
  assignments: Assignment[],
  absences: Absence[],
): Employee[] {
  const { weekday, start, end } = assignment;

  return employees.filter(
    (e) =>
      e.id !== assignment.employeeId &&
      e.workdays.includes(weekday) &&
      !findAbsence(absences, e.id, weekday) &&
      e.shiftStart <= start &&
      end <= e.shiftEnd &&
      !assignments.some(
        (a) =>
          a.employeeId === e.id &&
          a.weekday === weekday &&
          overlaps(a, assignment),
      ),
  );
}
