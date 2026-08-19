import { useMemo } from 'react';
import { useNotes } from '../hooks/useNotes';
import NoteList from '../components/NoteList';
import EmptyState from '../components/EmptyState';

export default function Pinned() {
  const { notes, searchTerm, openEditNote } = useNotes();
  const pinnedNotes = useMemo(() => notes.filter((n) => n.pinned), [notes]);

  return (
    <div>
      <div className="page-title-row">
        <h2>📌 Pinned</h2>
      </div>
      <NoteList
        notes={pinnedNotes}
        title="Pinned"
        searchTerm={searchTerm}
        onOpenNote={openEditNote}
        pinFirst={false}
        emptyState={
          pinnedNotes.length === 0 && !searchTerm ? (
            <EmptyState emoji="📌" title="Nothing pinned yet" description="Pin your most important notes to find them fast." />
          ) : undefined
        }
      />
    </div>
  );
}
