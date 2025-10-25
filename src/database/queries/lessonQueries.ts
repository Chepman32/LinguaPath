import {openDatabase} from 'react-native-sqlite-storage';
import {Lesson} from '@/types';

const db = openDatabase({name: 'linguapath.db'});

export const getLessonsByLanguage = async (languageCode: string): Promise<Lesson[]> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM lessons WHERE language_code = ? ORDER BY difficulty',
        [languageCode],
        (_, {rows}) => {
          const lessons: Lesson[] = [];
          for (let i = 0; i < rows.length; i++) {
            const row = rows.item(i);
            lessons.push({
              id: row.id,
              title: row.title,
              description: row.description,
              languageCode: row.language_code,
              type: row.type,
              difficulty: row.difficulty,
              estimatedMinutes: row.estimated_minutes,
              xpReward: row.xp_reward,
              questions: JSON.parse(row.questions),
              thumbnail: row.thumbnail,
              isLocked: row.is_locked === 1,
              isPremium: row.is_premium === 1,
              prerequisiteLessons: row.prerequisite_lessons
                ? JSON.parse(row.prerequisite_lessons)
                : [],
            });
          }
          resolve(lessons);
        },
        (_, error) => {
          reject(error);
          return false;
        },
      );
    });
  });
};

export const getLessonById = async (id: string): Promise<Lesson | null> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM lessons WHERE id = ?',
        [id],
        (_, {rows}) => {
          if (rows.length === 0) {
            resolve(null);
            return;
          }
          const row = rows.item(0);
          resolve({
            id: row.id,
            title: row.title,
            description: row.description,
            languageCode: row.language_code,
            type: row.type,
            difficulty: row.difficulty,
            estimatedMinutes: row.estimated_minutes,
            xpReward: row.xp_reward,
            questions: JSON.parse(row.questions),
            thumbnail: row.thumbnail,
            isLocked: row.is_locked === 1,
            isPremium: row.is_premium === 1,
            prerequisiteLessons: row.prerequisite_lessons
              ? JSON.parse(row.prerequisite_lessons)
              : [],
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

export const insertLesson = async (lesson: Lesson): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `INSERT OR REPLACE INTO lessons
         (id, title, description, language_code, type, difficulty, estimated_minutes,
          xp_reward, questions, thumbnail, is_locked, is_premium, prerequisite_lessons)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          lesson.id,
          lesson.title,
          lesson.description,
          lesson.languageCode,
          lesson.type,
          lesson.difficulty,
          lesson.estimatedMinutes,
          lesson.xpReward,
          JSON.stringify(lesson.questions),
          lesson.thumbnail || null,
          lesson.isLocked ? 1 : 0,
          lesson.isPremium ? 1 : 0,
          lesson.prerequisiteLessons ? JSON.stringify(lesson.prerequisiteLessons) : null,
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
