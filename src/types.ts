export type Language = 'en' | 'hi';

export type Page = 'home' | 'auth' | 'dashboard';

export type UserRole = 'admin' | 'volunteer';

export type RiskLevel = 'safe' | 'warning' | 'danger';

export interface MetricData {
  peopleCount: number;
  chaosScore: number;
  riskLevel: RiskLevel;
  lastUpdated: Date;
}

export interface User {
  email: string;
  role: UserRole;
}