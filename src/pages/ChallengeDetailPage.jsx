// ==========================================================================
// AlgoSimple Challenge Detail Page (Requirements #7 & #8)
// Interactive coding arena with problem breakdown, hints, and sandbox execution
// ==========================================================================

import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Lightbulb, Zap, CheckCircle2, Award, ChevronRight, Compass } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import AnimatedButton from '../components/common/AnimatedButton';
import CodeEditor from '../components/editor/CodeEditor';
import HintModal from '../components/modals/HintModal';
import { CHALLENGES } from '../data/challengesData';
import { ZONES } from '../data/zonesData';
import { useGame } from '../../src/context/GameContext';
import { sound } from '../utils/audio';

export default function ChallengeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { progress, completeChallenge } = useGame();
  const [hintModalOpen, setHintModalOpen] = useState(false);

  const challenge = CHALLENGES.find((c) => c.id === id) || CHALLENGES[0];
  const zone = ZONES.find((z) => z.id === challenge.zoneId);
  const isCompleted = progress.completedChallenges.includes(challenge.id);

  // Find next challenge in sequential path
  const currentIndex = CHALLENGES.findIndex((c) => c.id === challenge.id);
  const nextChallenge = currentIndex < CHALLENGES.length - 1 ? CHALLENGES[currentIndex + 1] : null;

  const handlePass = () => {
    completeChallenge(challenge.id, 45);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Top Header & Navigation Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => {
              sound.playClick();
              navigate('/challenges');
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-secondary)',
              cursor: 'pointer'
            }}
          >
            <ArrowLeft size={16} />
          </button>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: zone ? zone.color : '#EC4899', textTransform: 'uppercase' }}>
                {zone ? `Zone ${zone.number}: ${zone.title}` : 'Secret Anomaly'}
              </span>
              <span style={{ color: 'var(--text-dim)' }}>•</span>
              <span className={`badge badge-${challenge.difficulty.toLowerCase()}`}>
                {challenge.difficulty}
              </span>
              {isCompleted && (
                <span style={{ fontSize: '11px', color: '#34C759', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}>
                  <CheckCircle2 size={12} /> Solved
                </span>
              )}
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em', margin: 0 }}>
              {challenge.title}
            </h1>
          </div>
        </div>

        {/* Right Action: Next Challenge & Reward */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(79, 140, 255, 0.12)',
              border: '1px solid rgba(79, 140, 255, 0.28)',
              color: '#60A5FA',
              fontSize: '12.5px',
              fontWeight: 700
            }}
          >
            <Zap size={14} fill="#60A5FA" />
            <span>+{challenge.xpReward} XP</span>
          </div>

          {nextChallenge && (
            <AnimatedButton
              variant="secondary"
              size="sm"
              onClick={() => {
                navigate(`/challenges/${nextChallenge.id}`);
              }}
              icon={<ChevronRight size={15} />}
            >
              Next Challenge
            </AnimatedButton>
          )}
        </div>
      </div>

      {/* Main Split Layout: Problem Statement on Left, Sandbox on Right */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '20px',
          alignItems: 'stretch'
        }}
      >
        {/* Left Column: Problem Details & Examples */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <GlassCard style={{ padding: '24px', flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF', marginBottom: '10px' }}>
              Problem Description
            </h3>
            <p style={{ fontSize: '14.5px', color: '#E4E4E7', lineHeight: '1.6', marginBottom: '20px' }}>
              {challenge.description}
            </p>

            <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#A1A1AA', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>
              Test Case Examples
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {challenge.testCases.slice(0, 3).map((tc, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.07)',
                    borderRadius: '12px',
                    padding: '10px 14px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12.5px'
                  }}
                >
                  <div style={{ color: 'var(--text-secondary)', marginBottom: '3px' }}>
                    <span style={{ color: 'var(--text-dim)' }}>Input:</span> {JSON.stringify(tc.input)}
                  </div>
                  <div style={{ color: '#93C5FD' }}>
                    <span style={{ color: 'var(--text-dim)' }}>Expected:</span> {JSON.stringify(tc.expected)}
                  </div>
                </div>
              ))}
            </div>

            {/* Concept Info Card */}
            <div
              style={{
                background: 'rgba(79, 140, 255, 0.08)',
                border: '1px solid rgba(79, 140, 255, 0.2)',
                borderRadius: '14px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ fontSize: '11px', color: '#93C5FD', fontWeight: 600, textTransform: 'uppercase' }}>
                  Target Concept
                </div>
                <div style={{ fontSize: '13px', color: '#FFFFFF', fontWeight: 600, marginTop: '2px' }}>
                  {challenge.concept}
                </div>
              </div>

              <AnimatedButton
                variant="secondary"
                size="sm"
                onClick={() => setHintModalOpen(true)}
                icon={<Lightbulb size={14} color="#F59E0B" />}
                style={{ borderColor: 'rgba(245, 158, 11, 0.3)', color: '#FCD34D' }}
              >
                Hints ({challenge.hints.length})
              </AnimatedButton>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Code Editor & Sandbox */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <CodeEditor
            challenge={challenge}
            onPass={handlePass}
            onOpenHints={() => setHintModalOpen(true)}
          />
        </div>
      </div>

      {/* Progressive Hint Modal */}
      <HintModal
        isOpen={hintModalOpen}
        onClose={() => setHintModalOpen(false)}
        hints={challenge.hints}
      />
    </div>
  );
}
