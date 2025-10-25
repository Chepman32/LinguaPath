import {openDatabase} from 'react-native-sqlite-storage';
import {Word} from '@/types';

const db = openDatabase({name: 'linguapath.db'});

export const getWordsByLanguage = async (languageCode: string): Promise<Word[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM words WHERE language_code = ? ORDER BY difficulty',
        [languageCode],
        (_, {rows}) => {
          const words: Word[] = [];
          for (let i = 0; i < rows.length; i++) {
            const row = rows.item(i);
            words.push({
              id: row.id,
              word: row.word,
              translation: row.translation,
              languageCode: row.language_code,
              partOfSpeech: row.part_of_speech,
              difficulty: row.difficulty,
              examples: row.examples ? JSON.parse(row.examples) : [],
              audioUrl: row.audio_url,
              imageUrl: row.image_url,
              category: row.category,
            });
          }
          resolve(words);
        },
        (_, error) => {
          reject(error);
          return false;
        },
      );
    });
  });
};

export const getWordsByCategory = async (
  languageCode: string,
  category: string,
): Promise<Word[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM words WHERE language_code = ? AND category = ? ORDER BY difficulty',
        [languageCode, category],
        (_, {rows}) => {
          const words: Word[] = [];
          for (let i = 0; i < rows.length; i++) {
            const row = rows.item(i);
            words.push({
              id: row.id,
              word: row.word,
              translation: row.translation,
              languageCode: row.language_code,
              partOfSpeech: row.part_of_speech,
              difficulty: row.difficulty,
              examples: row.examples ? JSON.parse(row.examples) : [],
              audioUrl: row.audio_url,
              imageUrl: row.image_url,
              category: row.category,
            });
          }
          resolve(words);
        },
        (_, error) => {
          reject(error);
          return false;
        },
      );
    });
  });
};

export const insertWord = async (word: Word): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `INSERT OR REPLACE INTO words
         (id, word, translation, language_code, part_of_speech, difficulty, examples, audio_url, image_url, category)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          word.id,
          word.word,
          word.translation,
          word.languageCode,
          word.partOfSpeech,
          word.difficulty,
          JSON.stringify(word.examples),
          word.audioUrl || null,
          word.imageUrl || null,
          word.category,
        ],
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        },
      );
    });
  });
};

export const searchWords = async (languageCode: string, query: string): Promise<Word[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `SELECT * FROM words
         WHERE language_code = ? AND (word LIKE ? OR translation LIKE ?)
         ORDER BY difficulty LIMIT 50`,
        [languageCode, `%${query}%`, `%${query}%`],
        (_, {rows}) => {
          const words: Word[] = [];
          for (let i = 0; i < rows.length; i++) {
            const row = rows.item(i);
            words.push({
              id: row.id,
              word: row.word,
              translation: row.translation,
              languageCode: row.language_code,
              partOfSpeech: row.part_of_speech,
              difficulty: row.difficulty,
              examples: row.examples ? JSON.parse(row.examples) : [],
              audioUrl: row.audio_url,
              imageUrl: row.image_url,
              category: row.category,
            });
          }
          resolve(words);
        },
        (_, error) => {
          reject(error);
          return false;
        },
      );
    });
  });
};
