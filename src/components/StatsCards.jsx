import { motion } from 'framer-motion';
import { useNotes } from '../hooks/useNotes';

export default function StatsCards() {
  const { notes, categories } = useNotes();

  const stats = [
    { label: 'Notes', value: notes.length, icon: '📝' },
    { label: 'Favorites', value: notes.filter((n) => n.favorite).length, icon: '⭐' },
    { label: 'Pinned', value: notes.filter((n) => n.pinned).length, icon: '📌' },
    { label: 'Categories', value: categories.length, icon: '🗂️' },
  ];

  return (
    <div className="stats-row">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          className="stat-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
        >
          <div className="stat-num">
            {s.icon} {s.value}
          </div>
          <div className="stat-label">{s.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
