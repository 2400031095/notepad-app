import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useNotes } from '../hooks/useNotes';

function hashRotation(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000;
  return (h % 5) - 2; // -2..2 degrees
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function NoteCard({ note, categoryMeta, onOpen, index = 0 }) {
  const { toggleFavorite, togglePin, deleteNote } = useNotes();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const rotation = hashRotation(note.id);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
      className={`note-card color-${note.color}`}
      style={{ transform: `rotate(${rotation}deg)` }}
      onClick={() => onOpen(note)}
    >
      {note.pinned && <span className="pin-flag">📌</span>}
      {note.favorite && <span className="paperclip-deco">📎</span>}

      <div className="note-card-top">
        <h3 className="note-card-title">{note.title || 'Untitled note'}</h3>
        <div className="note-menu-wrap" ref={menuRef} onClick={(e) => e.stopPropagation()}>
          <button className="note-mini-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="More options">
            ⋯
          </button>
          {menuOpen && (
            <div className="note-menu-dropdown">
              <button
                onClick={() => {
                  onOpen(note);
                  setMenuOpen(false);
                }}
              >
                ✏️ Edit note
              </button>
              <button
                onClick={(e) => {
                  toggleFavorite(note.id, e.currentTarget);
                  setMenuOpen(false);
                }}
              >
                {note.favorite ? '💔 Unfavorite' : '⭐ Favorite'}
              </button>
              <button
                onClick={() => {
                  togglePin(note.id);
                  setMenuOpen(false);
                }}
              >
                {note.pinned ? '📌 Unpin' : '📌 Pin note'}
              </button>
              <button
                className="danger"
                onClick={() => {
                  deleteNote(note.id);
                  setMenuOpen(false);
                }}
              >
                🗑️ Move to trash
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="note-card-preview">{note.content || 'No content yet...'}</p>

      <div className="note-card-meta">
        <span className="note-card-pill">
          {categoryMeta ? `${categoryMeta.icon} ${categoryMeta.name}` : 'Uncategorized'}
        </span>
        <div className="note-card-icons">
          <span>{formatDate(note.updatedAt)}</span>
          <button
            className={`note-mini-btn ${note.favorite ? 'fav-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(note.id, e.currentTarget);
            }}
            aria-label="Toggle favorite"
          >
            {note.favorite ? '♥' : '♡'}
          </button>
          <button
            className={`note-mini-btn ${note.pinned ? 'pin-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              togglePin(note.id);
            }}
            aria-label="Toggle pin"
          >
            📌
          </button>
        </div>
      </div>
    </motion.div>
  );
}
