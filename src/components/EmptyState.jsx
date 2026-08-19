import { motion } from 'framer-motion';

export default function EmptyState({ emoji = '🌷', title, description, actionLabel, onAction }) {
  return (
    <motion.div
      className="empty-state"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <span className="empty-emoji">{emoji}</span>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {actionLabel && (
        <button className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
}
