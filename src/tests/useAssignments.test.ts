// @vitest-environment jsdom
// React hooks need a browser-like environment, so this file runs in jsdom.

import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAssignments } from '../hooks/useAssignments.ts';
import type { Assignment } from '../types/types.ts';

// Two assignments the list starts with, both for e1 on Monday.
const first: Assignment = {
  id: 'a1',
  employeeId: 'e1',
  siteId: 's1',
  weekday: 1,
  start: 480, // 8:00
  end: 600, // 10:00
};
const second: Assignment = {
  id: 'a2',
  employeeId: 'e1',
  siteId: 's2',
  weekday: 1,
  start: 600, // 10:00
  end: 720, // 12:00
};

describe('updating an assignment', () => {
  it('changes only the given fields', () => {
    const { result } = renderHook(() => useAssignments([first, second]));

    // act() makes React apply the state update before we check the result.
    act(() => result.current.update('a1', { start: 540 })); // 9:00

    // start changed, every other field stayed the same.
    expect(result.current.assignments[0]).toEqual({ ...first, start: 540 });
  });

  it('can change several fields at once', () => {
    const { result } = renderHook(() => useAssignments([first, second]));

    // e.g. reassigning the assignment to another employee and site
    act(() => result.current.update('a1', { employeeId: 'e2', siteId: 's3' }));

    expect(result.current.assignments[0]).toEqual({
      ...first,
      employeeId: 'e2',
      siteId: 's3',
    });
  });

  it('leaves the other assignments unchanged', () => {
    const { result } = renderHook(() => useAssignments([first, second]));

    act(() => result.current.update('a1', { start: 540 }));

    expect(result.current.assignments[1]).toEqual(second);
  });

  it('does nothing when the id does not exist', () => {
    const { result } = renderHook(() => useAssignments([first, second]));

    act(() => result.current.update('unknown', { start: 540 }));

    expect(result.current.assignments).toEqual([first, second]);
  });
});

describe('removing an assignment', () => {
  it('removes the assignment with the given id', () => {
    const { result } = renderHook(() => useAssignments([first, second]));

    act(() => result.current.remove('a1'));

    // Only the second assignment is left.
    expect(result.current.assignments).toEqual([second]);
  });

  it('can remove every assignment', () => {
    const { result } = renderHook(() => useAssignments([first, second]));

    act(() => result.current.remove('a1'));
    act(() => result.current.remove('a2'));

    expect(result.current.assignments).toEqual([]);
  });

  it('does nothing when the id does not exist', () => {
    const { result } = renderHook(() => useAssignments([first, second]));

    act(() => result.current.remove('unknown'));

    expect(result.current.assignments).toEqual([first, second]);
  });
});
