import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import NoteCard from './NoteCard';
import EmptyState from './EmptyState';
import { useNotes } from '../hooks/useNotes';

const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest' },
  { id: 'oldest', label: 'Oldest' },
  { id: 'az', label: 'Alphabetical' },
  { id: 'updated', label: 'Recently Updated' },
  { id: 'favorites', label: 'Favorites first' },
];

function sortNotes(notes, sortBy) {
  const copy = [...notes];
  switch (sortBy) {
    case 'oldest':
      return copy.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    case 'az':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'updated':
      return copy.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    case 'favorites':
      return copy.sort((a, b) => Number(b.favorite) - Number(a.favorite));
    case 'newest':
    default:
      return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
}

export default function NoteList({
  notes,
  title,
  searchTerm = '',
  onOpenNote,
  emptyState,
  showSort = true,
  pinFirst = true,
}) {
  const { categories } = useNotes();
  const [sortBy, setSortBy] = useState('newest');

  const categoryMap = useMemo(() => {
    const map = {};
    categories.forEach((c) => (map[c.id] = c));
    return map;
  }, [categories]);

  const filtered = useMemo(() => {
    let list = notes;
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      list = list.filter((n) => {
        const cat = categoryMap[n.category];
        return (
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          (cat && cat.name.toLowerCase().includes(q))
        );
      });
    }
    let sorted = sortNotes(list, sortBy);
    if (pinFirst) {
      sorted = [...sorted.filter((n) => n.pinned), ...sorted.filter((n) => !n.pinned)];
    }
    return sorted;
  }, [notes, searchTerm, sortBy, categoryMap, pinFirst]);

  return (
    <div>
      <div className="notes-toolbar">
        <h2>
          {title} <span style={{ color: 'var(--ink-faint)', fontWeight: 500, fontSize: '0.85rem' }}>({filtered.length})</span>
        </h2>
        {showSort && filtered.length > 0 && (
          <div className="toolbar-right">
            <select className="select-input" style={{ width: 'auto' }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              {SORT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  Sort: {o.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        emptyState || (
          <EmptyState
            emoji="🌷"
            title={searchTerm ? 'Nothing here yet 🌷' : 'Nothing to show'}
            description={searchTerm ? 'Maybe that thought is waiting to be written.' : ''}
          />
        )
      ) : (
        <div className="note-grid">
          <AnimatePresence>
            {filtered.map((note, i) => (
              <NoteCard key={note.id} note={note} categoryMeta={categoryMap[note.category]} onOpen={onOpenNote} index={i} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
