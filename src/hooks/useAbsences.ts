import { useState } from 'react';
import type { Absence, AbsenceReason, Weekday } from '../types/types.ts';

// keeps track of absences. Each employee can have at most one absence per weekday.
export function useAbsences() {
  const [absences, setAbsences] = useState<Absence[]>([]);

  // Sets the absence reason, or removes the absence if the reason is `null`.
  const setAbsence = (
    employeeId: string,
    weekday: Weekday,
    reason: AbsenceReason | null,
  ) =>
    setAbsences((list) => [
      // first remove any existing absence for the same employee and weekday
      ...list.filter(
        (a) => !(a.employeeId === employeeId && a.weekday === weekday),
      ),
      // and then add the new one, if provided.
      ...(reason ? [{ employeeId, weekday, reason }] : []),
    ]);

  return { absences, setAbsence };
}
