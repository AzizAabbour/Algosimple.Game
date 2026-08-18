// ==========================================================================
// AlgoSimple Algorithm Playground Page (Requirements #9 & #10)
// Step-by-step sorting, searching, and structural topologies visualizer
// ==========================================================================

import React, { useState } from 'react';
import { Activity, Layers, Sparkles } from 'lucide-react';
import AlgorithmVisualizer from '../components/visualizer/AlgorithmVisualizer';
import DataStructureVisualizer from '../components/visualizer/DataStructureVisualizer';
import GlassCard from '../components/common/GlassCard';
import { sound } from '../utils/audio';

export default function VisualizerPage() {
  const [section, setSection] = useState('algorithms'); // 'algorithms' | 'structures'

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
              color: '#8B5CF6'
            }}
          >
            Interactive Sandbox
          </span>
          <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.025em', marginTop: '4px' }}>
            Algorithm Playground
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Watch computational logic execute step-by-step. Inspect memory states, comparison counts, and Big-O efficiency.
          </p>
        </div>

        {/* Section Switcher */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => {
              sound.playClick();
              setSection('algorithms');
            }}
            style={{
              background: section === 'algorithms' ? 'rgba(139, 92, 246, 0.25)' : 'rgba(255, 255, 255, 0.05)',
              border: section === 'algorithms' ? '1px solid rgba(139, 92, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '8px 16px',
              color: section === 'algorithms' ? '#FFFFFF' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Activity size={15} />
            <span>Search & Sort</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setSection('structures');
            }}
            style={{
              background: section === 'structures' ? 'rgba(139, 92, 246, 0.25)' : 'rgba(255, 255, 255, 0.05)',
              border: section === 'structures' ? '1px solid rgba(139, 92, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '8px 16px',
              color: section === 'structures' ? '#FFFFFF' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Layers size={15} />
            <span>Data Structures</span>
          </button>
        </div>
      </div>

      {/* Visualizer Body */}
      {section === 'algorithms' ? (
        <AlgorithmVisualizer initialAlgorithmId="bubble-sort" />
      ) : (
        <DataStructureVisualizer />
      )}
    </div>
  );
}
