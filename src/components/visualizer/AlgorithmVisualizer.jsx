// ==========================================================================
// AlgoSimple Algorithm Visualizer & Playground (Requirements #9 & #10)
// Step-by-step animated visualizer with pointer tags, comparisons, swaps, Big-O
// ==========================================================================

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  RotateCcw,
  Shuffle,
  Gauge,
  Info,
  CheckCircle2,
  Sliders
} from 'lucide-react';
import AnimatedButton from '../common/AnimatedButton';
import GlassCard from '../common/GlassCard';
import {
  ALGORITHM_DEFINITIONS,
  generateBubbleSortSteps,
  generateSelectionSortSteps,
  generateInsertionSortSteps,
  generateBinarySearchSteps,
  generateLinearSearchSteps
} from '../../data/algorithmsData';
import { sound } from '../../utils/audio';
import { useGame } from '../../context/GameContext';

export default function AlgorithmVisualizer({ initialAlgorithmId = 'bubble-sort' }) {
  const { discoverAlgorithm, progress } = useGame();
  const [selectedAlgoId, setSelectedAlgoId] = useState(initialAlgorithmId);
  const [arrayInput, setArrayInput] = useState([28, 14, 45, 9, 32, 19, 50, 7]);
  const [searchTarget, setSearchTarget] = useState(32);
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeedMs, setPlaybackSpeedMs] = useState(600);
  const timerRef = useRef(null);

  const selectedAlgo = ALGORITHM_DEFINITIONS.find((a) => a.id === selectedAlgoId) || ALGORITHM_DEFINITIONS[0];

  // Re-generate steps when algorithm or input changes
  const buildSteps = () => {
    let generated = [];
    if (selectedAlgoId === 'bubble-sort') {
      generated = generateBubbleSortSteps(arrayInput);
    } else if (selectedAlgoId === 'selection-sort') {
      generated = generateSelectionSortSteps(arrayInput);
    } else if (selectedAlgoId === 'insertion-sort') {
      generated = generateInsertionSortSteps(arrayInput);
    } else if (selectedAlgoId === 'binary-search') {
      generated = generateBinarySearchSteps(arrayInput, Number(searchTarget));
    } else if (selectedAlgoId === 'linear-search') {
      generated = generateLinearSearchSteps(arrayInput, Number(searchTarget));
    }
    setSteps(generated);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  useEffect(() => {
    buildSteps();
    // Auto unlock in discovery when explored
    discoverAlgorithm(selectedAlgoId, selectedAlgo.name);
  }, [selectedAlgoId, arrayInput, searchTarget]);

  // Autoplay effect
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev < steps.length - 1) {
            sound.playStep();
            return prev + 1;
          } else {
            setIsPlaying(false);
            sound.playSuccess();
            return prev;
          }
        });
      }, playbackSpeedMs);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, steps.length, playbackSpeedMs]);

  const handleRandomize = () => {
    sound.playClick();
    const count = 8;
    const newArr = Array.from({ length: count }, () => Math.floor(Math.random() * 55) + 5);
    setArrayInput(newArr);
    if (selectedAlgo.category === 'Searching') {
      setSearchTarget(newArr[Math.floor(Math.random() * newArr.length)]);
    }
  };

  const handleStepForward = () => {
    if (currentStepIndex < steps.length - 1) {
      sound.playStep();
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleStepBack = () => {
    if (currentStepIndex > 0) {
      sound.playClick();
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const currentStep = steps[currentStepIndex] || {
    array: arrayInput,
    highlightIndices: [],
    comparisons: 0,
    swaps: 0,
    message: 'Ready.'
  };

  const maxVal = Math.max(...(currentStep.array || [50]), 50);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Top Selector & Controls Bar */}
      <GlassCard style={{ padding: '16px 20px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px'
          }}
        >
          {/* Algorithm Type Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {ALGORITHM_DEFINITIONS.map((algo) => {
              const active = algo.id === selectedAlgoId;
              const isUnlocked = progress.discoveredAlgorithms.includes(algo.id);
              return (
                <button
                  key={algo.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedAlgoId(algo.id);
                  }}
                  style={{
                    background: active
                      ? 'linear-gradient(135deg, rgba(79, 140, 255, 0.25) 0%, rgba(139, 92, 246, 0.25) 100%)'
                      : 'rgba(255, 255, 255, 0.05)',
                    border: active ? '1px solid rgba(79, 140, 255, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    padding: '8px 14px',
                    color: active ? '#FFFFFF' : 'var(--text-secondary)',
                    fontWeight: active ? 600 : 500,
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span>{algo.name}</span>
                  {isUnlocked && (
                    <span style={{ fontSize: '10px', color: '#34C759' }}>●</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Randomize & Search Target Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {selectedAlgo.category === 'Searching' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Target:</span>
                <input
                  type="number"
                  value={searchTarget}
                  onChange={(e) => setSearchTarget(Number(e.target.value))}
                  style={{
                    width: '60px',
                    background: 'rgba(255, 255, 255, 0.07)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '8px',
                    padding: '4px 8px',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    outline: 'none'
                  }}
                />
              </div>
            )}

            <button
              onClick={handleRandomize}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                padding: '7px 12px',
                color: 'var(--text-primary)',
                fontSize: '12.5px',
                fontWeight: 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Shuffle size={14} />
              <span>Randomize Array</span>
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Main Visualization Arena */}
      <GlassCard
        style={{
          padding: '24px',
          minHeight: '380px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'rgba(18, 18, 24, 0.8)'
        }}
      >
        {/* Arena Top Info & Big-O Metrics Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '16px'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF' }}>
                {selectedAlgo.name}
              </h3>
              <span className="badge badge-medium">{selectedAlgo.category}</span>
            </div>
            <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {selectedAlgo.description}
            </p>
          </div>

          {/* Complexity Badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <div
              style={{
                background: 'rgba(79, 140, 255, 0.1)',
                border: '1px solid rgba(79, 140, 255, 0.25)',
                borderRadius: '10px',
                padding: '4px 10px',
                fontSize: '12px',
                fontFamily: 'var(--font-mono)',
                color: '#60A5FA'
              }}
            >
              Time: <strong>{selectedAlgo.timeComplexity}</strong>
            </div>

            <div
              style={{
                background: 'rgba(139, 92, 246, 0.1)',
                border: '1px solid rgba(139, 92, 246, 0.25)',
                borderRadius: '10px',
                padding: '4px 10px',
                fontSize: '12px',
                fontFamily: 'var(--font-mono)',
                color: '#C084FC'
              }}
            >
              Space: <strong>{selectedAlgo.spaceComplexity}</strong>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                padding: '4px 10px',
                fontSize: '12px',
                color: '#D4D4D8'
              }}
            >
              Comparisons: <strong>{currentStep.comparisons}</strong> | Swaps: <strong>{currentStep.swaps}</strong>
            </div>
          </div>
        </div>

        {/* Array Bars Visualization Canvas */}
        <div
          style={{
            height: '240px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: '12px',
            padding: '24px 0 10px 0',
            position: 'relative'
          }}
        >
          {currentStep.array.map((val, idx) => {
            const isComparing = currentStep.highlightIndices?.includes(idx);
            const isSorted = currentStep.sortedIndices?.includes(idx);
            const isFound = currentStep.foundIndex === idx;
            const isMid = currentStep.mid === idx;
            const heightPercent = Math.max(15, Math.round((val / maxVal) * 100));

            let barBg = 'rgba(79, 140, 255, 0.4)';
            let barBorder = 'rgba(79, 140, 255, 0.6)';
            let barShadow = 'none';

            if (isFound) {
              barBg = 'linear-gradient(180deg, #34C759 0%, #10B981 100%)';
              barBorder = '#34C759';
              barShadow = '0 0 25px rgba(52, 199, 89, 0.7)';
            } else if (isComparing) {
              barBg = 'linear-gradient(180deg, #FF9F0A 0%, #F59E0B 100%)';
              barBorder = '#FF9F0A';
              barShadow = '0 0 20px rgba(255, 159, 10, 0.6)';
            } else if (isMid) {
              barBg = 'linear-gradient(180deg, #8B5CF6 0%, #6366F1 100%)';
              barBorder = '#8B5CF6';
              barShadow = '0 0 20px rgba(139, 92, 246, 0.5)';
            } else if (isSorted) {
              barBg = 'rgba(52, 199, 89, 0.25)';
              barBorder = 'rgba(52, 199, 89, 0.5)';
            }

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  flex: 1,
                  maxWidth: '56px',
                  height: '100%',
                  justifyContent: 'flex-end'
                }}
              >
                {/* Pointer Label above bar */}
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    color: isFound
                      ? '#34C759'
                      : isComparing
                      ? '#FF9F0A'
                      : isMid
                      ? '#A78BFA'
                      : 'var(--text-dim)',
                    height: '16px'
                  }}
                >
                  {isFound ? 'FOUND' : isComparing ? 'COMP' : isMid ? 'MID' : `[${idx}]`}
                </div>

                {/* Animated Height Bar */}
                <motion.div
                  layout
                  animate={{ height: `${heightPercent}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  style={{
                    width: '100%',
                    background: barBg,
                    border: `1px solid ${barBorder}`,
                    borderRadius: '10px 10px 4px 4px',
                    boxShadow: barShadow,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '28px',
                    position: 'relative'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      textShadow: '0 1px 3px rgba(0,0,0,0.8)'
                    }}
                  >
                    {val}
                  </span>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Live Step Explanation Bar */}
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '14px',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Info size={16} color="#60A5FA" />
            <span style={{ fontSize: '13.5px', color: '#E4E4E7', fontFamily: 'var(--font-mono)' }}>
              {currentStep.message}
            </span>
          </div>

          <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            Step {currentStepIndex + 1} of {steps.length}
          </div>
        </div>

        {/* Playback Control Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginTop: '16px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)'
          }}
        >
          {/* Step Back, Play/Pause, Step Forward */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AnimatedButton
              variant="icon"
              onClick={() => {
                sound.playClick();
                setCurrentStepIndex(0);
                setIsPlaying(false);
              }}
              title="Restart from Step 1"
            >
              <RotateCcw size={16} />
            </AnimatedButton>

            <AnimatedButton
              variant="icon"
              onClick={handleStepBack}
              disabled={currentStepIndex === 0}
              title="Step Back"
            >
              <SkipBack size={16} />
            </AnimatedButton>

            <AnimatedButton
              variant="primary"
              onClick={() => setIsPlaying(!isPlaying)}
              icon={isPlaying ? <Pause size={16} fill="#FFFFFF" /> : <Play size={16} fill="#FFFFFF" />}
              style={{ minWidth: '100px' }}
            >
              {isPlaying ? 'Pause' : 'Play'}
            </AnimatedButton>

            <AnimatedButton
              variant="icon"
              onClick={handleStepForward}
              disabled={currentStepIndex >= steps.length - 1}
              title="Step Forward"
            >
              <SkipForward size={16} />
            </AnimatedButton>
          </div>

          {/* Speed Controls (0.5x, 1x, 2x, 4x) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Gauge size={15} color="var(--text-muted)" />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Speed:</span>
            {[
              { label: '0.5x', ms: 1000 },
              { label: '1x', ms: 600 },
              { label: '2x', ms: 300 },
              { label: '4x', ms: 120 }
            ].map((spd) => (
              <button
                key={spd.label}
                onClick={() => {
                  sound.playClick();
                  setPlaybackSpeedMs(spd.ms);
                }}
                style={{
                  background: playbackSpeedMs === spd.ms ? 'rgba(79, 140, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                  border: playbackSpeedMs === spd.ms ? '1px solid rgba(79, 140, 255, 0.4)' : '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '8px',
                  padding: '4px 8px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: playbackSpeedMs === spd.ms ? '#60A5FA' : 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
              >
                {spd.label}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Code Snippet Reference */}
      <GlassCard style={{ padding: '20px' }}>
        <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF', marginBottom: '10px' }}>
          Reference Algorithm Implementation ({selectedAlgo.name})
        </h4>
        <pre
          style={{
            background: 'rgba(10, 10, 14, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '14px 16px',
            fontSize: '13px',
            fontFamily: 'var(--font-mono)',
            color: '#93C5FD',
            overflowX: 'auto',
            lineHeight: '1.6'
          }}
        >
          <code>{selectedAlgo.codeSnippet}</code>
        </pre>
      </GlassCard>
    </div>
  );
}
