// ==========================================================================
// AlgoSimple Achievements Page (Requirement #14)
// Trophies and badges celebrating milestones, speed solves, and secrets
// ==========================================================================

import React from 'react';
import { Award, CheckCircle2, Lock, Sparkles, Zap, Flame, Compass, Eye } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import ProgressBar from '../components/common/ProgressBar';
import { ACHIEVEMENTS } from '../data/achievementsData';
import { useGame } from '../../src/context/GameContext';

export default function AchievementsPage() {
  const { achievements } = useGame();

  const unlockedCount = achievements.length;
  const progressPercent = Math.round((unlockedCount / ACHIEVEMENTS.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#FFD700'
            }}
          >
            Milestones & Honors
          </span>
          <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.025em', marginTop: '4px' }}>
            Achievements
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Unlock accolades as you conquer challenges, uncover dimensional secrets, and climb levels.
          </p>
        </div>

        <div
          style={{
            background: 'rgba(255, 215, 0, 0.1)',
            border: '1px solid rgba(255, 215, 0, 0.25)',
            borderRadius: '16px',
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <Award size={20} color="#FFD700" />
          <div>
            <div style={{ fontSize: '11px', color: '#FCD34D', textTransform: 'uppercase', fontWeight: 600 }}>
              Mastery Progress
            </div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>
              {unlockedCount} of {ACHIEVEMENTS.length} Unlocked ({progressPercent}%)
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar Container */}
      <GlassCard style={{ padding: '20px' }}>
        <ProgressBar
          progress={progressPercent}
          height={10}
          gradient="linear-gradient(90deg, #FFD700 0%, #F59E0B 50%, #EC4899 100%)"
          showLabel
          label="Total Achievement Completion"
        />
      </GlassCard>

      {/* Achievements Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px'
        }}
      >
        {ACHIEVEMENTS.map((ach) => {
          const isUnlocked = achievements.includes(ach.id);

          return (
            <GlassCard
              key={ach.id}
              style={{
                padding: '22px',
                border: isUnlocked
                  ? '1px solid rgba(255, 215, 0, 0.3)'
                  : '1px solid rgba(255, 255, 255, 0.08)',
                background: isUnlocked
                  ? 'linear-gradient(135deg, rgba(30, 26, 18, 0.8) 0%, rgba(20, 20, 26, 0.8) 100%)'
                  : 'rgba(20, 20, 26, 0.65)',
                opacity: isUnlocked ? 1 : 0.75
              }}
              interactive={isUnlocked}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '16px',
                    background: isUnlocked ? 'rgba(255, 215, 0, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${isUnlocked ? 'rgba(255, 215, 0, 0.35)' : 'rgba(255, 255, 255, 0.1)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: isUnlocked ? '0 0 20px rgba(255, 215, 0, 0.3)' : 'none'
                  }}
                >
                  <Award size={22} color={isUnlocked ? '#FFD700' : '#71717A'} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: isUnlocked ? '#FFFFFF' : '#A1A1AA' }}>
                      {ach.title}
                    </h3>
                    <span
                      style={{
                        fontSize: '11px',
                        color: isUnlocked ? '#34C759' : 'var(--text-dim)',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      {isUnlocked ? (
                        <>
                          <CheckCircle2 size={13} color="#34C759" /> Unlocked
                        </>
                      ) : (
                        <>
                          <Lock size={12} /> Locked
                        </>
                      )}
                    </span>
                  </div>

                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '12px' }}>
                    {ach.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        background: 'rgba(255, 255, 255, 0.06)',
                        color: 'var(--text-muted)'
                      }}
                    >
                      {ach.category}
                    </span>

                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#FBBF24', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Zap size={13} fill="#FBBF24" /> +{ach.xpReward} XP
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
