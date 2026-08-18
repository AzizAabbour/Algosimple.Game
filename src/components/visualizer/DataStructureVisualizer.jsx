// ==========================================================================
// AlgoSimple Interactive Data Structures Playground (Stack, Queue, BST)
// ==========================================================================

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ArrowDown, ArrowUp, ArrowRight, CornerDownRight, Plus, Trash2, Search, CheckCircle2 } from 'lucide-react';
import GlassCard from '../common/GlassCard';
import AnimatedButton from '../common/AnimatedButton';
import { sound } from '../../utils/audio';

export default function DataStructureVisualizer() {
  const [activeTab, setActiveTab] = useState('stack'); // 'stack' | 'queue' | 'bst'

  // Stack State
  const [stack, setStack] = useState([12, 45, 78]);
  const [stackInput, setStackInput] = useState('');

  // Queue State
  const [queue, setQueue] = useState([10, 20, 30, 40]);
  const [queueInput, setQueueInput] = useState('');

  // BST State
  const [bstNodes, setBstNodes] = useState([
    { val: 50, x: 250, y: 30, left: 30, right: 70 },
    { val: 30, x: 140, y: 100, left: 20, right: 40 },
    { val: 70, x: 360, y: 100, left: 60, right: 85 },
    { val: 20, x: 80, y: 180, left: null, right: null },
    { val: 40, x: 200, y: 180, left: null, right: null },
    { val: 60, x: 300, y: 180, left: null, right: null },
    { val: 85, x: 420, y: 180, left: null, right: null }
  ]);
  const [bstSearchVal, setBstSearchVal] = useState('');
  const [highlightedBstNode, setHighlightedBstNode] = useState(null);

  // Stack Operations
  const handlePush = () => {
    const val = stackInput.trim() !== '' ? Number(stackInput) : Math.floor(Math.random() * 90) + 10;
    if (stack.length >= 8) return;
    sound.playStep();
    setStack([val, ...stack]);
    setStackInput('');
  };

  const handlePop = () => {
    if (stack.length === 0) return;
    sound.playClick();
    setStack(stack.slice(1));
  };

  // Queue Operations
  const handleEnqueue = () => {
    const val = queueInput.trim() !== '' ? Number(queueInput) : Math.floor(Math.random() * 90) + 10;
    if (queue.length >= 8) return;
    sound.playStep();
    setQueue([...queue, val]);
    setQueueInput('');
  };

  const handleDequeue = () => {
    if (queue.length === 0) return;
    sound.playClick();
    setQueue(queue.slice(1));
  };

  // BST Search
  const handleSearchBST = () => {
    const target = Number(bstSearchVal);
    if (!target) return;
    sound.playClick();

    // Traverse and highlight
    const path = [];
    let currentVal = 50;
    while (currentVal !== null) {
      path.push(currentVal);
      if (target === currentVal) break;
      const node = bstNodes.find((n) => n.val === currentVal);
      if (!node) break;
      if (target < currentVal) {
        currentVal = node.left;
      } else {
        currentVal = node.right;
      }
    }

    path.forEach((val, idx) => {
      setTimeout(() => {
        setHighlightedBstNode(val);
        sound.playStep();
        if (idx === path.length - 1 && val === target) {
          sound.playSuccess();
        }
      }, idx * 600);
    });
  };

  return (
    <GlassCard style={{ padding: '24px' }}>
      {/* Tab Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF' }}>
            Data Structure Topology Sandbox
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            Experiment with memory layout, pointer mechanics, and structural constraints.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          {[
            { id: 'stack', label: 'Stack (LIFO)' },
            { id: 'queue', label: 'Queue (FIFO)' },
            { id: 'bst', label: 'Binary Search Tree' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sound.playClick();
                setActiveTab(tab.id);
              }}
              style={{
                background: activeTab === tab.id ? 'rgba(79, 140, 255, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                border: activeTab === tab.id ? '1px solid rgba(79, 140, 255, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '10px',
                padding: '6px 12px',
                color: activeTab === tab.id ? '#60A5FA' : 'var(--text-secondary)',
                fontSize: '12.5px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* STACK VISUALIZER */}
      {activeTab === 'stack' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Controls */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="number"
              placeholder="Value"
              value={stackInput}
              onChange={(e) => setStackInput(e.target.value)}
              style={{
                width: '100px',
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '10px',
                padding: '8px 12px',
                color: '#FFFFFF',
                outline: 'none'
              }}
            />
            <AnimatedButton variant="primary" size="sm" onClick={handlePush} icon={<ArrowDown size={15} />}>
              Push()
            </AnimatedButton>
            <AnimatedButton
              variant="secondary"
              size="sm"
              onClick={handlePop}
              disabled={stack.length === 0}
              icon={<ArrowUp size={15} />}
            >
              Pop()
            </AnimatedButton>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              Capacity: {stack.length} / 8 • Top of Stack: <strong>{stack[0] ?? 'None'}</strong>
            </span>
          </div>

          {/* Stack Container */}
          <div
            style={{
              minHeight: '260px',
              background: 'rgba(10, 10, 14, 0.8)',
              border: '2px dashed rgba(79, 140, 255, 0.3)',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-start',
              padding: '20px',
              gap: '8px'
            }}
          >
            <AnimatePresence>
              {stack.map((item, idx) => (
                <motion.div
                  key={idx + '-' + item}
                  initial={{ opacity: 0, y: -20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6, y: -30 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                  style={{
                    width: '260px',
                    height: '42px',
                    background: idx === 0
                      ? 'linear-gradient(135deg, rgba(79, 140, 255, 0.4) 0%, rgba(139, 92, 246, 0.4) 100%)'
                      : 'rgba(255, 255, 255, 0.08)',
                    border: `1px solid ${idx === 0 ? 'rgba(79, 140, 255, 0.8)' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 16px',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    boxShadow: idx === 0 ? '0 0 15px rgba(79, 140, 255, 0.4)' : 'none'
                  }}
                >
                  <span>{item}</span>
                  {idx === 0 && (
                    <span style={{ fontSize: '11px', color: '#60A5FA', fontWeight: 600 }}>TOP &larr;</span>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {stack.length === 0 && (
              <div style={{ color: 'var(--text-dim)', marginTop: '80px', fontSize: '13px' }}>
                Stack is empty. Click <strong>Push()</strong> to add elements.
              </div>
            )}
          </div>
        </div>
      )}

      {/* QUEUE VISUALIZER */}
      {activeTab === 'queue' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="number"
              placeholder="Value"
              value={queueInput}
              onChange={(e) => setQueueInput(e.target.value)}
              style={{
                width: '100px',
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '10px',
                padding: '8px 12px',
                color: '#FFFFFF',
                outline: 'none'
              }}
            />
            <AnimatedButton variant="primary" size="sm" onClick={handleEnqueue} icon={<Plus size={15} />}>
              Enqueue()
            </AnimatedButton>
            <AnimatedButton
              variant="secondary"
              size="sm"
              onClick={handleDequeue}
              disabled={queue.length === 0}
              icon={<Trash2 size={15} />}
            >
              Dequeue()
            </AnimatedButton>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              Front of Queue: <strong>{queue[0] ?? 'None'}</strong> • Rear: <strong>{queue[queue.length - 1] ?? 'None'}</strong>
            </span>
          </div>

          <div
            style={{
              minHeight: '160px',
              background: 'rgba(10, 10, 14, 0.8)',
              border: '2px dashed rgba(6, 182, 212, 0.3)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              padding: '24px',
              gap: '12px',
              overflowX: 'auto'
            }}
          >
            <span style={{ fontSize: '11px', color: '#34D399', fontWeight: 700 }}>FRONT &rarr;</span>

            <AnimatePresence>
              {queue.map((item, idx) => (
                <motion.div
                  key={idx + '-' + item}
                  initial={{ opacity: 0, x: 40, scale: 0.8 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -40, scale: 0.6 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                  style={{
                    minWidth: '60px',
                    height: '60px',
                    background: idx === 0
                      ? 'linear-gradient(135deg, rgba(6, 182, 212, 0.4) 0%, rgba(59, 130, 246, 0.4) 100%)'
                      : 'rgba(255, 255, 255, 0.08)',
                    border: `1px solid ${idx === 0 ? 'rgba(6, 182, 212, 0.8)' : 'rgba(255, 255, 255, 0.12)'}`,
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    fontSize: '15px',
                    boxShadow: idx === 0 ? '0 0 15px rgba(6, 182, 212, 0.4)' : 'none'
                  }}
                >
                  {item}
                </motion.div>
              ))}
            </AnimatePresence>

            <span style={{ fontSize: '11px', color: '#60A5FA', fontWeight: 700 }}>&larr; REAR</span>
          </div>
        </div>
      )}

      {/* BST VISUALIZER */}
      {activeTab === 'bst' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="number"
              placeholder="Search value (e.g. 60)"
              value={bstSearchVal}
              onChange={(e) => setBstSearchVal(e.target.value)}
              style={{
                width: '180px',
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '10px',
                padding: '8px 12px',
                color: '#FFFFFF',
                outline: 'none'
              }}
            />
            <AnimatedButton variant="primary" size="sm" onClick={handleSearchBST} icon={<Search size={15} />}>
              Search BST
            </AnimatedButton>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
              BST Property: Left &lt; Root &lt; Right
            </span>
          </div>

          <div
            style={{
              height: '260px',
              background: 'rgba(10, 10, 14, 0.8)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              {/* SVG Connector Lines */}
              <line x1="250" y1="50" x2="140" y2="120" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2" />
              <line x1="250" y1="50" x2="360" y2="120" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="2" />
              <line x1="140" y1="120" x2="80" y2="200" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" />
              <line x1="140" y1="120" x2="200" y2="200" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" />
              <line x1="360" y1="120" x2="300" y2="200" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" />
              <line x1="360" y1="120" x2="420" y2="200" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" />
            </svg>

            {/* Render Nodes */}
            {bstNodes.map((node) => {
              const isHighlight = highlightedBstNode === node.val;
              return (
                <motion.div
                  key={node.val}
                  animate={{
                    scale: isHighlight ? 1.25 : 1,
                    backgroundColor: isHighlight ? 'rgba(52, 199, 89, 0.8)' : 'rgba(30, 30, 40, 0.9)'
                  }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  style={{
                    position: 'absolute',
                    left: `${node.x - 20}px`,
                    top: `${node.y}px`,
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    border: `2px solid ${isHighlight ? '#34C759' : 'rgba(139, 92, 246, 0.6)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    fontSize: '13px',
                    boxShadow: isHighlight ? '0 0 25px rgba(52, 199, 89, 0.8)' : '0 4px 10px rgba(0,0,0,0.5)',
                    zIndex: 2
                  }}
                >
                  {node.val}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </GlassCard>
  );
}
