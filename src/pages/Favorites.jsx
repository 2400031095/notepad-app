import { useMemo } from 'react';
import { useNotes } from '../hooks/useNotes';
import NoteList from '../components/NoteList';
import EmptyState from '../components/EmptyState';

export default function Favorites() {
  const { notes, searchTerm, openEditNote } = useNotes();
  const favoriteNotes = useMemo(() => notes.filter((n) => n.favorite), [notes]);

  return (
    <div>
      <div className="page-title-row">
        <h2>⭐ Favorites</h2>
      </div>
      <NoteList
        notes={favoriteNotes}
        title="Favorites"
        searchTerm={searchTerm}
        onOpenNote={openEditNote}
        emptyState={
          favoriteNotes.length === 0 && !searchTerm ? (
            <EmptyState emoji="💗" title="No favorites yet 💗" description="Tap the heart on any note to keep it close." />
          ) : undefined
        }
      />
    </div>
  );
}
