// ==========================================================================
// AlgoSimple Cinematic Discovery Modal (Requirement #6)
// Celebrates newly unlocked algorithms, zones, and computational matrices
// ==========================================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Unlock, ArrowRight, Compass, Cpu, Layers } from 'lucide-react';
import Modal from '../common/Modal';
import AnimatedButton from '../common/AnimatedButton';
import { useGame } from '../../context/GameContext';

export default function DiscoveryModal() {
  const { discoveryModal, setDiscoveryModal } = useGame();

  if (!discoveryModal) return null;

  const getIcon = () => {
    switch (discoveryModal.type) {
      case 'zone':
        return <Compass size={40} color="#4F8CFF" />;
      case 'algorithm':
        return <Cpu size={40} color="#8B5CF6" />;
      default:
        return <Layers size={40} color="#00F0FF" />;
    }
  };

  return (
    <Modal
      isOpen={Boolean(discoveryModal)}
      onClose={() => setDiscoveryModal(null)}
      maxWidth="500px"
      showClose={true}
    >
      <div style={{ textAlign: 'center', padding: '10px 0 10px 0' }}>
        {/* Glowing Orb Animation */}
        <div
          style={{
            position: 'relative',
            width: '100px',
            height: '100px',
            margin: '0 auto 24px auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <motion.div
            animate={{
              scale: [1, 1.25, 1],
              opacity: [0.4, 0.8, 0.4],
              rotate: 360
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              inset: -10,
              background: 'radial-gradient(circle, rgba(79, 140, 255, 0.4) 0%, rgba(139, 92, 246, 0.1) 70%, transparent 100%)',
              borderRadius: '50%',
              filter: 'blur(16px)'
            }}
          />

          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 14, stiffness: 200 }}
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '24px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 25px rgba(79, 140, 255, 0.3)',
              position: 'relative',
              zIndex: 1
            }}
          >
            {getIcon()}
          </motion.div>
        </div>

        {/* Cinematic Title & Message */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              color: '#4F8CFF',
              marginBottom: '8px'
            }}
          >
            <Sparkles size={14} /> Discovery Unlocked
          </span>

          <h2
            style={{
              fontSize: '26px',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.03em',
              marginBottom: '6px'
            }}
          >
            {discoveryModal.title}
          </h2>

          {discoveryModal.subtitle && (
            <h4
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#A1A1AA',
                marginBottom: '16px'
              }}
            >
              {discoveryModal.subtitle}
            </h4>
          )}

          <p
            style={{
              fontSize: '14px',
              lineHeight: '1.6',
              color: '#D4D4D8',
              marginBottom: '24px',
              padding: '0 10px'
            }}
          >
            {discoveryModal.description}
          </p>

          {discoveryModal.reward && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                background: 'rgba(79, 140, 255, 0.12)',
                border: '1px solid rgba(79, 140, 255, 0.3)',
                borderRadius: '999px',
                color: '#60A5FA',
                fontSize: '13px',
                fontWeight: 600,
                marginBottom: '28px'
              }}
            >
              <Unlock size={14} />
              <span>{discoveryModal.reward}</span>
            </div>
          )}
        </motion.div>

        {/* Action Button */}
        <AnimatedButton
          variant="primary"
          size="lg"
          style={{ width: '100%' }}
          onClick={() => setDiscoveryModal(null)}
          icon={<ArrowRight size={18} />}
        >
          Claim Discovery & Continue
        </AnimatedButton>
      </div>
    </Modal>
  );
}
