import {AnswerQuality, VocabularyProgress} from '@/types';

/**
 * SM-2 Spaced Repetition Algorithm
 * Based on SuperMemo SM-2 algorithm for optimal learning intervals
 */

export interface SM2Result {
  interval: number; // Days until next review
  repetitions: number; // Number of successful repetitions
  easinessFactor: number; // Difficulty multiplier (1.3 - 2.5)
  nextReview: string; // ISO date string
  masteryLevel: 'learning' | 'young' | 'mature' | 'mastered';
}

/**
 * Calculate next review based on answer quality
 * @param quality Answer quality (0: Again, 1: Hard, 2: Good, 3: Easy)
 * @param progress Current vocabulary progress
 * @returns Updated SM2 parameters
 */
export const calculateNextReview = (
  quality: AnswerQuality,
  progress: VocabularyProgress,
): SM2Result => {
  let {easinessFactor, interval, repetitions} = progress;

  // Update easiness factor
  easinessFactor = Math.max(
    1.3,
    easinessFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
  );

  // Update repetitions and interval based on quality
  if (quality < 3) {
    // If answer was not "Easy"
    repetitions = 0;
    interval = 1; // Review tomorrow
  } else {
    repetitions += 1;
    if (repetitions === 1) {
      interval = 1; // First review: 1 day
    } else if (repetitions === 2) {
      interval = 6; // Second review: 6 days
    } else {
      interval = Math.round(interval * easinessFactor);
    }
  }

  // Cap interval at 365 days (1 year)
  interval = Math.min(interval, 365);

  // Calculate next review date
  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + interval);

  // Determine mastery level
  const masteryLevel = determineMasteryLevel(interval, repetitions);

  return {
    interval,
    repetitions,
    easinessFactor,
    nextReview: nextReviewDate.toISOString(),
    masteryLevel,
  };
};

/**
 * Determine mastery level based on interval and repetitions
 */
const determineMasteryLevel = (
  interval: number,
  repetitions: number,
): 'learning' | 'young' | 'mature' | 'mastered' => {
  if (repetitions === 0) {
    return 'learning';
  } else if (interval < 21) {
    return 'young';
  } else if (interval < 180) {
    return 'mature';
  } else {
    return 'mastered';
  }
};

/**
 * Calculate initial progress for a new word
 */
export const initializeWordProgress = (wordId: string): VocabularyProgress => {
  return {
    wordId,
    easinessFactor: 2.5, // Default easiness factor
    interval: 0,
    repetitions: 0,
    nextReview: new Date().toISOString(),
    masteryLevel: 'learning',
  };
};

/**
 * Get words due for review
 * @param allProgress All vocabulary progress
 * @returns Array of word IDs due for review
 */
export const getWordsDueForReview = (allProgress: VocabularyProgress[]): string[] => {
  const now = new Date();
  return allProgress
    .filter(progress => new Date(progress.nextReview) <= now)
    .map(progress => progress.wordId);
};

/**
 * Calculate optimal study session size
 * Based on spaced repetition best practices
 */
export const calculateSessionSize = (
  dueWords: number,
  dailyGoalMinutes: number,
): number => {
  // Estimate: 30 seconds per card on average
  const cardsPerMinute = 2;
  const maxCards = dailyGoalMinutes * cardsPerMinute;

  // Minimum 5 cards, maximum based on time available
  return Math.max(5, Math.min(dueWords, maxCards, 50)); // Cap at 50 to avoid fatigue
};

/**
 * Calculate retention rate for a user
 */
export const calculateRetentionRate = (
  allProgress: VocabularyProgress[],
  daysPeriod: number = 30,
): number => {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - daysPeriod);

  const reviewedWords = allProgress.filter(
    progress => progress.lastReviewed && new Date(progress.lastReviewed) >= cutoffDate,
  );

  if (reviewedWords.length === 0) return 0;

  // Words with interval > 7 days are considered "retained"
  const retainedWords = reviewedWords.filter(progress => progress.interval > 7);

  return (retainedWords.length / reviewedWords.length) * 100;
};
