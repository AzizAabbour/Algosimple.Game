// ==========================================================================
// AlgoSimple Achievement Catalog & Rewards
// ==========================================================================

export const ACHIEVEMENTS = [
  {
    id: 'ach-first-step',
    title: 'First Step',
    description: 'Complete your first programming challenge.',
    icon: 'Footprints',
    color: '#4F8CFF',
    category: 'Progress',
    xpReward: 50,
    check: (state) => (state.progress.completedChallenges || []).length >= 1
  },
  {
    id: 'ach-flow-adept',
    title: 'Flow Master',
    description: 'Solve 3 loop and condition challenges in The Flow zone.',
    icon: 'GitCommit',
    color: '#06B6D4',
    category: 'Mastery',
    xpReward: 100,
    check: (state) => {
      const completed = state.progress.completedChallenges || [];
      const flowIds = ['ch-sum-range', 'ch-fizzBuzz', 'ch-count-digits'];
      return flowIds.filter(id => completed.includes(id)).length >= 2;
    }
  },
  {
    id: 'ach-algo-hunter',
    title: 'Algorithm Hunter',
    description: 'Discover and unlock at least 3 distinct algorithms.',
    icon: 'Compass',
    color: '#8B5CF6',
    category: 'Discovery',
    xpReward: 150,
    check: (state) => (state.progress.discoveredAlgorithms || []).length >= 3
  },
  {
    id: 'ach-problem-solver',
    title: 'Problem Solver',
    description: 'Complete 6 or more challenges across all zones.',
    icon: 'Zap',
    color: '#F59E0B',
    category: 'Progress',
    xpReward: 200,
    check: (state) => (state.progress.completedChallenges || []).length >= 6
  },
  {
    id: 'ach-secret-seeker',
    title: 'Secret Seeker',
    description: 'Uncover a hidden dimensional Easter egg in the AlgoSimple realm.',
    icon: 'Eye',
    color: '#EC4899',
    category: 'Secrets',
    xpReward: 300,
    check: (state) => (state.progress.foundSecrets || []).length >= 1
  },
  {
    id: 'ach-speed-coder',
    title: 'Speed Coder',
    description: 'Solve any challenge with flawless execution in record time.',
    icon: 'Flame',
    color: '#EF4444',
    category: 'Mastery',
    xpReward: 100,
    check: (state) => state.player.fastestSolveSec > 0 && state.player.fastestSolveSec <= 60
  },
  {
    id: 'ach-explorer',
    title: 'Realm Explorer',
    description: 'Unlock 4 or more computational zones in the world map.',
    icon: 'Globe',
    color: '#10B981',
    category: 'Exploration',
    xpReward: 250,
    check: (state) => (state.progress.unlockedZones || []).length >= 4
  },
  {
    id: 'ach-xp-tycoon',
    title: 'Computational Titan',
    description: 'Amass over 1,000 total Experience Points (XP).',
    icon: 'Award',
    color: '#FFD700',
    category: 'Rank',
    xpReward: 200,
    check: (state) => (state.player.xp || 0) >= 1000
  },
  {
    id: 'ach-daily-streak',
    title: 'Daily Dedication',
    description: 'Complete a Daily Challenge and maintain your streak.',
    icon: 'Calendar',
    color: '#3B82F6',
    category: 'Daily',
    xpReward: 150,
    check: (state) => (state.player.dailyCompleted || false) === true
  },
  {
    id: 'ach-grandmaster',
    title: 'Logic Grandmaster',
    description: 'Ascend to Level 5 or higher in the AlgoSimple hierarchy.',
    icon: 'Crown',
    color: '#A855F7',
    category: 'Rank',
    xpReward: 500,
    check: (state) => (state.player.level || 1) >= 5
  }
];
