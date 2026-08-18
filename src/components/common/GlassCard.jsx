// ==========================================================================
// AlgoSimple GlassCard Component
// Apple-grade frosted glass container with smooth Framer Motion interactions
// ==========================================================================

import React from 'react';
import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  style = {},
  onClick,
  interactive = false,
  glowColor = null,
  hoverScale = 1.015,
  ...props
}) {
  const customStyle = {
    background: 'rgba(23, 23, 28, 0.65)',
    backdropFilter: 'blur(24px) saturate(180%)',
    WebkitBackdropFilter: 'blur(24px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '20px',
    boxShadow: glowColor
      ? `0 10px 30px -5px rgba(0, 0, 0, 0.6), 0 0 20px ${glowColor}`
      : '0 10px 30px -5px rgba(0, 0, 0, 0.6), 0 0 1px 1px rgba(255, 255, 255, 0.05)',
    overflow: 'hidden',
    position: 'relative',
    ...style
  };

  if (interactive || onClick) {
    return (
      <motion.div
        className={`glass-panel-interactive ${className}`}
        style={customStyle}
        onClick={onClick}
        whileHover={{
          y: -4,
          scale: hoverScale,
          borderColor: 'rgba(255, 255, 255, 0.2)',
          boxShadow: glowColor
            ? `0 20px 40px -10px rgba(0, 0, 0, 0.8), 0 0 30px ${glowColor}`
            : '0 20px 40px -10px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(255, 255, 255, 0.15)'
        }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`glass-panel ${className}`} style={customStyle} {...props}>
      {children}
    </div>
  );
}
