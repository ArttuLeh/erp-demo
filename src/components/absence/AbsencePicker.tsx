import type { AbsenceReason } from '../../types/types.ts';
import { ABSENCES } from '../absence/absences.ts';

/**
 * option buttons for absence reasons.
 */

interface Props {
  value: AbsenceReason | undefined;
  onChange: (reason: AbsenceReason | null) => void;
}

// options: töissä / sairas / loma.
export default function AbsencePicker({ value, onChange }: Props) {
  // `null` = töissä. other options are read from the ABSENCES table.
  const options = [
    {
      reason: null,
      label: 'Töissä',
      active: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
    },
    ...(Object.keys(ABSENCES) as AbsenceReason[]).map((reason) => ({
      reason,
      label: ABSENCES[reason].label,
      active: ABSENCES[reason].badge,
    })),
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {options.map((o) => {
        const selected = (value ?? null) === o.reason;
        return (
          <button
            key={o.label}
            onClick={() => onChange(o.reason)}
            aria-pressed={selected}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-medium ring-1 transition active:scale-95 ${
              selected
                ? `${o.active} shadow-sm`
                : 'bg-white text-slate-500 ring-slate-200 hover:text-slate-800'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
