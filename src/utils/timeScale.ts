import type { Employee, Minutes } from '../types/types.ts';

export interface TimeScale {
  start: Minutes;
  end: Minutes;
  hours: Minutes[];
  pct: (m: Minutes) => number;
}
export function createTimeScale(employees: Employee[]): TimeScale {
  const start =
    Math.floor(Math.min(...employees.map((e) => e.shiftStart)) / 60) * 60;
  const end =
    Math.ceil(Math.max(...employees.map((e) => e.shiftEnd)) / 60) * 60;

  const span = Math.max(end - start, 60);

  const hours: Minutes[] = [];
  for (let m = start; m <= end; m += 60) hours.push(m);

  const ptc = (m: Minutes) => ((m - start) / span) * 100;

  return { start, end, hours, pct: ptc };
}
