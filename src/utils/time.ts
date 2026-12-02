import type { Minutes } from '../types/types.ts';

export function parseTime(text: string): Minutes {
  const [h, m = '0'] = text.split(':');
  return Number(h) * 60 + Number(m);
}

/**
 * shapes minutes since midnight into a Finnish time string without leading zeroes,
 * e.g. 510 -> "8:30", 960 -> "16:00".
 */
export function formatTime(value: Minutes): string {
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`;
}
