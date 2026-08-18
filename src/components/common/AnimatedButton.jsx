// ==========================================================================
// AlgoSimple Animated Button
// Supports primary, secondary, ghost, icon, danger variants with sound FX
// ==========================================================================

import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../utils/audio';

export default function AnimatedButton({
  children,
  onClick,
  variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'icon' | 'danger'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon = null,
  disabled = false,
  className = '',
  style = {},
  type = 'button',
  ...props
}) {
  const handleClick = (e) => {
    if (disabled) return;
    sound.playClick();
    if (onClick) onClick(e);
  };

  const getBaseStyle = () => {
    let padding = '10px 20px';
    let fontSize = '14px';
    if (size === 'sm') {
      padding = '6px 14px';
      fontSize = '12px';
    } else if (size === 'lg') {
      padding = '14px 28px';
      fontSize = '16px';
    }

    if (variant === 'icon') {
      padding = '10px';
      return {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        background: 'rgba(255, 255, 255, 0.06)',
        color: '#F5F5F7',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        backdropFilter: 'blur(10px)',
        padding,
        ...style
      };
    }

    if (variant === 'primary') {
      return {
        background: 'linear-gradient(135deg, #4F8CFF 0%, #8B5CF6 100%)',
        color: '#FFFFFF',
        fontWeight: 600,
        borderRadius: '14px',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        boxShadow: '0 4px 20px rgba(79, 140, 255, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
        padding,
        fontSize,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        ...style
      };
    }

    if (variant === 'danger') {
      return {
        background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
        color: '#FFFFFF',
        fontWeight: 600,
        borderRadius: '14px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 4px 15px rgba(239, 68, 68, 0.35)',
        padding,
        fontSize,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        ...style
      };
    }

    // Default secondary
    return {
      background: 'rgba(255, 255, 255, 0.07)',
      color: '#F5F5F7',
      fontWeight: 500,
      borderRadius: '14px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(12px)',
      padding,
      fontSize,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      ...style
    };
  };

  return (
    <motion.button
      type={type}
      className={`animated-btn ${className}`}
      style={getBaseStyle()}
      onClick={handleClick}
      disabled={disabled}
      whileHover={!disabled ? { y: -2, scale: 1.02, filter: 'brightness(1.1)' } : {}}
      whileTap={!disabled ? { scale: 0.97, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 450, damping: 20 }}
      {...props}
    >
      {icon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}
      {children}
    </motion.button>
  );
}
