export type Lane = -1 | 0 | 1; // Left, Middle, Right

export type ObstacleType = 
  | 'low_barrier'       // Must jump over
  | 'high_barrier'      // Must slide under
  | 'train_moving'      // Coming towards player
  | 'train_stopped'     // Stationary train with ramp or obstacle
  | 'train_with_ramp'   // Train with launch ramp onto roof
  | 'cyber_pylon'       // Single lane blocker
  | 'laser_gate_low'    // Jump over
  | 'laser_gate_high';  // Slide under

export type PowerupType = 
  | 'magnet' 
  | 'jetpack' 
  | 'multiplier' 
  | 'super_sneakers' 
  | 'shield';

export interface PowerupState {
  type: PowerupType;
  duration: number; // in seconds
  timeLeft: number; // in seconds
  active: boolean;
}

export interface MascotSkin {
  id: string;
  name: string;
  description: string;
  price: number;
  unlocked: boolean;
  colorScheme: {
    primary: string;
    secondary: string;
    glow: string;
    accent: string;
    visor: string;
  };
  iconEmoji: string;
}

export interface HoverboardItem {
  id: string;
  name: string;
  description: string;
  price: number;
  unlocked: boolean;
  color: string;
  trailColor: string;
  speedBoost?: number;
  iconEmoji: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  completed: boolean;
  reward: number; // Coins
  type: 'coins' | 'distance' | 'score' | 'jump' | 'slide' | 'train_roof' | 'hoverboard' | 'powerups';
}

export interface GameStats {
  highScore: number;
  totalCoins: number;
  totalRuns: number;
  totalDistance: number;
  trainsDodged: number;
  powerupsCollected: number;
}

export interface PowerupUpgradeLevels {
  magnet: number;       // Level 1-5
  jetpack: number;      // Level 1-5
  multiplier: number;   // Level 1-5
  super_sneakers: number;// Level 1-5
  shield: number;       // Level 1-5
}

export type GameState = 'MENU' | 'PLAYING' | 'PAUSED' | 'GAMEOVER' | 'SHOP' | 'MISSIONS' | 'SETTINGS';
