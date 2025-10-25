import {openDatabase} from 'react-native-sqlite-storage';
import {
  CREATE_LANGUAGES_TABLE,
  CREATE_WORDS_TABLE,
  CREATE_LESSONS_TABLE,
  CREATE_ACHIEVEMENTS_TABLE,
  CREATE_INDEXES,
} from './schemas';
import {seedLanguages} from './seeds/languageSeeds';
import {seedSpanishWords} from './seeds/spanishWordSeeds';
import {seedSpanishLessons} from './seeds/spanishLessonSeeds';

const db = openDatabase({name: 'linguapath.db'});

export const initDatabase = async (): Promise<void> => {
  try {
    // Create tables
    await createTables();

    // Create indexes
    await createIndexes();

    // Seed initial data
    await seedData();

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

const createTables = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        tx.executeSql(CREATE_LANGUAGES_TABLE);
        tx.executeSql(CREATE_WORDS_TABLE);
        tx.executeSql(CREATE_LESSONS_TABLE);
        tx.executeSql(CREATE_ACHIEVEMENTS_TABLE);
      },
      error => reject(error),
      () => resolve(),
    );
  });
};

const createIndexes = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        CREATE_INDEXES.forEach(sql => tx.executeSql(sql));
      },
      error => reject(error),
      () => resolve(),
    );
  });
};

const seedData = async (): Promise<void> => {
  // Check if data already exists
  const languageCount = await getTableCount('languages');
  if (languageCount > 0) {
    console.log('Database already seeded');
    return;
  }

  // Seed languages
  await seedLanguages();

  // Seed Spanish content (default language pack)
  await seedSpanishWords();
  await seedSpanishLessons();

  console.log('Database seeded successfully');
};

const getTableCount = (tableName: string): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `SELECT COUNT(*) as count FROM ${tableName}`,
        [],
        (_, {rows}) => {
          resolve(rows.item(0).count);
        },
        (_, error) => {
          reject(error);
          return false;
        },
      );
    });
  });
};

export const dropDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      tx => {
        tx.executeSql('DROP TABLE IF EXISTS languages');
        tx.executeSql('DROP TABLE IF EXISTS words');
        tx.executeSql('DROP TABLE IF EXISTS lessons');
        tx.executeSql('DROP TABLE IF EXISTS achievements');
      },
      error => reject(error),
      () => resolve(),
    );
  });
};
