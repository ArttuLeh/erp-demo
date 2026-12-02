import { useState } from 'react';
import type { Assignment } from '../types/types.ts';

// keeps the list of assignments in state and provides functions to modify it.
export function useAssignments(initial: Assignment[]) {
  const [assignments, setAssignments] = useState(initial);

  /** Päivittää yhden vuoron annetut kentät, muut säilyvät ennallaan. */
  // update one assignment with the given changes, leaving other fields unchanged.
  // partial<Assignment> means that the update only provides the changed fields, e.g., { start: 540 }.
  const update = (id: string, changes: Partial<Assignment>) =>
    setAssignments((list) =>
      list.map((a) => (a.id === id ? { ...a, ...changes } : a)),
    );

  // add a new assignment and give it a unique id.
  // Omit<Assignment, 'id'> means that the new assignment provides all fields except id, which is generated automatically.
  const add = (assignment: Omit<Assignment, 'id'>) =>
    // setAssignments use allways uodated state
    setAssignments((list) => [
      ...list,
      { ...assignment, id: crypto.randomUUID() },
    ]);

  // remove an assignment by id.
  const remove = (id: string) =>
    setAssignments((list) => list.filter((a) => a.id !== id));

  return { assignments, update, add, remove };
}
