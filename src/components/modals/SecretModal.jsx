// ==========================================================================
// AlgoSimple Secret Easter Egg Modal
// ==========================================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye, ArrowRight, Compass } from 'lucide-react';
import Modal from '../common/Modal';
import AnimatedButton from '../common/AnimatedButton';
import { useGame } from '../../context/GameContext';
import { useNavigate } from 'react-router-dom';

export default function SecretModal() {
  const { secretModal, setSecretModal } = useGame();
  const navigate = useNavigate();

  if (!secretModal) return null;

  return (
    <Modal
      isOpen={Boolean(secretModal)}
      onClose={() => setSecretModal(null)}
      maxWidth="500px"
      showClose={true}
    >
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            margin: '0 auto 20px auto',
            background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
            border: '1px solid rgba(236, 72, 153, 0.4)',
            boxShadow: '0 0 30px rgba(236, 72, 153, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Eye size={36} color="#EC4899" />
        </div>

        <span
          style={{
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            color: '#EC4899'
          }}
        >
          <Sparkles size={13} style={{ display: 'inline', marginRight: '4px' }} /> Secret Dimension
        </span>

        <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#FFFFFF', margin: '6px 0' }}>
          {secretModal.title}
        </h2>

        <p style={{ fontSize: '14px', color: '#D4D4D8', lineHeight: '1.6', marginBottom: '24px' }}>
          {secretModal.description}
        </p>

        <div style={{ display: 'flex', gap: '12px' }}>
          <AnimatedButton
            variant="secondary"
            style={{ flex: 1 }}
            onClick={() => setSecretModal(null)}
          >
            Close
          </AnimatedButton>
          <AnimatedButton
            variant="primary"
            style={{ flex: 1, background: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)' }}
            onClick={() => {
              setSecretModal(null);
              navigate('/challenges/ch-secret-quantum-xor');
            }}
            icon={<ArrowRight size={16} />}
          >
            Play Secret Level
          </AnimatedButton>
        </div>
      </div>
    </Modal>
  );
}
