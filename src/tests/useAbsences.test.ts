// @vitest-environment jsdom
// React hooks need a browser-like environment, so this file runs in jsdom.

import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAbsences } from '../hooks/useAbsences.ts';

describe('useAbsences', () => {
  it('starts with no absences', () => {
    const { result } = renderHook(() => useAbsences());

    expect(result.current.absences).toEqual([]);
  });

  it('adds an absence', () => {
    const { result } = renderHook(() => useAbsences());

    // act() makes React apply the state update before we check the result.
    act(() => result.current.setAbsence('e1', 1, 'sick'));

    expect(result.current.absences).toEqual([
      { employeeId: 'e1', weekday: 1, reason: 'sick' },
    ]);
  });

  it('replaces the reason when the same employee and day are set again', () => {
    const { result } = renderHook(() => useAbsences());

    act(() => result.current.setAbsence('e1', 1, 'sick'));
    act(() => result.current.setAbsence('e1', 1, 'holiday'));

    // Only one absence per employee and day: the new reason replaces the old one.
    expect(result.current.absences).toEqual([
      { employeeId: 'e1', weekday: 1, reason: 'holiday' },
    ]);
  });

  it('removes the absence when the reason is null', () => {
    const { result } = renderHook(() => useAbsences());

    act(() => result.current.setAbsence('e1', 1, 'sick'));
    act(() => result.current.setAbsence('e1', 1, null));

    expect(result.current.absences).toEqual([]);
  });

  it('keeps absences of other employees and other days', () => {
    const { result } = renderHook(() => useAbsences());

    act(() => result.current.setAbsence('e1', 1, 'sick')); // same employee, other day
    act(() => result.current.setAbsence('e2', 2, 'sick')); // other employee, same day
    act(() => result.current.setAbsence('e1', 2, 'holiday'));
    act(() => result.current.setAbsence('e1', 2, null)); // remove only e1 on Tuesday

    expect(result.current.absences).toEqual([
      { employeeId: 'e1', weekday: 1, reason: 'sick' },
      { employeeId: 'e2', weekday: 2, reason: 'sick' },
    ]);
  });
});
