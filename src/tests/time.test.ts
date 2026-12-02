import { describe, it, expect } from 'vitest';
import { parseTime, formatTime } from '../utils/time.ts';

describe('parseTime', () => {
  it('converts "hh:mm" to minutes since midnight', () => {
    expect(parseTime('8:30')).toBe(510);
    expect(parseTime('16:00')).toBe(960);
  });

  it('accepts leading zeroes', () => {
    expect(parseTime('08:05')).toBe(485);
  });

  it('treats missing minutes as zero', () => {
    expect(parseTime('9')).toBe(540);
  });

  it('handles midnight', () => {
    expect(parseTime('0:00')).toBe(0);
  });
});

describe('formatTime', () => {
  it('formats minutes without a leading zero on the hour', () => {
    expect(formatTime(510)).toBe('8:30');
    expect(formatTime(960)).toBe('16:00');
  });

  it('always pads minutes to two digits', () => {
    expect(formatTime(485)).toBe('8:05');
  });

  it('handles midnight', () => {
    expect(formatTime(0)).toBe('0:00');
  });

  it('is the inverse of parseTime', () => {
    // Formatting and parsing back should give the original value.
    for (const value of [0, 59, 510, 725, 1439]) {
      expect(parseTime(formatTime(value))).toBe(value);
    }
  });
});
