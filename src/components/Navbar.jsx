import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ search, onSearchChange, onMenuClick }) {
  return (
    <header className="navbar">
      <button className="icon-btn navbar-menu-btn" onClick={onMenuClick} aria-label="Open menu">
        ☰
      </button>

      <SearchBar value={search} onChange={onSearchChange} />

      <div className="navbar-actions">
        <ThemeToggle />
        <Link to="/settings" className="icon-btn" title="Settings" aria-label="Settings">
          ⚙️
        </Link>
        <div className="avatar-circle" title="Puji">
          P
        </div>
      </div>
    </header>
  );
}
