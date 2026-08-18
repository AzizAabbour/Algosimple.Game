// ==========================================================================
// AlgoSimple Progressive Multi-Tier Hint System (Requirement #16)
// Step-by-step guidance without giving away the complete solution immediately
// ==========================================================================

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, ChevronRight, Eye, Sparkles } from 'lucide-react';
import Modal from '../common/Modal';
import AnimatedButton from '../common/AnimatedButton';
import { sound } from '../../utils/audio';

export default function HintModal({ isOpen, onClose, hints = [] }) {
  const [unlockedLevel, setUnlockedLevel] = useState(1);

  const handleRevealNext = () => {
    sound.playClick();
    if (unlockedLevel < hints.length) {
      setUnlockedLevel((prev) => prev + 1);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Algorithmic Guidance"
      subtitle="Progressive hints to inspire your problem-solving process"
      maxWidth="540px"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {hints.map((hint, idx) => {
          const isRevealed = idx < unlockedLevel;
          const hintNumber = idx + 1;

          return (
            <div
              key={idx}
              style={{
                background: isRevealed ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                border: isRevealed
                  ? '1px solid rgba(79, 140, 255, 0.3)'
                  : '1px dashed rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                padding: '16px 20px',
                transition: 'all 0.3s ease'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: isRevealed ? '8px' : '0'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: isRevealed ? 'rgba(79, 140, 255, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                      color: isRevealed ? '#60A5FA' : '#71717A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 700
                    }}
                  >
                    {hintNumber}
                  </div>
                  <span
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: isRevealed ? '#FFFFFF' : '#71717A'
                    }}
                  >
                    {idx === 0
                      ? 'Conceptual Angle'
                      : idx === 1
                      ? 'Data Pattern Guidance'
                      : 'Implementation Hint'}
                  </span>
                </div>

                {!isRevealed && (
                  <span style={{ fontSize: '11px', color: '#71717A', fontStyle: 'italic' }}>
                    Locked
                  </span>
                )}
              </div>

              {isRevealed ? (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    fontSize: '14px',
                    lineHeight: '1.6',
                    color: '#E4E4E7',
                    margin: 0
                  }}
                >
                  {hint}
                </motion.p>
              ) : (
                <div style={{ fontSize: '13px', color: '#52525B', fontStyle: 'italic' }}>
                  Click "Reveal Next Hint" when you need a gentle nudge.
                </div>
              )}
            </div>
          );
        })}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', gap: '12px' }}>
          {unlockedLevel < hints.length ? (
            <AnimatedButton
              variant="secondary"
              onClick={handleRevealNext}
              icon={<Eye size={16} />}
              style={{ flex: 1 }}
            >
              Reveal Hint {unlockedLevel + 1}
            </AnimatedButton>
          ) : (
            <div style={{ fontSize: '12px', color: '#34C759', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} /> All available hints unlocked.
            </div>
          )}

          <AnimatedButton variant="primary" onClick={onClose}>
            Back to Code
          </AnimatedButton>
        </div>
      </div>
    </Modal>
  );
}
