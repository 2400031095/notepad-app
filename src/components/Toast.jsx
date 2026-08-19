import { AnimatePresence, motion } from 'framer-motion';
import { useNotes } from '../hooks/useNotes';

export default function Toast() {
  const { toasts, hearts } = useNotes();

  return (
    <>
      <div className="toast-stack">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              className="toast-item"
              initial={{ opacity: 0, y: -14, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <span>{t.icon}</span>
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {hearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart"
          style={{ left: h.x, top: h.y, animationDelay: `${h.delay}ms` }}
        >
          ♡
        </span>
      ))}
    </>
  );
}
