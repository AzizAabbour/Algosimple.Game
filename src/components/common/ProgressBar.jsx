// ==========================================================================
// AlgoSimple Animated ProgressBar Component
// ==========================================================================

import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({
  progress = 0, // 0 to 100
  height = 8,
  gradient = 'linear-gradient(90deg, #4F8CFF 0%, #8B5CF6 100%)',
  showLabel = false,
  label = '',
  className = '',
  style = {}
}) {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div className={`progress-container ${className}`} style={{ width: '100%', ...style }}>
      {showLabel && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            marginBottom: '6px',
            fontWeight: 500
          }}
        >
          <span>{label}</span>
          <span>{clamped}%</span>
        </div>
      )}
      <div
        style={{
          width: '100%',
          height: `${height}px`,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          borderRadius: '999px',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height: '100%',
            background: gradient,
            borderRadius: '999px',
            boxShadow: '0 0 12px rgba(79, 140, 255, 0.5)'
          }}
        />
      </div>
    </div>
  );
}
