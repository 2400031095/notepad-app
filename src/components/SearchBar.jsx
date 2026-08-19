export default function SearchBar({ value, onChange }) {
  return (
    <div className="navbar-search">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        placeholder="Search your notes..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search notes"
      />
    </div>
  );
}
