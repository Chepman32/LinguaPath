import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Word, VocabularyProgress} from '@/types';

interface VocabularyState {
  words: Word[];
  vocabularyProgress: VocabularyProgress[];

  setWords: (words: Word[]) => void;
  addWord: (word: Word) => void;
  updateProgress: (wordId: string, progress: Partial<VocabularyProgress>) => void;
  getWordsDueForReview: () => string[];
  getWordsByMasteryLevel: (level: 'learning' | 'young' | 'mature' | 'mastered') => Word[];
  searchWords: (query: string) => Word[];
}

export const useVocabularyStore = create<VocabularyState>()(
  persist(
    (set, get) => ({
      words: [],
      vocabularyProgress: [],

      setWords: (words: Word[]) => {
        set({words});
      },

      addWord: (word: Word) => {
        set(state => ({
          words: [...state.words, word],
          vocabularyProgress: [
            ...state.vocabularyProgress,
            {
              wordId: word.id,
              easinessFactor: 2.5,
              interval: 0,
              repetitions: 0,
              nextReview: new Date().toISOString(),
              masteryLevel: 'learning',
            },
          ],
        }));
      },

      updateProgress: (wordId: string, progressUpdate: Partial<VocabularyProgress>) => {
        set(state => {
          const vocabularyProgress = state.vocabularyProgress.map(progress =>
            progress.wordId === wordId ? {...progress, ...progressUpdate} : progress,
          );
          return {vocabularyProgress};
        });
      },

      getWordsDueForReview: () => {
        const now = new Date().toISOString();
        return get().vocabularyProgress
          .filter(progress => progress.nextReview <= now)
          .map(progress => progress.wordId);
      },

      getWordsByMasteryLevel: (level: 'learning' | 'young' | 'mature' | 'mastered') => {
        const wordIds = get()
          .vocabularyProgress.filter(progress => progress.masteryLevel === level)
          .map(progress => progress.wordId);

        return get().words.filter(word => wordIds.includes(word.id));
      },

      searchWords: (query: string) => {
        const lowerQuery = query.toLowerCase();
        return get().words.filter(
          word =>
            word.word.toLowerCase().includes(lowerQuery) ||
            word.translation.toLowerCase().includes(lowerQuery),
        );
      },
    }),
    {
      name: 'vocabulary-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
