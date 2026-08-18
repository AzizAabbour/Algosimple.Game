// ==========================================================================
// AlgoSimple Floating Frosted Glass Navbar
// Displays live XP, Level, Streak with flame animation, Sound toggle, Profile
// ==========================================================================

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Volume2, VolumeX, Flame, Zap, Compass, Code, Activity, Award, User, Sparkles } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { motion } from 'framer-motion';

export default function Navbar() {
  const { player, levelInfo, settings, toggleSound, triggerSecret } = useGame();
  const location = useLocation();

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '70px',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 24px',
        pointerEvents: 'none'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1380px',
          height: '54px',
          background: 'rgba(18, 18, 24, 0.72)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '20px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
          pointerEvents: 'auto'
        }}
      >
        {/* Brand Logo & Secret Easter Egg on click */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: '#FFFFFF'
          }}
        >
          <div
            onClick={(e) => {
              if (e.detail === 3) {
                // Triple click logo easter egg!
                e.preventDefault();
                triggerSecret('logo-easter-egg');
              }
            }}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #4F8CFF 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(79, 140, 255, 0.5)'
            }}
          >
            <Code size={18} color="#FFFFFF" />
          </div>
          <div>
            <span
              style={{
                fontSize: '17px',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(135deg, #FFFFFF 60%, #A1A1AA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              AlgoSimple
            </span>
          </div>
        </Link>

        {/* Center Quick Navigation Links (Desktop) */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
          className="desktop-nav-links"
        >
          {[
            { path: '/world', label: 'World', icon: <Compass size={15} /> },
            { path: '/challenges', label: 'Challenges', icon: <Code size={15} /> },
            { path: '/playground', label: 'Playground', icon: <Activity size={15} /> },
            { path: '/achievements', label: 'Achievements', icon: <Award size={15} /> }
          ].map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#FFFFFF' : '#A1A1AA',
                  background: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                  border: isActive ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid transparent',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Stats & Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Daily Streak Pill */}
          <Link
            to="/daily"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              background: 'rgba(255, 159, 10, 0.12)',
              border: '1px solid rgba(255, 159, 10, 0.28)',
              borderRadius: '999px',
              padding: '4px 10px',
              fontSize: '12px',
              fontWeight: 700,
              color: '#FF9F0A'
            }}
            title="Daily Streak (Click to view Daily Challenge)"
          >
            <Flame size={14} fill="#FF9F0A" />
            <span>{player.streak}d</span>
          </Link>

          {/* Level & XP Pill */}
          <Link
            to="/profile"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(79, 140, 255, 0.12)',
              border: '1px solid rgba(79, 140, 255, 0.25)',
              borderRadius: '999px',
              padding: '4px 12px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#60A5FA'
            }}
          >
            <span style={{ fontWeight: 700 }}>Lv {player.level}</span>
            <div
              style={{
                width: '40px',
                height: '5px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '999px',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: `${levelInfo.progressPercent}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #4F8CFF, #8B5CF6)'
                }}
              />
            </div>
            <span style={{ color: '#93C5FD', fontSize: '11px' }}>{player.xp} XP</span>
          </Link>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              width: '34px',
              height: '34px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: settings.sound ? '#F5F5F7' : '#71717A',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            title={settings.sound ? 'Mute Audio' : 'Enable Audio'}
          >
            {settings.sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          {/* Player Avatar */}
          <Link
            to="/profile"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              textDecoration: 'none'
            }}
          >
            {player.avatar || '👨‍💻'}
          </Link>
        </div>
      </div>
    </header>
  );
}
