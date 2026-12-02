import type { Absence, AbsenceReason, Weekday } from '../../types/types.ts';

/**
 * reason, label and colors for each absence. all components read their appearance from here.
 */

export const ABSENCES: Record<
  AbsenceReason,
  { label: string; badge: string; overlay: string }
> = {
  sick: {
    label: 'Sairas',
    badge: 'bg-rose-100 text-rose-700 ring-rose-200',
    overlay: 'bg-rose-50/80',
  },
  holiday: {
    label: 'Loma',
    badge: 'bg-sky-100 text-sky-700 ring-sky-200',
    overlay: 'bg-sky-50/80',
  },
};

// Returns the absence reason for an employee on a given day, or undefined if they are at work.
export function findAbsence(
  absences: Absence[],
  employeeId: string,
  weekday: Weekday,
): AbsenceReason | undefined {
  return absences.find(
    (a) => a.employeeId === employeeId && a.weekday === weekday,
  )?.reason;
}
