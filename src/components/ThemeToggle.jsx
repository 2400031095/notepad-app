import { useNotes } from '../hooks/useNotes';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useNotes();

  return (
    <button
      className="icon-btn"
      onClick={toggleTheme}
      title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}
