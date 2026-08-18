// ==========================================================================
// AlgoSimple Daily Challenge Page (Requirement #15)
// Live refresh countdown timer, streak multiplier, bonus XP and test runner
// ==========================================================================

import React, { useState, useEffect } from 'react';
import { Calendar, Flame, Zap, Clock, CheckCircle2, Award, Sparkles } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import AnimatedButton from '../components/common/AnimatedButton';
import CodeEditor from '../components/editor/CodeEditor';
import { DAILY_CHALLENGE } from '../data/challengesData';
import { useGame } from '../../src/context/GameContext';
import { sound } from '../utils/audio';

export default function DailyChallengePage() {
  const { player, completeDailyChallenge } = useGame();
  const [timeLeft, setTimeLeft] = useState('');

  // Daily Refresh Countdown Timer (Counting down to midnight UTC)
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const tomorrow = new Date();
      tomorrow.setUTCHours(24, 0, 0, 0);
      const diffMs = tomorrow - now;

      const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diffMs / 1000 / 60) % 60);
      const seconds = Math.floor((diffMs / 1000) % 60);

      setTimeLeft(
        `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`
      );
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handlePass = () => {
    if (!player.dailyCompleted) {
      completeDailyChallenge(DAILY_CHALLENGE.xpReward);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Daily Banner Card */}
      <GlassCard
        style={{
          padding: '28px',
          background: 'linear-gradient(135deg, rgba(255, 159, 10, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)',
          border: '1px solid rgba(255, 159, 10, 0.3)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: '#FF9F0A'
                }}
              >
                <Flame size={14} style={{ display: 'inline', marginRight: '3px' }} fill="#FF9F0A" /> Daily Mission
              </span>
              <span style={{ color: 'var(--text-dim)' }}>•</span>
              <span className="badge badge-medium">Medium</span>
            </div>

            <h1 style={{ fontSize: '30px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em', marginTop: '4px' }}>
              {DAILY_CHALLENGE.title}
            </h1>
            <p style={{ fontSize: '14.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {DAILY_CHALLENGE.subtitle} • Complete before timer expires to boost your daily streak.
            </p>
          </div>

          {/* Countdown Clock & Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                padding: '10px 18px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={12} /> Refreshes in:
              </div>
              <div style={{ fontSize: '16px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#FFFFFF', marginTop: '2px' }}>
                {timeLeft || 'Calculating...'}
              </div>
            </div>

            <div
              style={{
                background: player.dailyCompleted ? 'rgba(52, 199, 89, 0.15)' : 'rgba(79, 140, 255, 0.15)',
                border: `1px solid ${player.dailyCompleted ? 'rgba(52, 199, 89, 0.3)' : 'rgba(79, 140, 255, 0.3)'}`,
                borderRadius: '16px',
                padding: '10px 18px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '11px', color: player.dailyCompleted ? '#34C759' : '#60A5FA', fontWeight: 600 }}>
                {player.dailyCompleted ? 'COMPLETED' : 'REWARD'}
              </div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF', marginTop: '2px' }}>
                +{DAILY_CHALLENGE.xpReward} XP
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Main Split Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '24px'
        }}
      >
        {/* Left: Problem Specs */}
        <GlassCard style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#FFFFFF', marginBottom: '12px' }}>
            Problem Briefing
          </h3>
          <p style={{ fontSize: '14.5px', color: '#E4E4E7', lineHeight: '1.6', marginBottom: '20px' }}>
            {DAILY_CHALLENGE.description}
          </p>

          <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#A1A1AA', textTransform: 'uppercase', marginBottom: '10px' }}>
            Sample Inputs & Outputs
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
            {DAILY_CHALLENGE.testCases.map((tc, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  padding: '10px 14px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12.5px'
                }}
              >
                <div style={{ color: 'var(--text-secondary)' }}>Input: {JSON.stringify(tc.input)}</div>
                <div style={{ color: '#93C5FD' }}>Expected: {JSON.stringify(tc.expected)}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              background: 'rgba(255, 159, 10, 0.08)',
              border: '1px solid rgba(255, 159, 10, 0.2)',
              borderRadius: '14px',
              padding: '14px 16px'
            }}
          >
            <div style={{ fontSize: '12px', color: '#FF9F0A', fontWeight: 700, marginBottom: '4px' }}>
              Streak Multiplier
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Solving the daily puzzle keeps your <strong>{player.streak} day streak</strong> active and yields bonus discovery tokens.
            </div>
          </div>
        </GlassCard>

        {/* Right: Code Sandbox */}
        <div>
          <CodeEditor challenge={DAILY_CHALLENGE} onPass={handlePass} />
        </div>
      </div>
    </div>
  );
}
