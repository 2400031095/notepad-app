import { useMemo } from 'react';
import { useNotes } from '../hooks/useNotes';
import NoteList from '../components/NoteList';
import EmptyState from '../components/EmptyState';

export default function QuickNotes() {
  const { notes, searchTerm, openEditNote } = useNotes();
  const quickNotes = useMemo(() => notes.filter((n) => n.quick), [notes]);

  return (
    <div>
      <div className="page-title-row">
        <h2>📝 Quick Notes</h2>
      </div>
      <NoteList
        notes={quickNotes}
        title="Quick Notes"
        searchTerm={searchTerm}
        onOpenNote={openEditNote}
        emptyState={
          quickNotes.length === 0 && !searchTerm ? (
            <EmptyState emoji="⚡" title="No quick notes yet" description="Use the lightning button to capture a thought in seconds." />
          ) : undefined
        }
      />
    </div>
  );
}
