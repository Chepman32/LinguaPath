export type ThemeMode = 'light' | 'dark' | 'auto';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  difficulty: 1 | 2 | 3;
  learnerCount: string;
  available: boolean;
}

export interface UserProfile {
  id: string;
  nativeLanguage: string;
  targetLanguages: string[];
  createdAt: string;
  email?: string;
}

export type GoalType = 'travel' | 'career' | 'education' | 'family' | 'interest' | 'other';

export type ProficiencyLevel = 'beginner' | 'elementary' | 'intermediate' | 'advanced';

export interface UserGoal {
  type: GoalType;
  dailyMinutes: number;
  proficiencyLevel: ProficiencyLevel;
}

export interface Word {
  id: string;
  word: string;
  translation: string;
  languageCode: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'adverb' | 'other';
  difficulty: number;
  examples: string[];
  audioUrl?: string;
  imageUrl?: string;
  category: string;
}

export interface VocabularyProgress {
  wordId: string;
  easinessFactor: number;
  interval: number;
  repetitions: number;
  nextReview: string;
  lastReviewed?: string;
  masteryLevel: 'learning' | 'young' | 'mature' | 'mastered';
}

export type QuestionType =
  | 'multiple-choice-translation'
  | 'picture-selection'
  | 'type-translation'
  | 'arrange-words'
  | 'listen-and-type'
  | 'pronunciation';

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  correctAnswer: string;
  options?: string[];
  imageOptions?: string[];
  audioUrl?: string;
  difficulty: number;
  wordId?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  languageCode: string;
  type: 'vocabulary' | 'grammar' | 'listening' | 'speaking' | 'reading' | 'writing' | 'review';
  difficulty: number;
  estimatedMinutes: number;
  xpReward: number;
  questions: Question[];
  thumbnail?: string;
  isLocked: boolean;
  isPremium: boolean;
  prerequisiteLessons?: string[];
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  accuracy: number;
  xpEarned: number;
  stars: 1 | 2 | 3;
  completedAt?: string;
  attempts: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  xpReward: number;
  category: 'learner' | 'polyglot' | 'scholar' | 'perfectionist' | 'dedicated' | 'social';
  requirement: {
    type: string;
    value: number;
  };
  unlockedAt?: string;
  progress: number;
}

export interface UserStats {
  totalXP: number;
  currentLevel: string;
  xpToNextLevel: number;
  wordsLearned: number;
  lessonsCompleted: number;
  currentStreak: number;
  longestStreak: number;
  totalMinutes: number;
  accuracyRate: number;
  lastActivityDate?: string;
}

export interface DailyChallenge {
  id: string;
  name: string;
  description: string;
  type: string;
  requirement: any;
  reward: {
    xp: number;
    coins?: number;
  };
  expiresAt: string;
  completed: boolean;
  progress: number;
}

export interface Settings {
  theme: ThemeMode;
  dailyGoalMinutes: number;
  reminderEnabled: boolean;
  reminderTime?: string;
  audioAutoPlay: boolean;
  showTranslations: boolean;
  soundEffects: boolean;
  hapticFeedback: boolean;
  fontSize: 'small' | 'medium' | 'large';
  animations: 'full' | 'reduced' | 'off';
}

export interface SubscriptionStatus {
  isActive: boolean;
  tier?: 'premium' | 'premium-plus';
  expiresAt?: string;
  autoRenew: boolean;
}

export type AnswerQuality = 0 | 1 | 2 | 3; // Again, Hard, Good, Easy
