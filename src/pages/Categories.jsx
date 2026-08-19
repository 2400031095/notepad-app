import CategoryList from '../components/CategoryList';

export default function Categories() {
  return (
    <div>
      <div className="page-title-row">
        <h2>🗂️ Categories</h2>
      </div>
      <p style={{ color: 'var(--ink-soft)', marginBottom: 18, fontSize: '0.9rem' }}>
        Browse your notes by category, or add a new one from the sidebar.
      </p>
      <CategoryList />
    </div>
  );
}
