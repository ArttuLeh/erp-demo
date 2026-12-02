import type { AbsenceReason } from '../../types/types.ts';
import { ABSENCES } from './absences.ts';
import AbsenceBadge from './AbsenceBadge.tsx';

/**
 * striped layer over the entire timeline. shifts appear faintly beneath it
 * so can see which shifts need a substitute.
 */
export default function AbsenceOverlay({ reason }: { reason: AbsenceReason }) {
  return (
    <div
      className={`absolute inset-0 z-[5] grid place-items-center ${ABSENCES[reason].overlay}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, transparent 0 10px, rgb(0 0 0 / 0.04) 10px 20px)',
      }}
    >
      <AbsenceBadge reason={reason} />
    </div>
  );
}
