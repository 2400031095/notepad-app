import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useNotes } from './hooks/useNotes';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import NoteEditor from './components/NoteEditor';
import QuickNote from './components/QuickNote';

import Home from './pages/Home';
import Favorites from './pages/Favorites';
import Pinned from './pages/Pinned';
import QuickNotes from './pages/QuickNotes';
import Categories from './pages/Categories';
import CategoryView from './pages/CategoryView';
import CalendarPage from './pages/Calendar';
import Trash from './pages/Trash';
import Settings from './pages/Settings';

export default function App() {
  const {
    settings,
    sidebarOpen,
    setSidebarOpen,
    searchTerm,
    setSearchTerm,
    editorOpen,
    editingNote,
    editorDefaultCategory,
    closeEditor,
    openNewNote,
  } = useNotes();

  useEffect(() => {
    document.documentElement.setAttribute('data-font-size', settings.fontSize);
    document.documentElement.setAttribute('data-card-style', settings.cardStyle);
    document.documentElement.setAttribute('data-decorations', settings.showDecorations ? 'on' : 'off');
  }, [settings]);

  // Cmd/Ctrl+K focuses search-less quick shortcut: open a new note with "n"
  useEffect(() => {
    const handler = (e) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';
      if (!typing && e.key.toLowerCase() === 'n' && !editorOpen) {
        openNewNote();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [editorOpen, openNewNote]);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main-column">
        <Navbar search={searchTerm} onSearchChange={setSearchTerm} onMenuClick={() => setSidebarOpen(true)} />

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/pinned" element={<Pinned />} />
            <Route path="/quick" element={<QuickNotes />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/category/:id" element={<CategoryView />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/trash" element={<Trash />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>

      <div className="fab-group">
        <QuickNote />
        <button className="fab" onClick={() => openNewNote()} title="New note" aria-label="New note">
          +
        </button>
      </div>

      <NoteEditor open={editorOpen} note={editingNote} defaultCategory={editorDefaultCategory} onClose={closeEditor} />

      <Toast />
    </div>
  );
}
