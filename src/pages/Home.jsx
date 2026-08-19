import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNotes } from '../hooks/useNotes';
import { MOTIVATIONAL_LINES } from '../utils/sampleData';
import StatsCards from '../components/StatsCards';
import NoteList from '../components/NoteList';
import EmptyState from '../components/EmptyState';

function randomLine(exclude) {
  const pool = MOTIVATIONAL_LINES.filter((l) => l !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function Home() {
  const { notes, searchTerm, openNewNote, openEditNote } = useNotes();
  const [greetingLine] = useState(() => randomLine());
  const [thought, setThought] = useState(() => randomLine());

  const activeNotes = useMemo(() => notes, [notes]);

  return (
    <div>
      <motion.div className="greeting-block" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <h1>Hi Puji ♡ What are you thinking about today?</h1>
        <p className="greeting-sub">{greetingLine}</p>
      </motion.div>

      <StatsCards />

      <div className="thought-card">
        <div>
          <div className="thought-label">Today's little thought 🌷</div>
          <p className="thought-text">{thought}</p>
        </div>
        <button className="icon-btn" onClick={() => setThought(randomLine(thought))} title="Another thought" aria-label="Refresh thought">
          🔄
        </button>
      </div>

      <div className="notes-toolbar" style={{ marginBottom: 4 }}>
        <div />
        <button className="btn btn-primary" onClick={() => openNewNote()}>
          + New Note
        </button>
      </div>

      <NoteList
        notes={activeNotes}
        title="All Notes"
        searchTerm={searchTerm}
        onOpenNote={openEditNote}
        emptyState={
          activeNotes.length === 0 && !searchTerm ? (
            <EmptyState
              emoji="♡"
              title="Your little notebook is empty ♡"
              description="Write down your first thought."
              actionLabel="+ Create my first note"
              onAction={() => openNewNote()}
            />
          ) : undefined
        }
      />
    </div>
  );
}
