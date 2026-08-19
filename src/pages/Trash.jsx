import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotes } from '../hooks/useNotes';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';

export default function Trash() {
  const { trash, restoreNote, permanentlyDeleteNote, emptyTrash } = useNotes();
  const [confirmId, setConfirmId] = useState(null);
  const [confirmEmpty, setConfirmEmpty] = useState(false);

  return (
    <div>
      <div className="page-title-row">
        <h2>🗑️ Trash</h2>
        {trash.length > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={() => setConfirmEmpty(true)}>
            Empty Trash
          </button>
        )}
      </div>

      {trash.length === 0 ? (
        <EmptyState emoji="🌷" title="Your trash is empty 🌷" description="Deleted notes will rest here before they're gone for good." />
      ) : (
        <div className="note-grid">
          <AnimatePresence>
            {trash.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`note-card color-${note.color}`}
                style={{ cursor: 'default', opacity: 0.85 }}
              >
                <div className="note-card-top">
                  <h3 className="note-card-title">{note.title}</h3>
                </div>
                <p className="note-card-preview">{note.content}</p>
                <div className="note-card-meta" style={{ gap: 8 }}>
                  <span className="note-card-pill">Deleted</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => restoreNote(note.id)}>
                      Restore
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => setConfirmId(note.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <ConfirmDialog
        open={!!confirmId}
        title="Permanently delete this note?"
        message="This can't be undone — the note will be gone for good."
        confirmLabel="Delete forever"
        danger
        onCancel={() => setConfirmId(null)}
        onConfirm={() => {
          permanentlyDeleteNote(confirmId);
          setConfirmId(null);
        }}
      />

      <ConfirmDialog
        open={confirmEmpty}
        title="Empty the trash?"
        message="All notes in trash will be permanently deleted."
        confirmLabel="Empty trash"
        danger
        onCancel={() => setConfirmEmpty(false)}
        onConfirm={() => {
          emptyTrash();
          setConfirmEmpty(false);
        }}
      />
    </div>
  );
}
