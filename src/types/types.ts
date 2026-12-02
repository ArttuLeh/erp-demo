/** Minutes from midnight, e.g. 8:30 = 510. */
export type Minutes = number;

/** 1 = Monday ... 7 = Sunday (ISO weekday). */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Employee {
  id: string;
  name: string;
  workdays: Weekday[];
  shiftStart: Minutes;
  shiftEnd: Minutes;
}

export type SiteType =
  | 'toimisto'
  | 'porraskäytävä'
  | 'päiväkoti'
  | 'koulu'
  | 'terveydenhuolto'
  | 'ravintola'
  | 'liikunta'
  | 'liiketila'
  | 'teollisuus'
  | 'julkinen';

export interface Site {
  id: string;
  name: string;
  address: string;
  type: SiteType;
}

export interface Assignment {
  id: string;
  employeeId: string;
  siteId: string;
  weekday: Weekday;
  start: Minutes;
  end: Minutes;
  notes?: string;
}

export type AbsenceReason = 'sick' | 'holiday';

export interface Absence {
  employeeId: string;
  weekday: Weekday;
  reason: AbsenceReason;
}
