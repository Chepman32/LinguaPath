import {openDatabase, SQLiteDatabase} from 'react-native-sqlite-storage';
import {Language} from '@/types';

const db = openDatabase({name: 'linguapath.db'});

export const getAllLanguages = async (): Promise<Language[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM languages ORDER BY name',
        [],
        (_, {rows}) => {
          const languages: Language[] = [];
          for (let i = 0; i < rows.length; i++) {
            const row = rows.item(i);
            languages.push({
              code: row.code,
              name: row.name,
              nativeName: row.native_name,
              flag: row.flag,
              difficulty: row.difficulty,
              learnerCount: row.learner_count,
              available: row.available === 1,
            });
          }
          resolve(languages);
        },
        (_, error) => {
          reject(error);
          return false;
        },
      );
    });
  });
};

export const getLanguageByCode = async (code: string): Promise<Language | null> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM languages WHERE code = ?',
        [code],
        (_, {rows}) => {
          if (rows.length === 0) {
            resolve(null);
            return;
          }
          const row = rows.item(0);
          resolve({
            code: row.code,
            name: row.name,
            nativeName: row.native_name,
            flag: row.flag,
            difficulty: row.difficulty,
            learnerCount: row.learner_count,
            available: row.available === 1,
          });
        },
        (_, error) => {
          reject(error);
          return false;
        },
      );
    });
  });
};

export const insertLanguage = async (language: Language): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `INSERT OR REPLACE INTO languages
         (code, name, native_name, flag, difficulty, learner_count, available)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          language.code,
          language.name,
          language.nativeName,
          language.flag,
          language.difficulty,
          language.learnerCount,
          language.available ? 1 : 0,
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
