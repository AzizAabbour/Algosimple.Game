// ==========================================================================
// AlgoSimple Mobile Bottom Navigation Bar (iOS dock inspired)
// ==========================================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Code, Activity, Award, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function MobileNav() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/world', label: 'World', icon: Compass },
    { path: '/challenges', label: 'Challenges', icon: Code },
    { path: '/playground', label: 'Playground', icon: Activity },
    { path: '/profile', label: 'Profile', icon: User }
  ];

  return (
    <div
      className="mobile-nav-bar"
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '16px',
        right: '16px',
        height: '60px',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        background: 'rgba(18, 18, 24, 0.85)',
        backdropFilter: 'blur(28px) saturate(190%)',
        WebkitBackdropFilter: 'blur(28px) saturate(190%)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '24px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.7)',
        padding: '0 8px'
      }}
    >
      {navItems.map((item) => {
        const isActive =
          item.path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.path);
        const Icon = item.icon;

        return (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              textDecoration: 'none',
              color: isActive ? '#4F8CFF' : '#71717A',
              padding: '6px 10px',
              borderRadius: '16px',
              position: 'relative',
              flex: 1
            }}
          >
            {isActive && (
              <motion.div
                layoutId="mobileNavActiveIndicator"
                style={{
                  position: 'absolute',
                  inset: '2px',
                  background: 'rgba(79, 140, 255, 0.12)',
                  borderRadius: '14px',
                  border: '1px solid rgba(79, 140, 255, 0.25)',
                  zIndex: -1
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 350 }}
              />
            )}
            <Icon size={18} />
            <span style={{ fontSize: '10px', fontWeight: isActive ? 700 : 500 }}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
