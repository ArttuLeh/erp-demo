import type { TimeScale } from '../../utils/timeScale.ts';
import { formatTime } from '../../utils/time.ts';

/**
 * timeAxis shows the time scale at the top of the schedule calendar.
 * it is a single row with the hours of the day, aligned with the assignment blocks below.
 */

export default function TimeAxis({ scale }: { scale: TimeScale }) {
  return (
    <>
      <div className="sticky left-0 z-20 border-b border-r border-slate-200 bg-white" />
      <div className="relative h-8 border-b border-slate-200">
        {scale.hours.map((m) => (
          <span
            key={m}
            className="absolute top-2 -translate-x-1/2 text-xs text-slate-500 first:translate-x-0 last:-translate-x-full"
            style={{ left: `${scale.pct(m)}%` }}
          >
            {formatTime(m)}
          </span>
        ))}
      </div>
    </>
  );
}
