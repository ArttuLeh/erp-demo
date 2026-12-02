/**
 * component shows a schedule calendar for employees, with tabs for weekdays and a time axis.
 * each employee has a row showing their assignments for the selected day.
 * the component is purely presentational: all data comes as props, and its only
 */
import { useState } from 'react';
import type {
  Assignment,
  Employee,
  Absence,
  Site,
  //SiteType,
  Weekday,
} from '../../types/types.ts';
import WeekdayTabs from './WeekdayTabs.tsx';
import TimeAxis from './TimeAxis.tsx';
import { createTimeScale } from '../../utils/timeScale.ts';
import EmployeeRow from './EmployeeRow.tsx';
import { findAbsence } from '../../components/absence/absences.ts';

/**
 * Palauttaa tämän päivän ISO-viikonpäivän (1 = ma ... 5 = pe), joka on
 * oletuksena valittuna välilehtenä. Lauantaina ja sunnuntaina palautetaan
 * maanantai, koska viikonlopulle ei ole välilehteä.
 *
 * `Date.getDay()` palauttaa 0 = sunnuntai ... 6 = lauantai. Lauseke
 * `(getDay() + 6) % 7 + 1` muuttaa sen ISO-numeroinniksi (1 = maanantai ... 7 = sunnuntai).
 */
function todayWeekday(): Weekday {
  const iso = ((new Date().getDay() + 6) % 7) + 1;
  return (iso <= 5 ? iso : 1) as Weekday;
}

interface Props {
  employees: Employee[];
  sites: Site[];
  assignments: Assignment[];
  absences: Absence[];
}

export default function ScheduleCalendar({
  employees,
  sites,
  assignments,
  absences,
}: Props) {
  // Valittu viikonpäivä. useState saa funktion (lazy initializer), joten
  // todayWeekday() suoritetaan vain ensimmäisellä renderöinnillä.
  const [weekday, setWeekday] = useState<Weekday>(todayWeekday);

  // Hakutaulu kohteiden hakemiseen id:n perusteella vuoropalkkeja piirrettäessä.
  // Lista on pieni, joten sen luominen joka renderöinnillä on kevyttä eikä
  // muistiinpanoa (memoization) tarvita.
  const siteById = new Map(sites.map((s) => [s.id, s]));

  // Vain valitun päivän vuorot
  const dayAssignments = assignments.filter((a) => a.weekday === weekday);

  const scale = createTimeScale(employees);
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* header row: selected day name + weekday tabs */}
      <WeekdayTabs weekday={weekday} setWeekday={setWeekday} />
      {employees.length === 0 ? (
        <p className="px-4 py-6 text-sm text-slate-500">
          Ei näytettäviä työntekijöitä.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <div className="grid min-w-[900px] grid-cols-[11rem_1fr]">
            {/* time scale axis header row */}
            <TimeAxis scale={scale} />
            {/* one row for each employee */}
            {employees.map((emp) => (
              <EmployeeRow
                key={emp.id}
                scale={scale}
                employee={emp}
                assignments={dayAssignments
                  .filter((a) => a.employeeId === emp.id)
                  .sort((a, b) => a.start - b.start)}
                siteById={siteById}
                weekday={weekday}
                absence={findAbsence(absences, emp.id, weekday)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
