import { useState } from 'react';
import type {
  Absence,
  AbsenceReason,
  Assignment,
  Employee,
  Site,
  Weekday,
} from '../../types/types.ts';
import DayPicker from './DayPicker.tsx';
import AssignmentCard from './AssignmentCard.tsx';
import { ABSENCES, findAbsence } from '../absence/absences.ts';
import AbsencePicker from '../absence/AbsencePicker.tsx';
import { findFreeEmployees } from '../../utils/availability.ts';

/**
 * panel for editing work assignments. the user selects an employee and a weekday,
 * and the panel lists their assignments as editable cards.
 * changes are applied directly to the shared state, so the calendar updates immediately.
 */
/* panel have two local states: selected employee and selected weekday. the actual data comes as props.
 * a new assignment is placed at a reasonable location: at the end of the day or at the start of a work shift.
 */

interface Props {
  employees: Employee[];
  sites: Site[];
  assignments: Assignment[];
  absences: Absence[];
  onSetAbsence: (
    employeeId: string,
    weekday: Weekday,
    reason: AbsenceReason | null,
  ) => void;
  onUpdate: (id: string, changes: Partial<Assignment>) => void;
  onAdd: (assignment: Omit<Assignment, 'id'>) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}

function todayWeekday(): Weekday {
  const iso = ((new Date().getDay() + 6) % 7) + 1;
  return (iso <= 5 ? iso : 1) as Weekday;
}

export default function AssignmentEditor({
  employees,
  sites,
  assignments,
  absences,
  onSetAbsence,
  onUpdate,
  onAdd,
  onRemove,
  onClose,
}: Props) {
  const [employeeId, setEmployeeId] = useState(employees[0]?.id ?? '');
  const [weekday, setWeekday] = useState<Weekday>(todayWeekday());

  // employee data: {id, name, shiftStart, shiftEnd, workdays[]}
  const employee = employees.find((e) => e.id === employeeId);

  // absence for the selected employee if any
  const absence = findAbsence(absences, employeeId, weekday);

  // assignments for the selected employee, sorted by start time
  const list = assignments
    .filter((a) => a.employeeId === employeeId && a.weekday === weekday)
    .sort((a, b) => a.start - b.start);

  // calculate total hours for the selected employee to display in the footer
  const hours =
    list.reduce((sum, a) => sum + Math.max(a.end - a.start, 0), 0) / 60;

  // new assignment is set automatically starts at the end of the last one and lasts one hour.
  const addNew = () => {
    const start = list.at(-1)?.end ?? employee?.shiftStart ?? 8 * 60;
    onAdd({
      employeeId,
      weekday,
      siteId: sites[0]?.id ?? '',
      start,
      end: start + 60,
    });
  };

  return (
    <aside className="flex w-full animate-slide-in flex-col rounded-xl border border-slate-200 bg-white shadow-lg lg:w-96 lg:shrink-0">
      <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <h2 className="text-lg font-semibold text-slate-800">Työkohteet</h2>
        <button
          onClick={onClose}
          aria-label="Sulje"
          className="grid size-8 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
        >
          ✕
        </button>
      </header>

      {/* options: employee and weekday */}
      <div className="space-y-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <select
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          aria-label="Työntekijä"
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 outline-none focus:ring-2 focus:ring-slate-400"
        >
          {employees.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>
        <DayPicker value={weekday} onChange={setWeekday} />
        <AbsencePicker
          value={absence}
          onChange={(reason) => onSetAbsence(employeeId, weekday, reason)}
        />
      </div>

      {/* Note: absent employees assignments need a substitute. */}
      {absence && list.length > 0 && (
        <p className="mx-4 mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-amber-200">
          {ABSENCES[absence].label}. {employee?.name} on poissa –{' '}
          <strong>{list.length} työkohdetta</strong> tarvitsee sijaisen.
        </p>
      )}

      {/* assignments list */}
      <ul className="max-h-[60vh] flex-1 space-y-2 overflow-y-auto p-4">
        {list.length === 0 && (
          <li className="rounded-lg border-2 border-dashed border-slate-200 py-6 text-center text-sm text-slate-400">
            Ei työkohteita tälle päivälle
          </li>
        )}
        {list.map((a) => (
          <AssignmentCard
            key={a.id}
            assignment={a}
            sites={sites}
            onChange={(changes) => onUpdate(a.id, changes)}
            onRemove={() => onRemove(a.id)}
            dimmed={!!absence}
            freeEmployees={findFreeEmployees(
              a,
              employees,
              assignments,
              absences,
            )}
          />
        ))}
      </ul>

      {/* footer: new assignment button and daily hours */}
      <footer className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3">
        <span className="text-sm text-slate-500">
          Yhteensä{' '}
          <strong className="text-slate-800">
            {hours.toLocaleString('fi-FI', { maximumFractionDigits: 1 })} h
          </strong>
        </span>
        <button
          className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700 active:scale-95"
          onClick={onClose}
        >
          Tallenna
        </button>
        <button
          onClick={addNew}
          className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-700 active:scale-95"
        >
          + Lisää työkohde
        </button>
      </footer>
    </aside>
  );
}
