import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  return (
    <div className="bg-layer" aria-hidden="true">
      <motion.div
        className="bg-blob one"
        animate={{ scale: [1, 1.2, 1], x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="bg-blob two"
        animate={{ scale: [1, 1.2, 1], x: [0, -50, 0], y: [0, 60, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
