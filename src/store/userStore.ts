import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {UserProfile, UserGoal, UserStats, Achievement} from '@/types';

interface UserState {
  profile: UserProfile | null;
  goal: UserGoal | null;
  stats: UserStats;
  achievements: Achievement[];
  onboardingCompleted: boolean;

  setProfile: (profile: UserProfile) => void;
  setGoal: (goal: UserGoal) => void;
  updateStats: (stats: Partial<UserStats>) => void;
  addXP: (xp: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  unlockAchievement: (achievementId: string) => void;
  completeOnboarding: () => void;
  addTargetLanguage: (languageCode: string) => void;
  removeTargetLanguage: (languageCode: string) => void;
}

const initialStats: UserStats = {
  totalXP: 0,
  currentLevel: 'A1 Beginner',
  xpToNextLevel: 500,
  wordsLearned: 0,
  lessonsCompleted: 0,
  currentStreak: 0,
  longestStreak: 0,
  totalMinutes: 0,
  accuracyRate: 0,
};

const calculateLevel = (xp: number): {level: string; xpToNext: number} => {
  if (xp < 500) return {level: 'A1 Beginner', xpToNext: 500 - xp};
  if (xp < 1500) return {level: 'A2 Elementary', xpToNext: 1500 - xp};
  if (xp < 3000) return {level: 'B1 Intermediate', xpToNext: 3000 - xp};
  if (xp < 5000) return {level: 'B2 Upper Intermediate', xpToNext: 5000 - xp};
  if (xp < 8000) return {level: 'C1 Advanced', xpToNext: 8000 - xp};
  return {level: 'C2 Proficient', xpToNext: 0};
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: null,
      goal: null,
      stats: initialStats,
      achievements: [],
      onboardingCompleted: false,

      setProfile: (profile: UserProfile) => {
        set({profile});
      },

      setGoal: (goal: UserGoal) => {
        set({goal});
      },

      updateStats: (statsUpdate: Partial<UserStats>) => {
        set(state => ({
          stats: {...state.stats, ...statsUpdate},
        }));
      },

      addXP: (xp: number) => {
        set(state => {
          const newXP = state.stats.totalXP + xp;
          const {level, xpToNext} = calculateLevel(newXP);
          return {
            stats: {
              ...state.stats,
              totalXP: newXP,
              currentLevel: level,
              xpToNextLevel: xpToNext,
            },
          };
        });
      },

      incrementStreak: () => {
        set(state => {
          const newStreak = state.stats.currentStreak + 1;
          const longestStreak = Math.max(newStreak, state.stats.longestStreak);
          return {
            stats: {
              ...state.stats,
              currentStreak: newStreak,
              longestStreak,
              lastActivityDate: new Date().toISOString(),
            },
          };
        });
      },

      resetStreak: () => {
        set(state => ({
          stats: {
            ...state.stats,
            currentStreak: 0,
          },
        }));
      },

      unlockAchievement: (achievementId: string) => {
        set(state => {
          const achievements = state.achievements.map(achievement =>
            achievement.id === achievementId
              ? {...achievement, unlockedAt: new Date().toISOString(), progress: 100}
              : achievement,
          );
          return {achievements};
        });
      },

      completeOnboarding: () => {
        set({onboardingCompleted: true});
      },

      addTargetLanguage: (languageCode: string) => {
        set(state => {
          if (!state.profile) return state;
          const targetLanguages = [...state.profile.targetLanguages, languageCode];
          return {
            profile: {...state.profile, targetLanguages},
          };
        });
      },

      removeTargetLanguage: (languageCode: string) => {
        set(state => {
          if (!state.profile) return state;
          const targetLanguages = state.profile.targetLanguages.filter(
            lang => lang !== languageCode,
          );
          return {
            profile: {...state.profile, targetLanguages},
          };
        });
      },
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
