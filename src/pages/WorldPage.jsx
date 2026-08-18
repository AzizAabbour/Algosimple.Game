// ==========================================================================
// AlgoSimple Interactive World Page (Requirement #5)
// 3D Core Visualizer with 6 Zones, locked states, unlock animations & secrets
// ==========================================================================

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, Unlock, ArrowRight, Sparkles, CheckCircle2, ShieldAlert, Key } from 'lucide-react';
import WorldCore3D from '../components/3d/WorldCore3D';
import GlassCard from '../components/common/GlassCard';
import AnimatedButton from '../components/common/AnimatedButton';
import { ZONES } from '../data/zonesData';
import { CHALLENGES } from '../data/challengesData';
import { useGame } from '../../src/context/GameContext';
import { sound } from '../utils/audio';

export default function WorldPage() {
  const { progress, player, triggerSecret } = useGame();
  const navigate = useNavigate();
  const [selectedZoneId, setSelectedZoneId] = useState('zone-1');

  const selectedZone = ZONES.find((z) => z.id === selectedZoneId) || ZONES[0];
  const isSelectedUnlocked = progress.unlockedZones.includes(selectedZone.id);

  // Challenges in this zone
  const zoneChallenges = CHALLENGES.filter((c) => c.zoneId === selectedZone.id);
  const completedInZone = zoneChallenges.filter((c) =>
    progress.completedChallenges.includes(c.id)
  );

  const handleSelectZone = (zoneId) => {
    setSelectedZoneId(zoneId);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#4F8CFF'
              }}
            >
              Interactive Adventure
            </span>
            <button
              onClick={() => triggerSecret('world-anomaly')}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                opacity: 0.25,
                color: '#EC4899',
                display: 'inline-flex',
                alignItems: 'center',
                padding: '2px'
              }}
              title="A faint quantum anomaly resonates..."
            >
              <Sparkles size={14} />
            </button>
          </div>

          <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.025em', marginTop: '4px' }}>
            The Algorithm Realm
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Explore computational topologies. Complete challenges to stabilize core registers and unlock deeper zones.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '14px',
              padding: '8px 16px',
              fontSize: '13px',
              color: 'var(--text-primary)'
            }}
          >
            Zones Unlocked: <strong>{progress.unlockedZones.length} / {ZONES.length}</strong>
          </div>
        </div>
      </div>

      {/* 3D Holographic Core Canvas */}
      <GlassCard
        style={{
          padding: '20px',
          background: 'rgba(15, 15, 20, 0.75)',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'relative' }}>
          <WorldCore3D
            unlockedZoneIds={progress.unlockedZones}
            onSelectZone={handleSelectZone}
            onSecretTrigger={() => triggerSecret('world-core-reactor')}
          />

          <div
            style={{
              position: 'absolute',
              bottom: '12px',
              left: '16px',
              fontSize: '12px',
              color: 'var(--text-dim)',
              pointerEvents: 'none'
            }}
          >
            💡 Click orbiting nodes to inspect zones • Tap central reactor to investigate anomalies
          </div>
        </div>
      </GlassCard>

      {/* 6 Zones Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px'
        }}
      >
        {ZONES.map((zone) => {
          const isUnlocked = progress.unlockedZones.includes(zone.id);
          const isSelected = selectedZoneId === zone.id;
          const challenges = CHALLENGES.filter((c) => c.zoneId === zone.id);
          const completedCount = challenges.filter((c) =>
            progress.completedChallenges.includes(c.id)
          ).length;

          return (
            <GlassCard
              key={zone.id}
              onClick={() => {
                sound.playClick();
                setSelectedZoneId(zone.id);
              }}
              style={{
                padding: '24px',
                border: isSelected
                  ? `1px solid ${zone.color}`
                  : isUnlocked
                  ? '1px solid rgba(255, 255, 255, 0.1)'
                  : '1px dashed rgba(255, 255, 255, 0.08)',
                background: isSelected
                  ? 'rgba(28, 28, 38, 0.85)'
                  : isUnlocked
                  ? 'rgba(20, 20, 26, 0.7)'
                  : 'rgba(12, 12, 16, 0.5)',
                opacity: isUnlocked ? 1 : 0.75,
                boxShadow: isSelected ? `0 10px 30px ${zone.bgGlow}` : 'none'
              }}
              interactive
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      fontFamily: 'var(--font-mono)',
                      color: isUnlocked ? zone.color : 'var(--text-dim)'
                    }}
                  >
                    ZONE {zone.number}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#A1A1AA' }}>
                    • {zone.subtitle}
                  </span>
                </div>

                {isUnlocked ? (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      background: 'rgba(52, 199, 89, 0.15)',
                      color: '#34C759',
                      fontSize: '11px',
                      fontWeight: 600
                    }}
                  >
                    <Unlock size={12} />
                    <span>Unlocked</span>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      color: '#71717A',
                      fontSize: '11px',
                      fontWeight: 600
                    }}
                  >
                    <Lock size={12} />
                    <span>Req. Lv {zone.requiredLevel}</span>
                  </div>
                )}
              </div>

              <h3 style={{ fontSize: '20px', fontWeight: 800, color: isUnlocked ? '#FFFFFF' : '#71717A', marginBottom: '6px' }}>
                {zone.title}
              </h3>

              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '18px' }}>
                {zone.description}
              </p>

              {/* Topics Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                {zone.topics.map((t, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '11px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      color: isUnlocked ? '#D4D4D8' : '#52525B'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Progress & Enter CTA */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)'
                }}
              >
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  Solved: <strong style={{ color: '#FFFFFF' }}>{completedCount} / {challenges.length}</strong>
                </div>

                {isUnlocked ? (
                  <AnimatedButton
                    variant="primary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/challenges?zone=${zone.id}`);
                    }}
                    icon={<ArrowRight size={14} />}
                    style={{
                      background: zone.accentGradient,
                      boxShadow: `0 4px 15px ${zone.bgGlow}`
                    }}
                  >
                    Enter Zone
                  </AnimatedButton>
                ) : (
                  <span style={{ fontSize: '12px', color: 'var(--text-dim)', fontStyle: 'italic' }}>
                    Reach Lv {zone.requiredLevel} or {zone.requiredXP} XP
                  </span>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
