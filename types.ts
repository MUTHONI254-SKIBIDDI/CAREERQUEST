
export enum AppState {
  LANDING = 'LANDING',
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  MAP = 'MAP',
  BRIEFING = 'BRIEFING',
  LESSON = 'LESSON',
  SUMMARY = 'SUMMARY',
  SKILL_TREE = 'SKILL_TREE'
}

export type Difficulty = 'Beginner' | 'Intermediate' | 'Hard' | 'Legendary';

export interface UserProfile {
  name: string;
  age: number;
  birthday: string; // ISO date string
  lastAgeUpdateYear: number;
}

export interface LevelStatus {
  stars: number;
  isLocked: boolean;
}

export type CareerProgress = Record<string, Record<string, LevelStatus>>;

export interface Career {
  id: string;
  name: string;
  icon: string;
  color: string;
  borderColor: string;
  description: string;
  levels: CareerLevel[];
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  rank: number;
  maxRank: number;
  costPerRank: number;
  unlocked: boolean;
  prerequisiteId?: string;
}

export interface CareerLevel {
  id: string;
  title: string;
  isLocked: boolean;
  type: 'intro' | 'challenge' | 'exam';
  difficulty: Difficulty;
  stars: number;
}

export interface DailyQuest {
  id: string;
  description: string;
  goal: number;
  current: number;
  rewardGems: number;
  rewardXp: number;
  isClaimed: boolean;
  type: 'lesson' | 'xp' | 'stars' | 'briefing';
}

export interface UserStats {
  xp: number;
  streak: number;
  hearts: number;
  gems: number;
  dailyQuests: DailyQuest[];
  lastQuestRefresh?: string; // ISO date
  lastLessonDate?: string; // ISO date
}

export interface ClinicalAction {
  id: string;
  label: string;
  icon: string;
  category: 'Diagnostic' | 'Treatment' | 'Observation';
  fact: string;
}

export interface MedicineCase {
  id: string;
  patientName: string;
  patientEmoji: string;
  symptoms: string;
  vitalSigns: {
    temp: string;
    pulse: string;
    bp: string;
  };
  correctActionId: string;
  explanation: string;
  distractors: string[]; 
}

export interface BriefingContent {
  videoTitle: string;
  script: string[];
  visualDescription: string;
  equipmentFocus: {
    name: string;
    description: string;
    emoji: string;
  }[];
}

export interface LessonQuestion {
  id: string;
  question: string;
  scenario: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
