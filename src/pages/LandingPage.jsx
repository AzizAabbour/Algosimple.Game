// ==========================================================================
// AlgoSimple Landing Page (Requirement #4)
// Cinematic Hero with interactive Three.js scene, Apple-grade glassmorphism, CTAs
// ==========================================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Compass,
  Cpu,
  Layers,
  Terminal,
  ShieldCheck,
  Zap,
  Activity,
  Code2,
  Unlock
} from 'lucide-react';
import HeroScene3D from '../components/3d/HeroScene3D';
import GlassCard from '../components/common/GlassCard';
import AnimatedButton from '../components/common/AnimatedButton';
import { ZONES } from '../data/zonesData';
import { sound } from '../utils/audio';

export default function LandingPage() {
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Hero Section */}
      <section
        style={{
          minHeight: '85vh',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'center',
          gap: '40px',
          paddingTop: '30px',
          paddingBottom: '60px'
        }}
      >
        {/* Left Column: Cinematic Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Eyebrow Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '999px',
              background: 'rgba(79, 140, 255, 0.12)',
              border: '1px solid rgba(79, 140, 255, 0.28)',
              color: '#60A5FA',
              fontSize: '13px',
              fontWeight: 600,
              marginBottom: '24px',
              boxShadow: '0 0 20px rgba(79, 140, 255, 0.2)'
            }}
          >
            <Sparkles size={15} />
            <span>Interactive Algorithmic Adventure</span>
          </div>

          {/* Main Title */}
          <h1
            style={{
              fontSize: 'clamp(40px, 6vw, 68px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.035em',
              color: '#FFFFFF',
              marginBottom: '20px'
            }}
          >
            Learn Programming.{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #4F8CFF 0%, #8B5CF6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Play. Discover.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 'clamp(16px, 2vw, 19px)',
              lineHeight: 1.6,
              color: 'var(--text-secondary)',
              maxWidth: '540px',
              marginBottom: '36px'
            }}
          >
            Master algorithms and programming logic through interactive challenges,
            3D exploration, step-by-step visualizations, and progressive discovery.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            <Link to="/world" style={{ textDecoration: 'none' }}>
              <AnimatedButton
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} />}
              >
                Start Your Journey
              </AnimatedButton>
            </Link>

            <Link to="/playground" style={{ textDecoration: 'none' }}>
              <AnimatedButton
                variant="secondary"
                size="lg"
                icon={<Activity size={18} />}
              >
                Explore Playground
              </AnimatedButton>
            </Link>
          </div>

          {/* Micro Stats Banner */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              marginTop: '44px',
              paddingTop: '24px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div>
              <div style={{ fontSize: '22px', fontWeight: 800, color: '#FFFFFF' }}>6 Zones</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Progressive Worlds</div>
            </div>
            <div style={{ width: '1px', height: '30px', background: 'rgba(255, 255, 255, 0.1)' }} />
            <div>
              <div style={{ fontSize: '22px', fontWeight: 800, color: '#60A5FA' }}>15+ Algorithms</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Live Visualizations</div>
            </div>
            <div style={{ width: '1px', height: '30px', background: 'rgba(255, 255, 255, 0.1)' }} />
            <div>
              <div style={{ fontSize: '22px', fontWeight: 800, color: '#34C759' }}>Real-time Sandbox</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Zero Config Code Runner</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 3D Holographic Core Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '520px',
              height: '460px',
              position: 'relative'
            }}
          >
            <HeroScene3D />
          </div>
        </motion.div>
      </section>

      {/* Discovery Philosophy Section (Requirement #1) */}
      <section style={{ padding: '60px 0' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#4F8CFF'
            }}
          >
            The Core Philosophy
          </span>
          <h2
            style={{
              fontSize: '34px',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.025em',
              marginTop: '8px',
              marginBottom: '14px'
            }}
          >
            Learn by solving, experimenting, and playing.
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Traditional coding tutorials tell you what to memorize. AlgoSimple gives you a mysterious
            computational universe where every solved problem physically unlocks new territory, hidden algorithms, and mechanics.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}
        >
          <GlassCard style={{ padding: '32px' }} interactive>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '16px',
                background: 'rgba(79, 140, 255, 0.15)',
                border: '1px solid rgba(79, 140, 255, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}
            >
              <Compass size={24} color="#4F8CFF" />
            </div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
              Progressive Discovery
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Solve a variable puzzle to unlock a new zone. Master a loop to awaken a mechanical reactor.
              Every victory expands your map.
            </p>
          </GlassCard>

          <GlassCard style={{ padding: '32px' }} interactive>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '16px',
                background: 'rgba(139, 92, 246, 0.15)',
                border: '1px solid rgba(139, 92, 246, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}
            >
              <Activity size={24} color="#8B5CF6" />
            </div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
              Visual Execution
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Watch comparisons, pointer movements, and memory shifts occur in real time with step-by-step
              micro-animations and Big-O tracking.
            </p>
          </GlassCard>

          <GlassCard style={{ padding: '32px' }} interactive>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '16px',
                background: 'rgba(52, 199, 89, 0.15)',
                border: '1px solid rgba(52, 199, 89, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}
            >
              <Code2 size={24} color="#34C759" />
            </div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
              Native Code Sandbox
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              Write standard JavaScript in an Apple-inspired minimal editor. Run tests safely against automated suites
              with console output.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* World Map Zone Showcase Preview */}
      <section style={{ padding: '40px 0 80px 0' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '32px',
            flexWrap: 'wrap',
            gap: '16px'
          }}
        >
          <div>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#60A5FA'
              }}
            >
              The Computational Realms
            </span>
            <h2 style={{ fontSize: '30px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em', marginTop: '4px' }}>
              Explore the 6 Zones
            </h2>
          </div>

          <Link to="/world" style={{ textDecoration: 'none' }}>
            <AnimatedButton variant="secondary" icon={<ArrowRight size={15} />}>
              Open World Map
            </AnimatedButton>
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '20px'
          }}
        >
          {ZONES.map((zone) => (
            <GlassCard key={zone.id} style={{ padding: '24px' }} interactive>
              <Link to="/world" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      fontFamily: 'var(--font-mono)',
                      color: zone.color
                    }}
                  >
                    ZONE {zone.number}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    Req. Lv {zone.requiredLevel}
                  </span>
                </div>

                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', marginBottom: '6px' }}>
                  {zone.title}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '16px' }}>
                  {zone.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {zone.topics.map((t, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '11px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        color: '#D4D4D8'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
