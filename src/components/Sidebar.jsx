import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useNotes } from '../hooks/useNotes';

const NAV_ITEMS = [
  { to: '/', icon: '🏠', label: 'All Notes' },
  { to: '/favorites', icon: '⭐', label: 'Favorites' },
  { to: '/pinned', icon: '📌', label: 'Pinned' },
  { to: '/quick', icon: '📝', label: 'Quick Notes' },
];

const EMOJI_CHOICES = ['🗂️', '🌱', '🎧', '✈️', '🍰', '🖊️', '🎯', '🌙'];

export default function Sidebar({ open, onClose }) {
  const { categories, notes, addCategory } = useNotes();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState(EMOJI_CHOICES[0]);

  const countFor = (catId) => notes.filter((n) => n.category === catId).length;

  const submitCategory = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCategory(name, icon);
    setName('');
    setIcon(EMOJI_CHOICES[0]);
    setAdding(false);
  };

  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <span className="heart-mark deco-sparkle">♡</span>
          <span className="wordmark">my little notes</span>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div>
          <div className="sidebar-section-label">Categories</div>
          <nav className="sidebar-nav">
            {categories.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/category/${cat.id}`}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={onClose}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span className="count">{countFor(cat.id)}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-section-label">Library</div>
        <nav className="sidebar-nav">
          <NavLink
            to="/categories"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <span>🗂️</span>
            <span>All Categories</span>
          </NavLink>
          <NavLink
            to="/calendar"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <span>🗓️</span>
            <span>Calendar</span>
          </NavLink>
          <NavLink
            to="/trash"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <span>🗑️</span>
            <span>Trash</span>
          </NavLink>
        </nav>

        {adding ? (
          <form onSubmit={submitCategory} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input
              autoFocus
              className="text-input"
              placeholder="Category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {EMOJI_CHOICES.map((e) => (
                <button
                  type="button"
                  key={e}
                  onClick={() => setIcon(e)}
                  className="icon-btn"
                  style={{ width: 30, height: 30, fontSize: '0.9rem', ...(icon === e ? { borderColor: 'var(--accent)' } : {}) }}
                >
                  {e}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button type="submit" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                Add
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAdding(false)}>
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button className="sidebar-add-category" onClick={() => setAdding(true)}>
            + New Category
          </button>
        )}

        <div className="sidebar-footer">write it down, let it go ♡</div>
      </aside>
    </>
  );
}
