import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNotes } from '../hooks/useNotes';

export default function QuickNote() {
  const { addNote } = useNotes();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (open) setTimeout(() => textareaRef.current?.focus(), 80);
  }, [open]);

  const save = () => {
    if (!text.trim()) {
      setOpen(false);
      return;
    }
    const firstLine = text.trim().split('\n')[0];
    addNote({
      title: firstLine.slice(0, 60) || 'Quick note',
      content: text.trim(),
      category: 'personal',
      color: 'peach',
      favorite: false,
      pinned: false,
      quick: true,
    });
    setText('');
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      save();
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="quick-note-panel"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="quick-note-header">
              <span>⚡ Quick note</span>
              <button className="note-mini-btn" onClick={() => setOpen(false)} aria-label="Close quick note">
                ✕
              </button>
            </div>
            <textarea
              ref={textareaRef}
              placeholder="Write something before you forget..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
              <button className="btn btn-primary btn-sm" onClick={save}>
                Save
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button className="fab fab-secondary" onClick={() => setOpen((v) => !v)} title="Quick capture" aria-label="Quick capture a note">
        ⚡
      </button>
    </>
  );
}
