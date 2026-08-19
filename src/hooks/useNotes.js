import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { loadItem, saveItem, clearAllAppData, STORAGE_KEYS } from '../utils/storage';
import { DEFAULT_CATEGORIES, buildSampleNotes } from '../utils/sampleData';

const NotesContext = createContext(null);

const DEFAULT_SETTINGS = {
  cardStyle: 'cozy', // 'cozy' | 'compact'
  fontSize: 'md', // 'sm' | 'md' | 'lg'
  showDecorations: true,
};

let idCounter = 0;
function makeId(prefix = 'note') {
  idCounter += 1;
  return `${prefix}-${Date.now()}-${idCounter}`;
}

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => loadItem(STORAGE_KEYS.NOTES, null));
  const [categories, setCategories] = useState(() => loadItem(STORAGE_KEYS.CATEGORIES, null));
  const [trash, setTrash] = useState(() => loadItem(STORAGE_KEYS.TRASH, []));
  const [theme, setThemeState] = useState(() => loadItem(STORAGE_KEYS.THEME, 'light'));
  const [settings, setSettings] = useState(() => loadItem(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS));
  const [toasts, setToasts] = useState([]);
  const [hearts, setHearts] = useState([]);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [editorDefaultCategory, setEditorDefaultCategory] = useState('personal');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // first launch seeding
  useEffect(() => {
    const seeded = loadItem(STORAGE_KEYS.SEEDED, false);
    if (!seeded) {
      setNotes(buildSampleNotes());
      setCategories(DEFAULT_CATEGORIES);
      saveItem(STORAGE_KEYS.SEEDED, true);
    } else {
      if (notes === null) setNotes([]);
      if (categories === null) setCategories(DEFAULT_CATEGORIES);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    if (notes !== null) saveItem(STORAGE_KEYS.NOTES, notes);
  }, [notes]);

  useEffect(() => {
    if (categories !== null) saveItem(STORAGE_KEYS.CATEGORIES, categories);
  }, [categories]);

  useEffect(() => {
    saveItem(STORAGE_KEYS.TRASH, trash);
  }, [trash]);

  useEffect(() => {
    saveItem(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  const addToast = useCallback((message, icon = '♡') => {
    const id = makeId('toast');
    setToasts((prev) => [...prev, { id, message, icon }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const popHearts = useCallback((x, y) => {
    const batch = Array.from({ length: 5 }).map((_, i) => ({
      id: makeId('heart'),
      x: x + (Math.random() * 40 - 20),
      y,
      delay: i * 70,
    }));
    setHearts((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id)));
    }, 1300);
  }, []);

  const addNote = useCallback(
    (data) => {
      const now = new Date().toISOString();
      const note = {
        id: makeId('note'),
        title: data.title?.trim() || 'Untitled note',
        content: data.content || '',
        category: data.category || 'personal',
        color: data.color || 'cream',
        favorite: !!data.favorite,
        pinned: !!data.pinned,
        createdAt: now,
        updatedAt: now,
      };
      setNotes((prev) => [note, ...(prev || [])]);
      addToast('Note saved ♡', '♡');
      return note;
    },
    [addToast]
  );

  const updateNote = useCallback(
    (id, patch) => {
      setNotes((prev) =>
        (prev || []).map((n) => (n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n))
      );
    },
    []
  );

  const deleteNote = useCallback(
    (id) => {
      setNotes((prev) => {
        const found = (prev || []).find((n) => n.id === id);
        if (found) {
          setTrash((t) => [{ ...found, deletedAt: new Date().toISOString() }, ...t]);
        }
        return (prev || []).filter((n) => n.id !== id);
      });
      addToast('Note deleted', '🗑️');
    },
    [addToast]
  );

  const restoreNote = useCallback(
    (id) => {
      setTrash((prev) => {
        const found = prev.find((n) => n.id === id);
        if (found) {
          const { deletedAt, ...rest } = found;
          setNotes((n) => [rest, ...(n || [])]);
        }
        return prev.filter((n) => n.id !== id);
      });
      addToast('Note restored', '🌷');
    },
    [addToast]
  );

  const permanentlyDeleteNote = useCallback((id) => {
    setTrash((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const emptyTrash = useCallback(() => {
    setTrash([]);
    addToast('Trash emptied', '🗑️');
  }, [addToast]);

  const toggleFavorite = useCallback(
    (id, originEl) => {
      let becameFavorite = false;
      setNotes((prev) =>
        (prev || []).map((n) => {
          if (n.id === id) {
            becameFavorite = !n.favorite;
            return { ...n, favorite: !n.favorite };
          }
          return n;
        })
      );
      setTimeout(() => {
        addToast(becameFavorite ? 'Added to favorites' : 'Removed from favorites', becameFavorite ? '💗' : '♡');
        if (becameFavorite && originEl) {
          const rect = originEl.getBoundingClientRect();
          popHearts(rect.left, rect.top);
        }
      }, 0);
    },
    [addToast, popHearts]
  );

  const togglePin = useCallback(
    (id) => {
      let pinnedNow = false;
      setNotes((prev) =>
        (prev || []).map((n) => {
          if (n.id === id) {
            pinnedNow = !n.pinned;
            return { ...n, pinned: !n.pinned };
          }
          return n;
        })
      );
      setTimeout(() => addToast(pinnedNow ? 'Note pinned 📌' : 'Note unpinned', '📌'), 0);
    },
    [addToast]
  );

  const addCategory = useCallback(
    (name, icon) => {
      const id = makeId('cat');
      setCategories((prev) => [...(prev || []), { id, name: name.trim(), icon: icon || '🗂️', builtin: false }]);
      addToast('Category created ♡', '🗂️');
      return id;
    },
    [addToast]
  );

  const deleteCategory = useCallback(
    (id) => {
      setCategories((prev) => (prev || []).filter((c) => c.id !== id));
      setNotes((prev) => (prev || []).map((n) => (n.category === id ? { ...n, category: 'personal' } : n)));
      addToast('Category removed', '🗑️');
    },
    [addToast]
  );

  const toggleTheme = useCallback(() => {
    setThemeState((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  const updateSettings = useCallback((patch) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const clearAllData = useCallback(() => {
    clearAllAppData();
    setNotes(buildSampleNotes());
    setCategories(DEFAULT_CATEGORIES);
    setTrash([]);
    setSettings(DEFAULT_SETTINGS);
    saveItem(STORAGE_KEYS.SEEDED, true);
    addToast('All data cleared', '🌷');
  }, [addToast]);

  const openNewNote = useCallback((categoryId = 'personal') => {
    setEditingNote(null);
    setEditorDefaultCategory(categoryId);
    setEditorOpen(true);
  }, []);

  const openEditNote = useCallback((note) => {
    setEditingNote(note);
    setEditorOpen(true);
  }, []);

  const closeEditor = useCallback(() => {
    setEditorOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      notes: notes || [],
      categories: categories || [],
      trash,
      theme,
      settings,
      toasts,
      hearts,
      editorOpen,
      editingNote,
      editorDefaultCategory,
      sidebarOpen,
      setSidebarOpen,
      searchTerm,
      setSearchTerm,
      openNewNote,
      openEditNote,
      closeEditor,
      addToast,
      addNote,
      updateNote,
      deleteNote,
      restoreNote,
      permanentlyDeleteNote,
      emptyTrash,
      toggleFavorite,
      togglePin,
      addCategory,
      deleteCategory,
      toggleTheme,
      updateSettings,
      clearAllData,
    }),
    [
      notes,
      categories,
      trash,
      theme,
      settings,
      toasts,
      hearts,
      editorOpen,
      editingNote,
      editorDefaultCategory,
      sidebarOpen,
      searchTerm,
      openNewNote,
      openEditNote,
      closeEditor,
      addToast,
      addNote,
      updateNote,
      deleteNote,
      restoreNote,
      permanentlyDeleteNote,
      emptyTrash,
      toggleFavorite,
      togglePin,
      addCategory,
      deleteCategory,
      toggleTheme,
      updateSettings,
      clearAllData,
    ]
  );

  return React.createElement(NotesContext.Provider, { value }, children);
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes must be used within a NotesProvider');
  return ctx;
}
