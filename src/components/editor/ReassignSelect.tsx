import type { Employee } from '../../types/types.ts';

/** dropdown menu for reassigning assignments */

interface Props {
  freeEmployees: Employee[];
  onSelect: (employeeId: string) => void;
  // highlight when assignment is needed to switch
  highlight?: boolean;
}

export default function ReassignSelect({
  freeEmployees,
  onSelect,
  highlight,
}: Props) {
  const none = freeEmployees.length === 0;

  return (
    <select
      value=""
      disabled={none}
      onChange={(e) => onSelect(e.target.value)}
      aria-label="Siirrä työntekijälle"
      className={`mt-2 w-full cursor-pointer rounded-md px-2 py-1.5 text-xs font-medium outline-none transition focus:ring-2 focus:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50 ${
        highlight && !none
          ? 'bg-amber-400 text-amber-950 shadow-sm hover:bg-amber-300'
          : 'border border-black/10 bg-white/60 hover:bg-white'
      }`}
    >
      <option value="" disabled>
        {none
          ? 'Ei vapaita työntekijöitä tähän aikaan'
          : `⇄ Siirrä vapaalle työntekijälle (${freeEmployees.length})`}
      </option>
      {freeEmployees.map((e) => (
        <option key={e.id} value={e.id}>
          {e.name}
        </option>
      ))}
    </select>
  );
}
