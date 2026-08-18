// ==========================================================================
// AlgoSimple Apple-grade Code Editor & Live Test Runner (Requirements #7 & #8)
// Real-time execution sandbox with test cases, console output, and diffs
// ==========================================================================

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Copy, Check, Terminal, CheckCircle2, XCircle, Clock, AlertTriangle, Lightbulb } from 'lucide-react';
import AnimatedButton from '../common/AnimatedButton';
import { runChallengeCode } from '../../utils/codeRunner';
import { sound } from '../../utils/audio';

export default function CodeEditor({
  challenge,
  onPass,
  onOpenHints
}) {
  const [code, setCode] = useState(challenge.starterCode);
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('tests'); // 'tests' | 'console'
  const textareaRef = useRef(null);

  // Sync code if challenge changes
  useEffect(() => {
    setCode(challenge.starterCode);
    setRunResult(null);
  }, [challenge.id]);

  // Tab key auto-indent support inside textarea
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    sound.playClick();

    const result = await runChallengeCode(code, challenge.testCases, challenge.functionName);
    setRunResult(result);
    setIsRunning(false);

    if (result.passed) {
      sound.playSuccess();
      if (onPass) {
        onPass();
      }
    } else {
      sound.playError();
    }
  };

  const handleReset = () => {
    sound.playClick();
    setCode(challenge.starterCode);
    setRunResult(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    sound.playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 8) }, (_, i) => i + 1);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: 'rgba(15, 15, 20, 0.85)',
        backdropFilter: 'blur(28px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
      }}
    >
      {/* Editor Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 18px',
          background: 'rgba(23, 23, 30, 0.8)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        {/* Window Dots & Filename */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }} />
          </div>
          <span style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', fontWeight: 500 }}>
            {challenge.functionName}.js
          </span>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {onOpenHints && (
            <AnimatedButton
              variant="secondary"
              size="sm"
              onClick={onOpenHints}
              icon={<Lightbulb size={14} color="#F59E0B" />}
              style={{ borderColor: 'rgba(245, 158, 11, 0.3)', color: '#FCD34D' }}
            >
              Hints
            </AnimatedButton>
          )}

          <button
            onClick={handleCopy}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '10px',
              padding: '6px 10px',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '12px'
            }}
            title="Copy Code"
          >
            {copied ? <Check size={13} color="#10B981" /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleReset}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '10px',
              padding: '6px 10px',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '12px'
            }}
            title="Reset to Starter Code"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>

          <AnimatedButton
            variant="primary"
            size="sm"
            onClick={handleRun}
            disabled={isRunning}
            icon={<Play size={14} fill="#FFFFFF" />}
          >
            {isRunning ? 'Running...' : 'Run Tests'}
          </AnimatedButton>
        </div>
      </div>

      {/* Code Textarea Area with Line Numbers */}
      <div style={{ display: 'flex', flex: 1, minHeight: '260px', position: 'relative', overflow: 'hidden' }}>
        {/* Line Numbers Gutter */}
        <div
          style={{
            width: '45px',
            background: 'rgba(10, 10, 14, 0.6)',
            borderRight: '1px solid rgba(255, 255, 255, 0.06)',
            padding: '16px 0',
            textAlign: 'right',
            userSelect: 'none',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: 'var(--text-dim)',
            lineHeight: '22px'
          }}
        >
          {lineNumbers.map((num) => (
            <div key={num} style={{ paddingRight: '12px' }}>
              {num}
            </div>
          ))}
        </div>

        {/* Realtime Code Textarea */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          style={{
            flex: 1,
            background: 'transparent',
            color: '#F5F5F7',
            fontFamily: 'var(--font-mono)',
            fontSize: '13.5px',
            lineHeight: '22px',
            padding: '16px 18px',
            border: 'none',
            outline: 'none',
            resize: 'none',
            tabSize: 2,
            whiteSpace: 'pre',
            overflowX: 'auto',
            overflowY: 'auto'
          }}
        />
      </div>

      {/* Test Output & Console Drawer */}
      <div
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          background: 'rgba(12, 12, 16, 0.95)',
          maxHeight: '260px',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Tab Selector */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 16px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)'
          }}
        >
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setActiveTab('tests')}
              style={{
                background: activeTab === 'tests' ? 'rgba(79, 140, 255, 0.15)' : 'transparent',
                border: activeTab === 'tests' ? '1px solid rgba(79, 140, 255, 0.3)' : '1px solid transparent',
                borderRadius: '8px',
                padding: '4px 10px',
                fontSize: '12px',
                fontWeight: 600,
                color: activeTab === 'tests' ? '#60A5FA' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <CheckCircle2 size={13} />
              <span>Test Results</span>
              {runResult && (
                <span
                  style={{
                    fontSize: '10px',
                    padding: '1px 5px',
                    borderRadius: '6px',
                    background: runResult.passed ? 'rgba(52, 199, 89, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                    color: runResult.passed ? '#34C759' : '#EF4444'
                  }}
                >
                  {runResult.results.filter((r) => r.passed).length}/{runResult.results.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('console')}
              style={{
                background: activeTab === 'console' ? 'rgba(79, 140, 255, 0.15)' : 'transparent',
                border: activeTab === 'console' ? '1px solid rgba(79, 140, 255, 0.3)' : '1px solid transparent',
                borderRadius: '8px',
                padding: '4px 10px',
                fontSize: '12px',
                fontWeight: 600,
                color: activeTab === 'console' ? '#60A5FA' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Terminal size={13} />
              <span>Console Logs</span>
              {runResult?.logs?.length > 0 && (
                <span
                  style={{
                    fontSize: '10px',
                    padding: '1px 5px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#FFFFFF'
                  }}
                >
                  {runResult.logs.length}
                </span>
              )}
            </button>
          </div>

          {runResult && (
            <div style={{ fontSize: '11px', color: runResult.passed ? '#34C759' : '#EF4444', fontWeight: 600 }}>
              {runResult.passed ? '✓ All Tests Passed' : '✕ Test Suite Failed'}
            </div>
          )}
        </div>

        {/* Tab Content Panel */}
        <div style={{ padding: '12px 16px', overflowY: 'auto', maxHeight: '190px' }}>
          {activeTab === 'tests' ? (
            <div>
              {/* If no run yet */}
              {!runResult && (
                <div style={{ color: 'var(--text-dim)', fontSize: '13px', textAlign: 'center', padding: '16px 0' }}>
                  Click <strong>Run Tests</strong> to validate your algorithm against the test suite.
                </div>
              )}

              {/* Execution Error */}
              {runResult?.error && (
                <div
                  style={{
                    background: 'rgba(239, 68, 68, 0.12)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '12px',
                    padding: '10px 14px',
                    color: '#FCA5A5',
                    fontSize: '13px',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '10px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px'
                  }}
                >
                  <AlertTriangle size={16} color="#EF4444" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong>Runtime Error:</strong> {runResult.error}
                  </div>
                </div>
              )}

              {/* Test Case Cards */}
              {runResult?.results && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {runResult.results.map((test) => (
                    <div
                      key={test.id}
                      style={{
                        background: test.passed ? 'rgba(52, 199, 89, 0.06)' : 'rgba(239, 68, 68, 0.06)',
                        border: `1px solid ${test.passed ? 'rgba(52, 199, 89, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
                        borderRadius: '12px',
                        padding: '10px 14px',
                        fontSize: '12.5px',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          {test.passed ? (
                            <CheckCircle2 size={14} color="#34C759" />
                          ) : (
                            <XCircle size={14} color="#EF4444" />
                          )}
                          <span style={{ fontWeight: 600, color: test.passed ? '#86EFAC' : '#FCA5A5' }}>
                            Test Case #{test.id}: {test.passed ? 'PASSED' : 'FAILED'}
                          </span>
                        </div>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{test.duration}</span>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 10px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                        <span style={{ color: 'var(--text-dim)' }}>Input:</span>
                        <span style={{ color: '#E4E4E7' }}>{JSON.stringify(test.input)}</span>

                        <span style={{ color: 'var(--text-dim)' }}>Expected:</span>
                        <span style={{ color: '#93C5FD' }}>{JSON.stringify(test.expected)}</span>

                        <span style={{ color: 'var(--text-dim)' }}>Actual:</span>
                        <span style={{ color: test.passed ? '#86EFAC' : '#FCA5A5' }}>
                          {test.error ? `Error: ${test.error}` : JSON.stringify(test.actual)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Console Logs Tab */
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
              {(!runResult?.logs || runResult.logs.length === 0) ? (
                <div style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '16px 0' }}>
                  No logs recorded. Use <code>console.log(...)</code> in your code to debug.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {runResult.logs.map((log, idx) => (
                    <div key={idx} style={{ color: '#D4D4D8', padding: '2px 0' }}>
                      <span style={{ color: '#71717A' }}>&gt;</span> {log}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
