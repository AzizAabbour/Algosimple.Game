// ==========================================================================
// AlgoSimple Main Application Component
// Routing, Layout Wrapper, Frosted Modals & Ambient iOS 26 Background
// ==========================================================================

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GameProvider, useGame } from './context/GameContext';
import Navbar from './components/navigation/Navbar';
import MobileNav from './components/navigation/MobileNav';
import DiscoveryModal from './components/modals/DiscoveryModal';
import LevelUpModal from './components/modals/LevelUpModal';
import SecretModal from './components/modals/SecretModal';

// Pages
import LandingPage from './pages/LandingPage';
import WorldPage from './pages/WorldPage';
import ChallengesPage from './pages/ChallengesPage';
import ChallengeDetailPage from './pages/ChallengeDetailPage';
import VisualizerPage from './pages/VisualizerPage';
import AchievementsPage from './pages/AchievementsPage';
import ProfilePage from './pages/ProfilePage';
import DailyChallengePage from './pages/DailyChallengePage';

function ToastNotifier() {
  const { toastNotification } = useGame();
  if (!toastNotification) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.9 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        style={{
          position: 'fixed',
          top: '80px',
          right: '24px',
          zIndex: 9999,
          background: 'rgba(23, 23, 30, 0.92)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(79, 140, 255, 0.4)',
          borderRadius: '16px',
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.6), 0 0 20px rgba(79, 140, 255, 0.3)'
        }}
      >
        <div
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: '#4F8CFF',
            boxShadow: '0 0 10px #4F8CFF'
          }}
        />
        <div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>
            {toastNotification.title}
          </div>
          <div style={{ fontSize: '12px', color: '#A1A1AA' }}>
            {toastNotification.message}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function MainLayout() {
  return (
    <div className="app-container">
      {/* Ambient iOS 26 Gradient Lighting Atmosphere */}
      <div className="ambient-bg">
        <div className="ambient-orb-1" />
        <div className="ambient-orb-2" />
        <div className="ambient-orb-3" />
        <div className="ambient-grid" />
      </div>

      {/* Floating Navigation Bars */}
      <Navbar />

      {/* Main Content Area */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/world" element={<WorldPage />} />
          <Route path="/challenges" element={<ChallengesPage />} />
          <Route path="/challenges/:id" element={<ChallengeDetailPage />} />
          <Route path="/playground" element={<VisualizerPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/daily" element={<DailyChallengePage />} />
        </Routes>
      </main>

      {/* Mobile Dock Navigation */}
      <MobileNav />

      {/* Global Modals & Notifications */}
      <DiscoveryModal />
      <LevelUpModal />
      <SecretModal />
      <ToastNotifier />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <MainLayout />
      </BrowserRouter>
    </GameProvider>
  );
}
