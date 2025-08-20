export interface FinancialLiteracyProgress {
  id: string;
  totalLessonsCompleted: number;
  currentStreak: number;
  currentModule: string;
  moduleProgress: number;
  badges: string[];
  lastActivityDate?: string;
}

export interface AchievementBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Module {
  id: string;
  name: string;
  description: string;
  duration: string;
  difficulty: string;
  completed: boolean;
  progress: number;
  lessons: string[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  type: string;
  content: string;
  steps?: {
    title: string;
    content: string;
    type: string;
    options?: string[];
  }[];
}
