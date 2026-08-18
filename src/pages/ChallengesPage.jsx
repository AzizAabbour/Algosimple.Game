// ==========================================================================
// AlgoSimple Challenges Directory Page
// Filter by Zone, Difficulty, Solved state; shows XP rewards and secret links
// ==========================================================================

import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Code, CheckCircle2, Lock, Sparkles, Filter, ArrowRight, Zap, Flame } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import AnimatedButton from '../components/common/AnimatedButton';
import { CHALLENGES } from '../data/challengesData';
import { ZONES } from '../data/zonesData';
import { useGame } from '../../src/context/GameContext';
import { sound } from '../utils/audio';

export default function ChallengesPage() {
  const { progress } = useGame();
  const [searchParams, setSearchParams] = useSearchParams();
  const zoneFilter = searchParams.get('zone') || 'all';
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const filteredChallenges = CHALLENGES.filter((c) => {
    // Exclude secret unless found or explicitly selected
    if (c.zoneId === 'secret' && !progress.foundSecrets.includes('quantum-core') && zoneFilter !== 'secret') {
      return false;
    }
    if (zoneFilter !== 'all' && c.zoneId !== zoneFilter) return false;
    if (difficultyFilter !== 'all' && c.difficulty !== difficultyFilter) return false;
    return true;
  });

  const getDifficultyBadge = (diff) => {
    switch (diff) {
      case 'Easy':
        return <span className="badge badge-easy">Easy</span>;
      case 'Medium':
        return <span className="badge badge-medium">Medium</span>;
      case 'Hard':
        return <span className="badge badge-hard">Hard</span>;
      case 'Expert':
        return <span className="badge badge-expert">Expert</span>;
      default:
        return <span className="badge badge-secret">Secret</span>;
    }
  };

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
              color: '#4F8CFF'
            }}
          >
            Algorithmic Arena
          </span>
          <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.025em', marginTop: '4px' }}>
            Coding Challenges
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Solve interactive algorithmic puzzles. Validate against test suites and earn computational XP.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
            Solved: <strong>{progress.completedChallenges.length} / {CHALLENGES.length}</strong>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <GlassCard style={{ padding: '16px 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
          {/* Zone Selector */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            <button
              onClick={() => {
                sound.playClick();
                setSearchParams({});
              }}
              style={{
                background: zoneFilter === 'all' ? 'rgba(79, 140, 255, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                border: zoneFilter === 'all' ? '1px solid rgba(79, 140, 255, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '10px',
                padding: '6px 12px',
                color: zoneFilter === 'all' ? '#FFFFFF' : 'var(--text-secondary)',
                fontSize: '12.5px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              All Zones
            </button>

            {ZONES.map((zone) => {
              const isSelected = zoneFilter === zone.id;
              const isUnlocked = progress.unlockedZones.includes(zone.id);
              return (
                <button
                  key={zone.id}
                  onClick={() => {
                    sound.playClick();
                    setSearchParams({ zone: zone.id });
                  }}
                  style={{
                    background: isSelected ? 'rgba(79, 140, 255, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                    border: isSelected ? '1px solid rgba(79, 140, 255, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '10px',
                    padding: '6px 12px',
                    color: isSelected ? '#FFFFFF' : isUnlocked ? 'var(--text-secondary)' : '#52525B',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  <span>Z{zone.number}: {zone.title}</span>
                  {!isUnlocked && <Lock size={11} />}
                </button>
              );
            })}
          </div>

          {/* Difficulty Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Difficulty:</span>
            {['all', 'Easy', 'Medium', 'Hard', 'Expert'].map((d) => (
              <button
                key={d}
                onClick={() => {
                  sound.playClick();
                  setDifficultyFilter(d);
                }}
                style={{
                  background: difficultyFilter === d ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  padding: '4px 8px',
                  fontSize: '11.5px',
                  color: difficultyFilter === d ? '#FFFFFF' : 'var(--text-muted)',
                  cursor: 'pointer'
                }}
              >
                {d === 'all' ? 'All' : d}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Challenges Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px'
        }}
      >
        {filteredChallenges.map((ch) => {
          const isCompleted = progress.completedChallenges.includes(ch.id);
          const zoneObj = ZONES.find((z) => z.id === ch.zoneId);
          const isZoneLocked = zoneObj && !progress.unlockedZones.includes(zoneObj.id);

          return (
            <GlassCard
              key={ch.id}
              style={{
                padding: '22px',
                border: isCompleted
                  ? '1px solid rgba(52, 199, 89, 0.3)'
                  : isZoneLocked
                  ? '1px dashed rgba(255, 255, 255, 0.08)'
                  : '1px solid rgba(255, 255, 255, 0.1)',
                background: isCompleted ? 'rgba(20, 30, 24, 0.75)' : 'rgba(20, 20, 26, 0.7)'
              }}
              interactive={!isZoneLocked}
            >
              <Link
                to={isZoneLocked ? '#' : `/challenges/${ch.id}`}
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {getDifficultyBadge(ch.difficulty)}
                    <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
                      {zoneObj ? `Zone ${zoneObj.number}` : 'Secret'}
                    </span>
                  </div>

                  {isCompleted ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: '#34C759',
                        fontSize: '12px',
                        fontWeight: 600
                      }}
                    >
                      <CheckCircle2 size={15} />
                      <span>Solved</span>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: '#60A5FA',
                        fontSize: '12px',
                        fontWeight: 700
                      }}
                    >
                      <Zap size={13} fill="#60A5FA" />
                      <span>+{ch.xpReward} XP</span>
                    </div>
                  )}
                </div>

                <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#FFFFFF', marginBottom: '4px' }}>
                  {ch.title}
                </h3>
                <h5 style={{ fontSize: '12.5px', fontWeight: 500, color: '#A1A1AA', marginBottom: '12px' }}>
                  {ch.subtitle}
                </h5>

                <p
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5',
                    marginBottom: '16px',
                    flex: 1
                  }}
                >
                  {ch.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '12px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)'
                  }}
                >
                  <span style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                    {ch.concept}
                  </span>

                  {isZoneLocked ? (
                    <span style={{ fontSize: '11.5px', color: '#71717A', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Lock size={12} /> Unlock {zoneObj?.title}
                    </span>
                  ) : (
                    <span style={{ fontSize: '12px', color: '#60A5FA', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {isCompleted ? 'Review Solution' : 'Solve Challenge'} &rarr;
                    </span>
                  )}
                </div>
              </Link>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
