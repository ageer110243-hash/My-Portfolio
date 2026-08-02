import React from 'react';
import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'var(--bg-color)', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 360, 360] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: '60px', height: '60px', border: '3px solid transparent', borderTopColor: 'var(--accent-color)', borderBottomColor: 'var(--secondary-color)', borderRadius: '50%', marginBottom: '20px' }}
      />
      <h2 style={{ fontFamily: 'var(--font-mono)', letterSpacing: '4px', fontSize: '1.1rem', fontWeight: 500, color: 'var(--text-color)' }}>ALAMGEER</h2>
      <div style={{ width: '150px', height: '2px', background: 'var(--border-color)', marginTop: '15px', borderRadius: '2px', overflow: 'hidden' }}>
        <motion.div 
          initial={{ left: '-100%' }}
          animate={{ left: '100%' }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))' }}
        />
      </div>
    </motion.div>
  );
}