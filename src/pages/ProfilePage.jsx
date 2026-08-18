// ==========================================================================
// AlgoSimple Player Profile & Settings Page (Requirements #12 & #13)
// Visual progression stats, level milestones, discovered algorithms gallery, settings
// ==========================================================================

import React, { useState } from 'react';
import {
  User,
  Zap,
  Flame,
  Award,
  Compass,
  Activity,
  CheckCircle2,
  Volume2,
  VolumeX,
  Eye,
  RotateCcw,
  Sparkles,
  Sliders,
  Shield,
  Layers
} from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import ProgressBar from '../components/common/ProgressBar';
import AnimatedButton from '../components/common/AnimatedButton';
import { useGame } from '../../src/context/GameContext';
import { ZONES } from '../data/zonesData';
import { ALGORITHM_DEFINITIONS } from '../data/algorithmsData';
import { CHALLENGES } from '../data/challengesData';
import { sound } from '../utils/audio';

export default function ProfilePage() {
  const {
    player,
    progress,
    achievements,
    levelInfo,
    settings,
    toggleSound,
    toggleReducedMotion,
    resetProgress,
    updatePlayerProfile,
    triggerSecret
  } = useGame();

  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(player.username);
  const [selectedAvatar, setSelectedAvatar] = useState(player.avatar || '👨‍💻');

  const avatarOptions = ['👨‍💻', '👩‍💻', '🧙‍♂️', '🤖', '⚡', '🚀', '🔮', '👾'];

  const handleSaveProfile = () => {
    updatePlayerProfile(nameInput, selectedAvatar);
    setIsEditingName(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Profile Header Hero Card */}
      <GlassCard
        style={{
          padding: '32px',
          background: 'linear-gradient(135deg, rgba(28, 28, 38, 0.9) 0%, rgba(18, 18, 24, 0.9) 100%)'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px'
          }}
        >
          {/* Avatar & User Details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                width: '76px',
                height: '76px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #4F8CFF 0%, #8B5CF6 100%)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '36px',
                boxShadow: '0 0 30px rgba(79, 140, 255, 0.4)',
                cursor: 'pointer'
              }}
              onClick={() => setIsEditingName(true)}
              title="Click to edit avatar"
            >
              {player.avatar || '👨‍💻'}
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {isEditingName ? (
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(79, 140, 255, 0.5)',
                        borderRadius: '8px',
                        padding: '4px 10px',
                        color: '#FFFFFF',
                        fontSize: '18px',
                        fontWeight: 700,
                        outline: 'none'
                      }}
                    />
                    <AnimatedButton variant="primary" size="sm" onClick={handleSaveProfile}>
                      Save
                    </AnimatedButton>
                  </div>
                ) : (
                  <>
                    <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                      {player.username}
                    </h2>
                    <button
                      onClick={() => setIsEditingName(true)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '2px 8px',
                        color: 'var(--text-secondary)',
                        fontSize: '11px',
                        cursor: 'pointer'
                      }}
                    >
                      Edit
                    </button>
                  </>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#60A5FA',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Shield size={14} /> Level {player.level} Programmer
                </span>
                <span style={{ color: 'var(--text-dim)' }}>•</span>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#FF9F0A',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Flame size={14} fill="#FF9F0A" /> {player.streak} Day Streak
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats Counter */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '12px 20px',
                textAlign: 'center',
                minWidth: '100px'
              }}
            >
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#60A5FA' }}>{player.xp}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total XP</div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '12px 20px',
                textAlign: 'center',
                minWidth: '100px'
              }}
            >
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#34C759' }}>
                {progress.completedChallenges.length}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Solved</div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '12px 20px',
                textAlign: 'center',
                minWidth: '100px'
              }}
            >
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#C084FC' }}>
                {progress.discoveredAlgorithms.length}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Algorithms</div>
            </div>
          </div>
        </div>

        {/* Avatar Picker when editing */}
        {isEditingName && (
          <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px', display: 'block' }}>
              Choose your avatar:
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              {avatarOptions.map((av) => (
                <button
                  key={av}
                  onClick={() => setSelectedAvatar(av)}
                  style={{
                    background: selectedAvatar === av ? 'rgba(79, 140, 255, 0.3)' : 'rgba(255, 255, 255, 0.06)',
                    border: selectedAvatar === av ? '2px solid #4F8CFF' : '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    width: '40px',
                    height: '40px',
                    fontSize: '20px',
                    cursor: 'pointer'
                  }}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* XP Level Bar */}
        <div style={{ marginTop: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>
              Level {player.level} Progression
            </span>
            <span style={{ color: '#60A5FA', fontWeight: 600 }}>
              {levelInfo.currentLevelXP} / {levelInfo.nextLevelXP} XP ({levelInfo.progressPercent}%)
            </span>
          </div>
          <ProgressBar progress={levelInfo.progressPercent} height={10} />
        </div>
      </GlassCard>

      {/* Discovered Knowledge & Matrix Galleries */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}
      >
        {/* Discovered Algorithms Gallery */}
        <GlassCard style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={18} color="#8B5CF6" /> Discovered Algorithms
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
              {progress.discoveredAlgorithms.length} / {ALGORITHM_DEFINITIONS.length}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {ALGORITHM_DEFINITIONS.map((algo) => {
              const isDiscovered = progress.discoveredAlgorithms.includes(algo.id);
              return (
                <div
                  key={algo.id}
                  style={{
                    background: isDiscovered ? 'rgba(139, 92, 246, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                    border: `1px solid ${isDiscovered ? 'rgba(139, 92, 246, 0.25)' : 'rgba(255, 255, 255, 0.06)'}`,
                    borderRadius: '12px',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 600, color: isDiscovered ? '#FFFFFF' : '#71717A' }}>
                      {algo.name}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                      Time: {algo.timeComplexity} • Space: {algo.spaceComplexity}
                    </div>
                  </div>

                  <span style={{ fontSize: '11.5px', fontWeight: 600, color: isDiscovered ? '#34C759' : '#52525B' }}>
                    {isDiscovered ? '✓ Decrypted' : '🔒 Locked'}
                  </span>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Unlocked Zones Matrix */}
        <GlassCard style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Compass size={18} color="#4F8CFF" /> Unlocked Zones
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
              {progress.unlockedZones.length} / {ZONES.length}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {ZONES.map((zone) => {
              const isUnlocked = progress.unlockedZones.includes(zone.id);
              return (
                <div
                  key={zone.id}
                  style={{
                    background: isUnlocked ? 'rgba(79, 140, 255, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                    border: `1px solid ${isUnlocked ? 'rgba(79, 140, 255, 0.25)' : 'rgba(255, 255, 255, 0.06)'}`,
                    borderRadius: '12px',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 600, color: isUnlocked ? '#FFFFFF' : '#71717A' }}>
                      Zone {zone.number}: {zone.title}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
                      Req. Level {zone.requiredLevel} • {zone.subtitle}
                    </div>
                  </div>

                  <span style={{ fontSize: '11.5px', fontWeight: 600, color: isUnlocked ? zone.color : '#52525B' }}>
                    {isUnlocked ? '✓ Accessible' : '🔒 Locked'}
                  </span>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Settings & Accessibility Section (Requirements #21 & #27) */}
      <GlassCard style={{ padding: '28px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sliders size={18} color="#60A5FA" /> Preferences & Accessibility
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {/* Sound FX Toggle */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '14px',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF' }}>Procedural Sound FX</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Apple-like tactile chimes and clicks</div>
            </div>

            <button
              onClick={toggleSound}
              style={{
                background: settings.sound ? 'rgba(79, 140, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)',
                border: `1px solid ${settings.sound ? '#4F8CFF' : 'rgba(255, 255, 255, 0.2)'}`,
                borderRadius: '10px',
                padding: '6px 12px',
                color: settings.sound ? '#60A5FA' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 600
              }}
            >
              {settings.sound ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Reduced Motion Toggle */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '14px',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF' }}>Reduce Motion</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Minimize animations for accessibility</div>
            </div>

            <button
              onClick={toggleReducedMotion}
              style={{
                background: settings.reducedMotion ? 'rgba(79, 140, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)',
                border: `1px solid ${settings.reducedMotion ? '#4F8CFF' : 'rgba(255, 255, 255, 0.2)'}`,
                borderRadius: '10px',
                padding: '6px 12px',
                color: settings.reducedMotion ? '#60A5FA' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 600
              }}
            >
              {settings.reducedMotion ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Reset Save State */}
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.06)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: '14px',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#FCA5A5' }}>Reset Progress</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Wipe local storage and restart journey</div>
            </div>

            <AnimatedButton variant="danger" size="sm" onClick={resetProgress} icon={<RotateCcw size={14} />}>
              Reset
            </AnimatedButton>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
