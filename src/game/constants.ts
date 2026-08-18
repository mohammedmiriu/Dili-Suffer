import { MascotSkin, HoverboardItem, PowerupUpgradeLevels } from '../types/game';

export const GAME_CONSTANTS = {
  // Lane Setup
  LANE_DISTANCE: 2.8, // X distance between lanes
  LANES: [-2.8, 0, 2.8] as const, // -1, 0, 1
  LANE_SWITCH_SPEED: 24, // Fast, snappy lerp speed for switching lanes

  // Speeds
  INITIAL_SPEED: 26, // Units per second
  MAX_SPEED: 65,
  ACCELERATION: 0.28, // Speed increase per second
  JETPACK_SPEED: 48,

  // Physics
  GRAVITY: -52,
  JUMP_VELOCITY: 16.5,
  SUPER_JUMP_VELOCITY: 24,
  FAST_FALL_VELOCITY: -40,
  GROUND_Y: 0,
  TRAIN_HEIGHT: 2.7,
  JETPACK_HEIGHT: 7.5,
  SLIDE_DURATION: 0.7, // seconds

  // World Generation
  TRACK_CHUNK_LENGTH: 100,
  RENDER_DISTANCE: 220,
  SPAWN_MIN_INTERVAL: 18,
  SPAWN_MAX_INTERVAL: 36,
  COIN_VALUE: 1,

  // Powerup default base durations (in seconds)
  POWERUP_BASE_DURATIONS: {
    magnet: 10,
    jetpack: 8,
    multiplier: 12,
    super_sneakers: 12,
    shield: 15,
  },
  POWERUP_UPGRADE_BONUS: 2.5, // Extra seconds per upgrade level

  // Scoring
  SCORE_MULTIPLIER_BASE: 1,
  SCORE_DISTANCE_SCALE: 2.0, // Score points per unit moved
};

export const INITIAL_POWERUP_UPGRADES: PowerupUpgradeLevels = {
  magnet: 1,
  jetpack: 1,
  multiplier: 1,
  super_sneakers: 1,
  shield: 1,
};

export const UPGRADE_PRICES = [0, 200, 500, 1200, 2500, 5000]; // Cost for levels 1 -> 5

export const DEFAULT_SKINS: MascotSkin[] = [
  {
    id: 'dlicom-classic',
    name: 'DLICOM Prime',
    description: 'The iconic cyber-blue DLICOM robot mascot ready for subway surfing.',
    price: 0,
    unlocked: true,
    colorScheme: {
      primary: '#0ea5e9', // Sky blue
      secondary: '#0284c7', // Darker blue
      glow: '#38bdf8', // Cyan glow
      accent: '#f8fafc', // Clean white
      visor: '#00f5ff', // Neon cyan eyes
    },
    iconEmoji: '🤖',
  },
  {
    id: 'dlicom-neon-surge',
    name: 'Neon Cyberpunk',
    description: 'Infused with high-voltage magenta plasma circuits.',
    price: 350,
    unlocked: false,
    colorScheme: {
      primary: '#ec4899', // Hot Pink
      secondary: '#9333ea', // Purple
      glow: '#f43f5e', // Rose neon
      accent: '#18181b', // Obsidian
      visor: '#ff007f', // Neon pink
    },
    iconEmoji: '⚡',
  },
  {
    id: 'dlicom-gold-titanium',
    name: 'Gold Titanium',
    description: 'Forged from ultra-pure aurum alloy for the elite high-scorers.',
    price: 1000,
    unlocked: false,
    colorScheme: {
      primary: '#eab308', // Gold
      secondary: '#ca8a04', // Dark Gold
      glow: '#fef08a', // Yellow glow
      accent: '#451a03', // Deep bronze
      visor: '#ffffff', // Radiant white
    },
    iconEmoji: '👑',
  },
  {
    id: 'dlicom-stealth-black',
    name: 'Shadow Stealth',
    description: 'Matte carbon fiber exoskeleton with emerald laser optics.',
    price: 600,
    unlocked: false,
    colorScheme: {
      primary: '#18181b', // Matte dark
      secondary: '#27272a', // Zinc dark
      glow: '#10b981', // Emerald glow
      accent: '#059669', // Deep emerald
      visor: '#34d399', // Bright emerald
    },
    iconEmoji: '🥷',
  },
  {
    id: 'dlicom-arcade-80s',
    name: 'Retro 80s Voxel',
    description: 'Nostalgic synthwave palette with electric orange and cyan.',
    price: 800,
    unlocked: false,
    colorScheme: {
      primary: '#f97316', // Bright Orange
      secondary: '#c2410c', // Rust
      glow: '#06b6d4', // Cyan laser
      accent: '#7c3aed', // Violet
      visor: '#22d3ee', // Cyan
    },
    iconEmoji: '👾',
  },
];

export const DEFAULT_HOVERBOARDS: HoverboardItem[] = [
  {
    id: 'board-cyber-cruiser',
    name: 'Cyber Cruiser',
    description: 'Standard issue high-speed anti-gravity hoverboard with blue ion wake.',
    price: 0,
    unlocked: true,
    color: '#0284c7',
    trailColor: '#38bdf8',
    iconEmoji: '🛹',
  },
  {
    id: 'board-plasma-blade',
    name: 'Plasma Blade',
    description: 'Sleek aerodynamic hoverboard with crimson turbo exhaust jets.',
    price: 450,
    unlocked: false,
    color: '#e11d48',
    trailColor: '#fb7185',
    iconEmoji: '🔥',
  },
  {
    id: 'board-quantum-glider',
    name: 'Quantum Warp Deck',
    description: 'Emits a dazzling violet dimensional particle trail while surfing.',
    price: 900,
    unlocked: false,
    color: '#7c3aed',
    trailColor: '#c084fc',
    iconEmoji: '🌌',
  },
  {
    id: 'board-golden-flash',
    name: 'Aurum Speedster',
    description: 'Pure gold anti-gravity board that shines like a star.',
    price: 1500,
    unlocked: false,
    color: '#eab308',
    trailColor: '#fef08a',
    iconEmoji: '⭐',
  },
];

export const INITIAL_MISSIONS = [
  {
    id: 'mission-1',
    title: 'Coin Collector',
    description: 'Collect 100 Data Coins in runs',
    target: 100,
    current: 0,
    completed: false,
    reward: 150,
    type: 'coins' as const,
  },
  {
    id: 'mission-2',
    title: 'Subway Sprinter',
    description: 'Travel a distance of 1,000 meters in a single run',
    target: 1000,
    current: 0,
    completed: false,
    reward: 200,
    type: 'distance' as const,
  },
  {
    id: 'mission-3',
    title: 'Hurdle Master',
    description: 'Jump over 15 barriers or hurdles',
    target: 15,
    current: 0,
    completed: false,
    reward: 250,
    type: 'jump' as const,
  },
  {
    id: 'mission-4',
    title: 'Train Top Surfer',
    description: 'Run on top of 5 different trains',
    target: 5,
    current: 0,
    completed: false,
    reward: 300,
    type: 'train_roof' as const,
  },
  {
    id: 'mission-5',
    title: 'Hoverboard Hero',
    description: 'Activate the Hoverboard 3 times',
    target: 3,
    current: 0,
    completed: false,
    reward: 200,
    type: 'hoverboard' as const,
  },
];
