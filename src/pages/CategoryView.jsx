import { useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useNotes } from '../hooks/useNotes';
import NoteList from '../components/NoteList';
import EmptyState from '../components/EmptyState';

export default function CategoryView() {
  const { id } = useParams();
  const { notes, categories, searchTerm, openEditNote, openNewNote } = useNotes();
  const category = categories.find((c) => c.id === id);
  const categoryNotes = useMemo(() => notes.filter((n) => n.category === id), [notes, id]);

  if (!category) return <Navigate to="/" replace />;

  return (
    <div>
      <div className="page-title-row">
        <h2>
          {category.icon} {category.name}
        </h2>
        <button className="btn btn-primary btn-sm" onClick={() => openNewNote(category.id)}>
          + New Note
        </button>
      </div>
      <NoteList
        notes={categoryNotes}
        title={category.name}
        searchTerm={searchTerm}
        onOpenNote={openEditNote}
        emptyState={
          categoryNotes.length === 0 && !searchTerm ? (
            <EmptyState
              emoji={category.icon}
              title={`No notes in ${category.name} yet`}
              description="Add your first note to this category."
              actionLabel="+ New Note"
              onAction={() => openNewNote(category.id)}
            />
          ) : undefined
        }
      />
    </div>
  );
}
