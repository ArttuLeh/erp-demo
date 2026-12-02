import { useState } from 'react';
import './App.css';
import ScheduleCalendar from './components/schedule/ScheduleCalendar.tsx';
import AssignmentEditor from './components/editor/AssignmentEditor.tsx';
import { useAssignments } from './hooks/useAssignments.ts';
import { useAbsences } from './hooks/useAbsences.ts';
import {
  assignments as seedAssignments,
  employees,
  sites,
} from './data/seed.ts';

function App() {
  // Assignments are now in state, so that edits are reflected in the calendar immediately.
  const { assignments, update, add, remove } = useAssignments(seedAssignments);
  const [editorOpen, setEditorOpen] = useState(false);
  const { absences, setAbsence } = useAbsences();

  return (
    <main className="mx-auto max-w-[110rem] p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-800">Työkalenteri</h1>
        <button
          onClick={() => setEditorOpen((open) => !open)}
          className={`rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition active:scale-95 ${
            editorOpen
              ? 'bg-slate-800 text-white hover:bg-slate-700'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          ✎ Muokkaa työkohteita
        </button>
      </div>

      <div className="flex flex-col items-start gap-4 lg:flex-row">
        <div className="w-full min-w-0 flex-1">
          <ScheduleCalendar
            employees={employees}
            sites={sites}
            assignments={assignments}
            absences={absences}
          />
        </div>
        {editorOpen && (
          <AssignmentEditor
            employees={employees}
            sites={sites}
            assignments={assignments}
            onUpdate={update}
            onAdd={add}
            onRemove={remove}
            onClose={() => setEditorOpen(false)}
            absences={absences}
            onSetAbsence={setAbsence}
          />
        )}
      </div>
    </main>
  );
}

export default App;
