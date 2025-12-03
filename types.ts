export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: Date;
  isError?: boolean;
}

export enum AppView {
  HOME = 'HOME',
  DASHBOARD = 'DASHBOARD',
  CLEANUP = 'CLEANUP',
  CHAT = 'CHAT',
  SKILLS = 'SKILLS',
  SETTINGS = 'SETTINGS',
}

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface CleanupResult {
  original: string;
  cleaned: string;
  changes: string[];
  qualityScore: number;
}

export interface AgentSkill {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  category: string;
}