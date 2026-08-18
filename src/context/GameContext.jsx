// ==========================================================================
// AlgoSimple Central Game State Context
// Persistent progression, XP calculations, audio triggers, modals & achievements
// ==========================================================================

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { sound } from '../utils/audio';
import { ACHIEVEMENTS } from '../data/achievementsData';
import { ZONES } from '../data/zonesData';
import { CHALLENGES } from '../data/challengesData';

const GameContext = createContext();

const STORAGE_KEY = 'algosimple_player_save_v1';

const INITIAL_STATE = {
  player: {
    username: 'Developer',
    level: 1,
    xp: 0,
    streak: 3,
    lastActiveDate: new Date().toISOString().split('T')[0],
    dailyCompleted: false,
    fastestSolveSec: 0,
    avatar: '👨‍💻'
  },
  progress: {
    completedChallenges: [],
    unlockedZones: ['zone-1'],
    discoveredAlgorithms: ['linear-search'],
    foundSecrets: [],
    visitedNodes: ['zone-1']
  },
  achievements: [],
  settings: {
    sound: true,
    reducedMotion: false,
    fontSize: 14
  }
};

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_STATE,
          ...parsed,
          player: { ...INITIAL_STATE.player, ...parsed.player },
          progress: { ...INITIAL_STATE.progress, ...parsed.progress },
          settings: { ...INITIAL_STATE.settings, ...parsed.settings }
        };
      }
    } catch (e) {
      console.warn('Could not load save from localStorage', e);
    }
    return INITIAL_STATE;
  });

  // Modal queue & active dialogs
  const [discoveryModal, setDiscoveryModal] = useState(null);
  const [levelUpModal, setLevelUpModal] = useState(null);
  const [secretModal, setSecretModal] = useState(null);
  const [toastNotification, setToastNotification] = useState(null);

  // Sync sound settings with audio engine
  useEffect(() => {
    sound.setEnabled(gameState.settings.sound);
  }, [gameState.settings.sound]);

  // Persist state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch (e) {
      console.warn('Failed to save to localStorage', e);
    }
  }, [gameState]);

  // Show quick toast notification
  const showToast = useCallback((title, message, icon = 'Sparkles') => {
    setToastNotification({ title, message, icon, id: Date.now() });
    setTimeout(() => {
      setToastNotification((prev) => (prev?.title === title ? null : prev));
    }, 4000);
  }, []);

  // Compute Level from XP: Each level requires level * 200 XP
  const calculateLevel = (xp) => {
    let lvl = 1;
    let required = 200;
    let accumulated = 0;
    while (xp >= accumulated + required) {
      accumulated += required;
      lvl++;
      required = lvl * 200;
    }
    const currentLevelXP = xp - accumulated;
    const nextLevelXP = required;
    const progressPercent = Math.min(100, Math.round((currentLevelXP / nextLevelXP) * 100));

    return {
      level: lvl,
      currentLevelXP,
      nextLevelXP,
      progressPercent
    };
  };

  // Check achievements after state mutations
  const evaluateAchievements = useCallback((state) => {
    const newlyUnlocked = [];
    ACHIEVEMENTS.forEach((ach) => {
      if (!state.achievements.includes(ach.id)) {
        if (ach.check(state)) {
          newlyUnlocked.push(ach);
        }
      }
    });

    if (newlyUnlocked.length > 0) {
      newlyUnlocked.forEach((ach) => {
        sound.playUnlock();
        showToast(`Achievement Unlocked!`, ach.title, ach.icon);
      });
      return newlyUnlocked.map((a) => a.id);
    }
    return [];
  }, [showToast]);

  // Add XP with automatic Level Up detection
  const addXP = useCallback((amount) => {
    setGameState((prev) => {
      const oldXP = prev.player.xp;
      const newXP = oldXP + amount;
      const oldLevelInfo = calculateLevel(oldXP);
      const newLevelInfo = calculateLevel(newXP);

      let updatedAchievements = [...prev.achievements];

      const updatedState = {
        ...prev,
        player: {
          ...prev.player,
          xp: newXP,
          level: newLevelInfo.level
        }
      };

      if (newLevelInfo.level > oldLevelInfo.level) {
        sound.playLevelUp();
        setLevelUpModal({
          oldLevel: oldLevelInfo.level,
          newLevel: newLevelInfo.level,
          totalXP: newXP
        });
      }

      // Check for newly unlocked zones based on level or XP
      const unlockedZones = [...prev.progress.unlockedZones];
      ZONES.forEach((zone) => {
        if (!unlockedZones.includes(zone.id)) {
          if (newLevelInfo.level >= zone.requiredLevel && newXP >= zone.requiredXP) {
            unlockedZones.push(zone.id);
            sound.playUnlock();
            setDiscoveryModal({
              type: 'zone',
              title: 'New Zone Discovered!',
              subtitle: zone.title,
              description: zone.description,
              reward: zone.discoveryReward
            });
          }
        }
      });

      updatedState.progress.unlockedZones = unlockedZones;

      const newAchs = evaluateAchievements(updatedState);
      if (newAchs.length > 0) {
        updatedState.achievements = [...updatedAchievements, ...newAchs];
      }

      return updatedState;
    });
  }, [evaluateAchievements]);

  // Complete a programming challenge
  const completeChallenge = useCallback((challengeId, durationSec = 60) => {
    const challenge = CHALLENGES.find((c) => c.id === challengeId);
    if (!challenge) return;

    sound.playSuccess();

    setGameState((prev) => {
      const alreadyCompleted = prev.progress.completedChallenges.includes(challengeId);
      const completedChallenges = alreadyCompleted
        ? prev.progress.completedChallenges
        : [...prev.progress.completedChallenges, challengeId];

      const fastest = prev.player.fastestSolveSec === 0
        ? durationSec
        : Math.min(prev.player.fastestSolveSec, durationSec);

      const updatedDiscovered = [...prev.progress.discoveredAlgorithms];
      if (challenge.unlocks?.algorithmId && !updatedDiscovered.includes(challenge.unlocks.algorithmId)) {
        updatedDiscovered.push(challenge.unlocks.algorithmId);
      }

      const updatedState = {
        ...prev,
        player: {
          ...prev.player,
          fastestSolveSec: fastest
        },
        progress: {
          ...prev.progress,
          completedChallenges,
          discoveredAlgorithms: updatedDiscovered
        }
      };

      // Trigger Discovery Modal if challenge has custom unlock
      if (challenge.unlocks && !alreadyCompleted) {
        setTimeout(() => {
          sound.playUnlock();
          setDiscoveryModal({
            type: challenge.unlocks.type || 'discovery',
            title: challenge.unlocks.name,
            subtitle: challenge.title,
            description: challenge.unlocks.message,
            reward: `+${challenge.xpReward} XP Gained`
          });
        }, 400);
      }

      return updatedState;
    });

    // Award XP
    addXP(challenge.xpReward);
  }, [addXP]);

  // Unlock Algorithm directly (e.g. from playground exploration)
  const discoverAlgorithm = useCallback((algoId, algoName) => {
    setGameState((prev) => {
      if (prev.progress.discoveredAlgorithms.includes(algoId)) return prev;
      sound.playUnlock();
      setDiscoveryModal({
        type: 'algorithm',
        title: 'New Algorithm Discovered!',
        subtitle: algoName,
        description: 'You have decrypted the step mechanics and unlocked this algorithm in your interactive playground.',
        reward: '+75 XP Unlocked'
      });

      return {
        ...prev,
        progress: {
          ...prev.progress,
          discoveredAlgorithms: [...prev.progress.discoveredAlgorithms, algoId]
        }
      };
    });
    addXP(75);
  }, [addXP]);

  // Complete Daily Challenge
  const completeDailyChallenge = useCallback((xpReward = 150) => {
    sound.playSuccess();
    setGameState((prev) => ({
      ...prev,
      player: {
        ...prev.player,
        dailyCompleted: true,
        streak: prev.player.streak + 1
      }
    }));
    addXP(xpReward);
    showToast('Daily Challenge Completed!', `+${xpReward} XP & +1 Day Streak!`, 'Flame');
  }, [addXP, showToast]);

  // Trigger Secret Discovery (Easter Egg)
  const triggerSecret = useCallback((secretId = 'quantum-core') => {
    setGameState((prev) => {
      if (prev.progress.foundSecrets.includes(secretId)) {
        showToast('Dimensional Anomaly', 'You have already stabilized this secret anomaly.', 'Sparkles');
        return prev;
      }
      sound.playSecret();
      setSecretModal({
        id: secretId,
        title: 'Hidden Dimension Discovered!',
        subtitle: 'The Secret Quantum XOR Cipher',
        description: 'You touched the hidden matrix core and bent computational spacetime! A legendary secret challenge has appeared.',
        reward: '+300 XP'
      });

      return {
        ...prev,
        progress: {
          ...prev.progress,
          foundSecrets: [...prev.progress.foundSecrets, secretId]
        }
      };
    });
    addXP(300);
  }, [addXP, showToast]);

  // Toggle sound
  const toggleSound = () => {
    setGameState((prev) => {
      const nextSound = !prev.settings.sound;
      sound.setEnabled(nextSound);
      if (nextSound) sound.playClick();
      return {
        ...prev,
        settings: { ...prev.settings, sound: nextSound }
      };
    });
  };

  // Toggle reduced motion
  const toggleReducedMotion = () => {
    sound.playClick();
    setGameState((prev) => ({
      ...prev,
      settings: { ...prev.settings, reducedMotion: !prev.settings.reducedMotion }
    }));
  };

  // Reset all progress
  const resetProgress = () => {
    sound.playClick();
    localStorage.removeItem(STORAGE_KEY);
    setGameState(INITIAL_STATE);
    showToast('Progress Reset', 'Game save state returned to genesis.');
  };

  // Update Avatar or Username
  const updatePlayerProfile = (name, avatar) => {
    sound.playClick();
    setGameState((prev) => ({
      ...prev,
      player: {
        ...prev.player,
        username: name || prev.player.username,
        avatar: avatar || prev.player.avatar
      }
    }));
    showToast('Profile Updated', 'Player identification parameters saved.');
  };

  const levelInfo = calculateLevel(gameState.player.xp);

  return (
    <GameContext.Provider
      value={{
        player: gameState.player,
        progress: gameState.progress,
        achievements: gameState.achievements,
        settings: gameState.settings,
        levelInfo,
        discoveryModal,
        levelUpModal,
        secretModal,
        toastNotification,
        setDiscoveryModal,
        setLevelUpModal,
        setSecretModal,
        addXP,
        completeChallenge,
        discoverAlgorithm,
        completeDailyChallenge,
        triggerSecret,
        toggleSound,
        toggleReducedMotion,
        resetProgress,
        updatePlayerProfile,
        showToast
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
