// ==========================================================================
// AlgoSimple Level Up Celebration Modal
// ==========================================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, ArrowRight } from 'lucide-react';
import Modal from '../common/Modal';
import AnimatedButton from '../common/AnimatedButton';
import { useGame } from '../../context/GameContext';

export default function LevelUpModal() {
  const { levelUpModal, setLevelUpModal } = useGame();

  if (!levelUpModal) return null;

  return (
    <Modal
      isOpen={Boolean(levelUpModal)}
      onClose={() => setLevelUpModal(null)}
      maxWidth="480px"
      showClose={true}
    >
      <div style={{ textAlign: 'center', padding: '12px 0' }}>
        {/* Animated Level Badge */}
        <div
          style={{
            position: 'relative',
            width: '110px',
            height: '110px',
            margin: '0 auto 24px auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.15, 1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              inset: -12,
              background: 'radial-gradient(circle, rgba(255, 215, 0, 0.35) 0%, rgba(245, 158, 11, 0.1) 70%, transparent 100%)',
              borderRadius: '50%',
              filter: 'blur(20px)'
            }}
          />

          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 12, stiffness: 220 }}
            style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 35px rgba(245, 158, 11, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.4)',
              zIndex: 2
            }}
          >
            <Award size={28} color="#FFFFFF" />
            <span style={{ fontSize: '20px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1 }}>
              {levelUpModal.newLevel}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#F59E0B'
            }}
          >
            Ascension Complete
          </span>

          <h2
            style={{
              fontSize: '28px',
              fontWeight: 800,
              color: '#FFFFFF',
              marginTop: '4px',
              marginBottom: '10px'
            }}
          >
            Level {levelUpModal.newLevel} Reached!
          </h2>

          <p style={{ fontSize: '14px', color: '#A1A1AA', marginBottom: '24px' }}>
            Your computational capacity has expanded. New algorithmic parameters and challenging territories have unlocked across the realm.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '24px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '12px 20px',
              marginBottom: '28px'
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: '#71717A', textTransform: 'uppercase', fontWeight: 600 }}>
                Previous Level
              </div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#D4D4D8' }}>
                Level {levelUpModal.oldLevel}
              </div>
            </div>
            <div style={{ width: '1px', background: 'rgba(255, 255, 255, 0.1)' }} />
            <div>
              <div style={{ fontSize: '11px', color: '#71717A', textTransform: 'uppercase', fontWeight: 600 }}>
                Total XP
              </div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#60A5FA', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Zap size={15} fill="#60A5FA" /> {levelUpModal.totalXP}
              </div>
            </div>
          </div>
        </motion.div>

        <AnimatedButton
          variant="primary"
          size="lg"
          style={{ width: '100%' }}
          onClick={() => setLevelUpModal(null)}
          icon={<ArrowRight size={18} />}
        >
          Continue Adventure
        </AnimatedButton>
      </div>
    </Modal>
  );
}
