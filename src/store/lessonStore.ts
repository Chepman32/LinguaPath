import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Lesson, LessonProgress} from '@/types';

interface LessonState {
  lessons: Lesson[];
  lessonProgress: LessonProgress[];
  currentLesson: Lesson | null;

  setLessons: (lessons: Lesson[]) => void;
  setCurrentLesson: (lesson: Lesson | null) => void;
  completeLesson: (lessonId: string, accuracy: number, xpEarned: number, stars: 1 | 2 | 3) => void;
  getLessonProgress: (lessonId: string) => LessonProgress | undefined;
  getRecommendedLessons: () => Lesson[];
}

export const useLessonStore = create<LessonState>()(
  persist(
    (set, get) => ({
      lessons: [],
      lessonProgress: [],
      currentLesson: null,

      setLessons: (lessons: Lesson[]) => {
        set({lessons});
      },

      setCurrentLesson: (lesson: Lesson | null) => {
        set({currentLesson: lesson});
      },

      completeLesson: (
        lessonId: string,
        accuracy: number,
        xpEarned: number,
        stars: 1 | 2 | 3,
      ) => {
        set(state => {
          const existingProgress = state.lessonProgress.find(p => p.lessonId === lessonId);
          const newProgress: LessonProgress = {
            lessonId,
            completed: true,
            accuracy,
            xpEarned,
            stars,
            completedAt: new Date().toISOString(),
            attempts: existingProgress ? existingProgress.attempts + 1 : 1,
          };

          const lessonProgress = existingProgress
            ? state.lessonProgress.map(p => (p.lessonId === lessonId ? newProgress : p))
            : [...state.lessonProgress, newProgress];

          return {lessonProgress};
        });
      },

      getLessonProgress: (lessonId: string) => {
        return get().lessonProgress.find(p => p.lessonId === lessonId);
      },

      getRecommendedLessons: () => {
        const {lessons, lessonProgress} = get();

        // Filter out completed lessons and locked lessons
        return lessons
          .filter(lesson => {
            const progress = lessonProgress.find(p => p.lessonId === lesson.id);
            return !lesson.isLocked && (!progress || !progress.completed);
          })
          .slice(0, 5); // Return top 5 recommendations
      },
    }),
    {
      name: 'lesson-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
