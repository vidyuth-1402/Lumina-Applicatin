export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  IDEATION = 'IDEATION',
  STUDIO = 'STUDIO', // Previously Repurposer
  SCHEDULE = 'SCHEDULE',
}

export enum Platform {
  INSTAGRAM = 'Instagram',
  TIKTOK = 'TikTok',
  LINKEDIN = 'LinkedIn',
  TWITTER = 'X (Twitter)',
  YOUTUBE = 'YouTube',
}

export enum EnergyLevel {
  LOW = 'Low Voltage',
  MEDIUM = 'Balanced',
  HIGH = 'High Voltage'
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  format: string;
  energyLevel: EnergyLevel;
  createdAt: number;
}

// Database Model for a Post
export interface Post {
  id: string;
  ideaId?: string;
  title: string;
  platform: Platform;
  content: string;
  scheduledDate: string; // ISO String
  status: 'Draft' | 'Scheduled' | 'Published';
  createdAt: number;
  updatedAt: number;
}

export interface UserSettings {
  niche: string;
  audience: string;
  tone: string;
}

export interface AnalyticsSummary {
  totalPosts: number;
  scheduledPosts: number;
  platformDistribution: Record<Platform, number>;
  burnoutRisk: 'Low' | 'Moderate' | 'High';
}
