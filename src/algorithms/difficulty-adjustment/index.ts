/**
 * Difficulty Adjustment Algorithm
 * Dynamically adjusts lesson difficulty based on user performance
 */

export interface PerformanceMetrics {
  accuracy: number; // 0-100
  averageTime: number; // seconds
  streakCount: number;
  recentMistakes: number;
}

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

/**
 * Calculate recommended difficulty based on performance
 */
export const calculateRecommendedDifficulty = (
  metrics: PerformanceMetrics,
  currentDifficulty: DifficultyLevel,
): DifficultyLevel => {
  const {accuracy, averageTime, streakCount, recentMistakes} = metrics;

  let adjustment = 0;

  // Accuracy-based adjustment
  if (accuracy >= 90) {
    adjustment += 1;
  } else if (accuracy < 60) {
    adjustment -= 1;
  }

  // Speed-based adjustment (assumes 30s is average)
  if (averageTime < 20 && accuracy >= 80) {
    adjustment += 0.5;
  } else if (averageTime > 60) {
    adjustment -= 0.5;
  }

  // Streak bonus
  if (streakCount >= 5) {
    adjustment += 0.5;
  }

  // Recent mistakes penalty
  if (recentMistakes >= 3) {
    adjustment -= 1;
  }

  // Calculate new difficulty
  const newDifficulty = Math.max(
    1,
    Math.min(5, currentDifficulty + Math.round(adjustment)),
  ) as DifficultyLevel;

  return newDifficulty;
};

/**
 * Determine if user should advance to next level
 */
export const shouldAdvanceLevel = (metrics: PerformanceMetrics): boolean => {
  const {accuracy, streakCount} = metrics;

  // Requirements: 80%+ accuracy AND 7+ day streak
  return accuracy >= 80 && streakCount >= 7;
};

/**
 * Calculate XP multiplier based on difficulty
 */
export const getXPMultiplier = (difficulty: DifficultyLevel): number => {
  const multipliers: Record<DifficultyLevel, number> = {
    1: 1.0,
    2: 1.2,
    3: 1.5,
    4: 1.8,
    5: 2.0,
  };
  return multipliers[difficulty];
};
