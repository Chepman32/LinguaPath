import {Lesson, LessonProgress, UserGoal, UserStats} from '@/types';

/**
 * Lesson Recommendation Engine
 * Recommends lessons based on user goals, progress, and performance
 */

export interface RecommendationScore {
  lessonId: string;
  score: number;
  reason: string;
}

/**
 * Get recommended lessons for the user
 */
export const getRecommendedLessons = (
  allLessons: Lesson[],
  lessonProgress: LessonProgress[],
  userGoal: UserGoal,
  userStats: UserStats,
): Lesson[] => {
  // Score each lesson
  const scoredLessons = allLessons.map(lesson => {
    const score = calculateLessonScore(lesson, lessonProgress, userGoal, userStats);
    return {lesson, score};
  });

  // Sort by score (highest first)
  scoredLessons.sort((a, b) => b.score - a.score);

  // Return top 5 recommendations
  return scoredLessons.slice(0, 5).map(item => item.lesson);
};

/**
 * Calculate recommendation score for a lesson
 */
const calculateLessonScore = (
  lesson: Lesson,
  lessonProgress: LessonProgress[],
  userGoal: UserGoal,
  userStats: UserStats,
): number => {
  let score = 0;

  // Check if lesson is completed
  const progress = lessonProgress.find(p => p.lessonId === lesson.id);
  if (progress?.completed) {
    return -1000; // Don't recommend completed lessons
  }

  // Check if lesson is locked
  if (lesson.isLocked) {
    return -2000; // Don't recommend locked lessons
  }

  // Match lesson type to user goal
  if (userGoal.type === 'travel' && lesson.type === 'vocabulary') {
    score += 20;
  } else if (userGoal.type === 'career' && lesson.type === 'grammar') {
    score += 20;
  }

  // Match difficulty to user level
  const userLevel = getUserDifficultyLevel(userStats.currentLevel);
  const difficultyDiff = Math.abs(lesson.difficulty - userLevel);
  score += (5 - difficultyDiff) * 10; // Prefer lessons close to user level

  // Match estimated time to daily goal
  const timeDiff = Math.abs(lesson.estimatedMinutes - userGoal.dailyMinutes);
  score += (30 - timeDiff) * 2; // Prefer lessons matching time commitment

  // Boost recent lesson types
  const recentType = getMostRecentLessonType(lessonProgress, allLessons);
  if (lesson.type !== recentType) {
    score += 15; // Encourage variety
  }

  // Boost lessons with higher XP rewards
  score += lesson.xpReward / 10;

  // Check prerequisite completion
  if (lesson.prerequisiteLessons && lesson.prerequisiteLessons.length > 0) {
    const prerequisitesCompleted = lesson.prerequisiteLessons.every(prereqId =>
      lessonProgress.some(p => p.lessonId === prereqId && p.completed),
    );
    if (!prerequisitesCompleted) {
      score -= 500; // Heavily penalize if prerequisites not met
    }
  }

  return score;
};

/**
 * Convert user level string to difficulty number
 */
const getUserDifficultyLevel = (level: string): number => {
  if (level.startsWith('A1')) return 1;
  if (level.startsWith('A2')) return 2;
  if (level.startsWith('B1')) return 3;
  if (level.startsWith('B2')) return 4;
  if (level.startsWith('C1') || level.startsWith('C2')) return 5;
  return 1;
};

/**
 * Get the type of the most recently completed lesson
 */
const getMostRecentLessonType = (
  lessonProgress: LessonProgress[],
  allLessons: Lesson[],
): string | null => {
  const completedProgress = lessonProgress
    .filter(p => p.completed && p.completedAt)
    .sort((a, b) => {
      const dateA = new Date(a.completedAt!).getTime();
      const dateB = new Date(b.completedAt!).getTime();
      return dateB - dateA;
    });

  if (completedProgress.length === 0) return null;

  const recentLesson = allLessons.find(l => l.id === completedProgress[0].lessonId);
  return recentLesson?.type || null;
};

/**
 * Get daily lesson recommendations
 */
export const getDailyLessons = (
  allLessons: Lesson[],
  lessonProgress: LessonProgress[],
  userGoal: UserGoal,
  userStats: UserStats,
): Lesson[] => {
  const recommended = getRecommendedLessons(allLessons, lessonProgress, userGoal, userStats);

  // Filter to match daily goal time
  const targetMinutes = userGoal.dailyMinutes;
  const dailyLessons: Lesson[] = [];
  let totalMinutes = 0;

  for (const lesson of recommended) {
    if (totalMinutes + lesson.estimatedMinutes <= targetMinutes + 5) {
      dailyLessons.push(lesson);
      totalMinutes += lesson.estimatedMinutes;
    }
    if (totalMinutes >= targetMinutes) break;
  }

  return dailyLessons;
};
