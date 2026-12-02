import type { AbsenceReason } from '../../types/types.ts';
import { ABSENCES } from './absences.ts';

export default function AbsenceBadge({ reason }: { reason: AbsenceReason }) {
  const { label, badge } = ABSENCES[reason];
  return (
    <span
      className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${badge}`}
    >
      {label}
    </span>
  );
}
