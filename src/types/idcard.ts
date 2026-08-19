export interface DlicomIdData {
  discordName: string;
  xHandle: string;
  followers: string;
  discordUsername: string;
  discordRole: string;
  dateJoined: string;
  pfpImage?: string; // Base64 data URL or image URL
  cardId: string;
  cardTheme: 'half-blue' | 'cyber-cyan' | 'midnight-navy' | 'neon-matrix';
}

export const DEFAULT_ROLES = [
  'Dliever',
  'Decoded',
  'dco'
] as const;

export const INITIAL_ID_DATA: DlicomIdData = {
  discordName: 'Neo Sentinel',
  xHandle: '@dlicom_hero',
  followers: '12.8K',
  discordUsername: 'neo_sentinel#0001',
  discordRole: 'Dliever',
  dateJoined: '2024-04-12',
  pfpImage: '',
  cardId: 'DLI-8924-CYB',
  cardTheme: 'half-blue',
};
