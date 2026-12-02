import type { Minutes } from '../../types/types.ts';
import { formatTime, parseTime } from '../../utils/time.ts';

/**
 * TimeField handles time values in minutes since midnight.
 */

interface Props {
  value: Minutes;
  onChange: (value: Minutes) => void;
  invalid?: boolean;
  label: string;
}

export default function TimeField({ value, onChange, invalid, label }: Props) {
  return (
    <input
      type="time"
      // step=900 means 15-minute increments
      step={900}
      aria-label={label}
      value={formatTime(value).padStart(5, '0')}
      // Empty field is ignored, so that the shift does not get an invalid time.
      onChange={(e) => e.target.value && onChange(parseTime(e.target.value))}
      className={`rounded-md border bg-white/80 px-2 py-1 text-sm tabular-nums outline-none focus:ring-2 focus:ring-slate-400 ${
        invalid ? 'border-red-400 text-red-700' : 'border-black/10'
      }`}
    />
  );
}
