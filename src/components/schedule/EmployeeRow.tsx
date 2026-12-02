import type {
  Assignment,
  Employee,
  Site,
  AbsenceReason,
  Weekday,
} from '../../types/types';
import type { TimeScale } from '../../utils/timeScale.ts';
import AssignmentBlock from './AssignmentBlock.tsx';
import { formatTime } from '../../utils/time.ts';
import AbsenceBadge from '../absence/AbsenceBadge.tsx';
import AbsenceOverlay from '../absence/AbsenceOverlay.tsx';

/**
 * employee row in the schedule. each employee has one row, which shows their assignments for the selected day.
 */

interface Props {
  employee: Employee;
  assignments: Assignment[];
  siteById: Map<string, Site>;
  scale: TimeScale;
  weekday: Weekday;
  absence: AbsenceReason | undefined;
}

export default function EmployeeRow({
  employee,
  assignments,
  siteById,
  scale,
  weekday,
  absence,
}: Props) {
  // is the selected weekday one of the employee's normal workdays?
  const worksToday = employee.workdays.includes(weekday);
  // the total booked minutes for the day; invalid (negative) intervals do not reduce the sum.
  const booked = assignments.reduce(
    (sum, a) => sum + Math.max(a.end - a.start, 0),
    0,
  );
  // finish desimal comma, at most 1 decimal, e.g. "7,5".
  const bookedHours = (booked / 60).toLocaleString('fi-FI', {
    maximumFractionDigits: 1,
  });

  return (
    <>
      {/* one row for each employee */}
      <div className="contents">
        {/* left side: employee details (stays in place during horizontal scrolling) */}
        <div className="sticky left-0 z-10 flex flex-col justify-center border-b border-r border-slate-200 bg-white px-4 py-3">
          <span className="font-medium text-slate-800">{employee.name}</span>
          {absence ? (
            <AbsenceBadge reason={absence} />
          ) : worksToday ? (
            <span className="text-xs text-slate-500">
              {formatTime(employee.shiftStart)}–{formatTime(employee.shiftEnd)}{' '}
              · {bookedHours} h
            </span>
          ) : (
            <span
              className={`text-xs ${booked > 0 ? 'text-red-600' : 'text-slate-500'}`}
            >
              Vapaapäivä{booked > 0 && ` · ${bookedHours} h`}
            </span>
          )}
        </div>

        {/* right side: employee's time line */}
        <div className="relative h-20 overflow-hidden border-b border-slate-200 bg-slate-50">
          {worksToday && (
            <div
              className="absolute inset-y-0 bg-white"
              style={{
                left: `${scale.pct(employee.shiftStart)}%`,
                width: `${scale.pct(employee.shiftEnd) - scale.pct(employee.shiftStart)}%`,
              }}
            />
          )}

          {/* lines for vertical hour markers, aligned with the time labels in the header row. */}
          {scale.hours.map((m) => (
            <div
              key={m}
              className="absolute inset-y-0 border-l border-slate-200"
              style={{ left: `${scale.pct(m)}%` }}
            />
          ))}

          {/* assignment blocks: one for each assignment. */}
          {assignments.map((a) => (
            <AssignmentBlock
              key={a.id}
              assignment={a}
              site={siteById.get(a.siteId)}
              scale={scale}
            />
          ))}
          {/* an overlay for absence periods on top of assignment blocks. */}
          {absence && <AbsenceOverlay reason={absence} />}
        </div>
      </div>
    </>
  );
}
