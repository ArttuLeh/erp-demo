import type { Weekday } from '../../types/types.ts';

/** Weekday picker: active day "pops" out in white. */

const DAYS: { day: Weekday; label: string }[] = [
  { day: 1, label: 'Ma' },
  { day: 2, label: 'Ti' },
  { day: 3, label: 'Ke' },
  { day: 4, label: 'To' },
  { day: 5, label: 'Pe' },
];

interface Props {
  value: Weekday;
  onChange: (day: Weekday) => void;
}

export default function DayPicker({ value, onChange }: Props) {
  return (
    <div className="grid grid-cols-5 gap-1 rounded-lg bg-slate-100 p-1">
      {DAYS.map(({ day, label }) => (
        <button
          key={day}
          onClick={() => onChange(day)}
          aria-pressed={day === value}
          className={`rounded-md py-1.5 text-sm font-medium transition-all ${
            day === value
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
