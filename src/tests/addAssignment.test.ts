// @vitest-environment jsdom
// React hooks need a browser-like environment, so this file runs in jsdom.

import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAssignments } from '../hooks/useAssignments.ts';
import type { Assignment } from '../types/types.ts';

// An existing assignment the list starts with: e1, Monday 8:00–10:00.
const existing: Assignment = {
  id: 'a1',
  employeeId: 'e1',
  siteId: 's1',
  weekday: 1,
  start: 480,
  end: 600,
};

// The new assignment to add. It has no id, because add() creates one.
const newAssignment: Omit<Assignment, 'id'> = {
  employeeId: 'e1',
  siteId: 's2',
  weekday: 1,
  start: 600, // 10:00
  end: 660, // 11:00
};

describe('adding an assignment', () => {
  it('adds the new assignment to the end of the list', () => {
    const { result } = renderHook(() => useAssignments([existing]));

    // act() makes React apply the state update before we check the result.
    act(() => result.current.add(newAssignment));

    expect(result.current.assignments).toHaveLength(2);
    // The new assignment keeps all the fields it was given.
    expect(result.current.assignments[1]).toMatchObject(newAssignment);
  });

  it('keeps the existing assignments unchanged', () => {
    const { result } = renderHook(() => useAssignments([existing]));

    act(() => result.current.add(newAssignment));

    expect(result.current.assignments[0]).toEqual(existing);
  });

  it('gives the new assignment an id', () => {
    const { result } = renderHook(() => useAssignments([]));

    act(() => result.current.add(newAssignment));

    expect(result.current.assignments[0].id).toBeTruthy();
  });

  it('gives every added assignment a different id', () => {
    const { result } = renderHook(() => useAssignments([]));

    // Add the same assignment twice.
    act(() => result.current.add(newAssignment));
    act(() => result.current.add(newAssignment));

    const [first, second] = result.current.assignments;
    expect(first.id).not.toBe(second.id);
  });
});
