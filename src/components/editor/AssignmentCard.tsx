import type { Assignment, Employee, Site } from '../../types/types.ts';
import { SITE_COLORS, FALLBACK_COLOR } from '../../utils/siteColors.ts';
import TimeField from './TimeField.tsx';
import ReassignSelect from './ReassignSelect.tsx';

/**
 * assignments edit card: site, start/end time, notes, remove button.
 * card does not know anything about the assignment list.
 * It just reports up what changed (onChange) or that it should be removed (onRemove).
 *
 */

interface Props {
  assignment: Assignment;
  freeEmployees: Employee[];
  sites: Site[];
  onChange: (changes: Partial<Assignment>) => void;
  onRemove: () => void;
  dimmed?: boolean;
}

export default function AssignmentCard({
  assignment,
  freeEmployees,
  sites,
  onChange,
  onRemove,
  dimmed,
}: Props) {
  const site = sites.find((s) => s.id === assignment.siteId);
  const color = site ? SITE_COLORS[site.type] : FALLBACK_COLOR;
  const invalid = assignment.end <= assignment.start;

  return (
    <li
      className={`rounded-lg border-l-4 p-3 shadow-sm ${color} ${dimmed ? 'opacity-50 hover:opacity-100' : ''}`}
    >
      {/* site + remove button */}
      <div className="flex items-center gap-2">
        <select
          value={assignment.siteId}
          onChange={(e) => onChange({ siteId: e.target.value })}
          aria-label="Kohde"
          className="min-w-0 flex-1 rounded-md border border-black/10 bg-white/80 px-2 py-1 text-sm font-semibold outline-none focus:ring-2 focus:ring-slate-400"
        >
          {sites.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <button
          onClick={onRemove}
          aria-label="Poista työkohde"
          title="Poista"
          className="grid size-7 place-items-center rounded-md opacity-60 transition hover:bg-white hover:text-red-600 hover:opacity-100"
        >
          ✕
        </button>
      </div>

      {site && <p className="mt-1 text-xs opacity-70">{site.address}</p>}

      {/* start and end times */}
      <div className="mt-2 flex items-center gap-2">
        <TimeField
          label="Alkaa"
          value={assignment.start}
          onChange={(start) => onChange({ start })}
          invalid={invalid}
        />
        <span className="opacity-60">–</span>
        <TimeField
          label="Päättyy"
          value={assignment.end}
          onChange={(end) => onChange({ end })}
          invalid={invalid}
        />
      </div>
      {invalid && (
        <p className="mt-1 text-xs font-medium text-red-600">
          Loppuajan pitää olla alkuajan jälkeen.
        </p>
      )}

      {/* notes */}
      <input
        value={assignment.notes ?? ''}
        onChange={(e) => onChange({ notes: e.target.value })}
        placeholder="Lisätiedot, esim. avainohjeet"
        className="mt-2 w-full rounded-md border border-black/10 bg-white/60 px-2 py-1 text-xs outline-none placeholder:text-current placeholder:opacity-50 focus:bg-white focus:ring-2 focus:ring-slate-400"
      />
      {/* move to another employee */}
      <ReassignSelect
        freeEmployees={freeEmployees}
        onSelect={(employeeId) => onChange({ employeeId })}
        highlight={dimmed}
      />
    </li>
  );
}
