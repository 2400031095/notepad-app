import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNotes } from '../hooks/useNotes';
import { loadItem, saveItem, removeItem, STORAGE_KEYS } from '../utils/storage';

const COLORS = ['cream', 'pink', 'lavender', 'blue', 'green', 'peach'];

function draftKeyFor(note) {
  return `${STORAGE_KEYS.DRAFT}:${note ? note.id : 'new'}`;
}

export default function NoteEditor({ open, note, defaultCategory, onClose }) {
  const { categories, addNote, updateNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(defaultCategory || 'personal');
  const [color, setColor] = useState('cream');
  const [favorite, setFavorite] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [recoveredDraft, setRecoveredDraft] = useState(false);
  const titleRef = useRef(null);
  const draftTimer = useRef(null);

  useEffect(() => {
    if (!open) return;
    const key = draftKeyFor(note);
    const draft = loadItem(key, null);

    if (draft) {
      setTitle(draft.title || '');
      setContent(draft.content || '');
      setCategory(draft.category || defaultCategory || 'personal');
      setColor(draft.color || 'cream');
      setFavorite(!!draft.favorite);
      setPinned(!!draft.pinned);
      setRecoveredDraft(true);
    } else if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
      setCategory(note.category || 'personal');
      setColor(note.color || 'cream');
      setFavorite(!!note.favorite);
      setPinned(!!note.pinned);
      setRecoveredDraft(false);
    } else {
      setTitle('');
      setContent('');
      setCategory(defaultCategory || 'personal');
      setColor('cream');
      setFavorite(false);
      setPinned(false);
      setRecoveredDraft(false);
    }
    setSavedFlash(false);
    setTimeout(() => titleRef.current?.focus(), 60);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, note]);

  // autosave draft, debounced
  useEffect(() => {
    if (!open) return;
    clearTimeout(draftTimer.current);
    draftTimer.current = setTimeout(() => {
      saveItem(draftKeyFor(note), { title, content, category, color, favorite, pinned });
    }, 350);
    return () => clearTimeout(draftTimer.current);
  }, [open, note, title, content, category, color, favorite, pinned]);

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      onClose();
      return;
    }
    const data = { title, content, category, color, favorite, pinned };
    if (note) {
      updateNote(note.id, data);
    } else {
      addNote(data);
    }
    removeItem(draftKeyFor(note));
    setSavedFlash(true);
    setTimeout(() => {
      onClose();
    }, 480);
  };

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, title, content, category, color, favorite, pinned]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="editor-paper"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {recoveredDraft && (
              <div
                style={{
                  background: 'var(--accent-soft)',
                  color: 'var(--accent-strong)',
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                🌷 We recovered a draft you didn't finish saving.
              </div>
            )}

            <input
              ref={titleRef}
              className="editor-title-input"
              placeholder="Give it a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="editor-textarea"
              placeholder="Start writing your thoughts here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <div className="editor-row">
              <div>
                <span className="field-label">Category</span>
                <select className="select-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.icon} {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="editor-row">
              <span className="field-label" style={{ width: '100%' }}>
                Color
              </span>
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-dot ${color === c ? 'selected' : ''}`}
                  style={{ background: `var(--note-${c})`, borderColor: `var(--note-${c}-border)` }}
                  onClick={() => setColor(c)}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>

            <div className="editor-row">
              <button
                type="button"
                className={`toggle-chip ${favorite ? 'active' : ''}`}
                onClick={() => setFavorite((v) => !v)}
              >
                {favorite ? '♥' : '♡'} Favorite
              </button>
              <button
                type="button"
                className={`toggle-chip ${pinned ? 'active' : ''}`}
                onClick={() => setPinned((v) => !v)}
              >
                📌 {pinned ? 'Pinned' : 'Pin note'}
              </button>
            </div>

            <div className="editor-footer">
              <div>
                <span className="char-counter">{content.length} characters</span>
                {savedFlash && <div className="save-indicator">Saved just now ♡</div>}
              </div>
              <div className="editor-actions">
                <button className="btn btn-ghost" onClick={onClose}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleSave}>
                  Save note
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
