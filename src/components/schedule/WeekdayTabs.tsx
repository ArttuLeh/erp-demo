import type { Weekday } from '../../types/types.ts';

/**
 *  * Selectable weekdays for the header tabs using ISO numbering
 * (1 = Monday). `short` is the tab label and `long` is the selected day's heading.
 */
const WEEKDAYS: { day: Weekday; short: string; long: string }[] = [
  { day: 1, short: 'Ma', long: 'Maanantai' },
  { day: 2, short: 'Ti', long: 'Tiistai' },
  { day: 3, short: 'Ke', long: 'Keskiviikko' },
  { day: 4, short: 'To', long: 'Torstai' },
  { day: 5, short: 'Pe', long: 'Perjantai' },
];

export default function WeekdayTabs({
  weekday,
  setWeekday,
}: {
  weekday: Weekday;
  setWeekday: (day: Weekday) => void;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
      <h2 className="text-lg font-semibold text-slate-800">
        {WEEKDAYS.find((w) => w.day === weekday)?.long}
      </h2>
      <div className="flex gap-1" role="tablist" aria-label="Viikonpäivä">
        {WEEKDAYS.map((w) => (
          <button
            key={w.day}
            role="tab"
            aria-selected={w.day === weekday}
            onClick={() => setWeekday(w.day)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              w.day === weekday
                ? 'bg-slate-800 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {w.short}
          </button>
        ))}
      </div>
    </header>
  );
}
