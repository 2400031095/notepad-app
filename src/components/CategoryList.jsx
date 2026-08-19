import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useNotes } from '../hooks/useNotes';

export default function CategoryList() {
  const { categories, notes } = useNotes();

  return (
    <div className="note-grid">
      {categories.map((cat, i) => {
        const count = notes.filter((n) => n.category === cat.id).length;
        return (
          <motion.div key={cat.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
            <Link to={`/category/${cat.id}`} style={{ textDecoration: 'none' }}>
              <div className="note-card color-cream" style={{ alignItems: 'flex-start' }}>
                <div style={{ fontSize: '1.8rem' }}>{cat.icon}</div>
                <h3 className="note-card-title">{cat.name}</h3>
                <p className="note-card-preview" style={{ WebkitLineClamp: 1 }}>
                  {count} note{count === 1 ? '' : 's'}
                </p>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
