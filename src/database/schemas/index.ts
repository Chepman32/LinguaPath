export const CREATE_LANGUAGES_TABLE = `
  CREATE TABLE IF NOT EXISTS languages (
    code TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    native_name TEXT NOT NULL,
    flag TEXT NOT NULL,
    difficulty INTEGER NOT NULL,
    learner_count TEXT NOT NULL,
    available INTEGER NOT NULL DEFAULT 1
  );
`;

export const CREATE_WORDS_TABLE = `
  CREATE TABLE IF NOT EXISTS words (
    id TEXT PRIMARY KEY,
    word TEXT NOT NULL,
    translation TEXT NOT NULL,
    language_code TEXT NOT NULL,
    part_of_speech TEXT NOT NULL,
    difficulty INTEGER NOT NULL,
    examples TEXT, -- JSON array
    audio_url TEXT,
    image_url TEXT,
    category TEXT,
    FOREIGN KEY (language_code) REFERENCES languages(code)
  );
`;

export const CREATE_LESSONS_TABLE = `
  CREATE TABLE IF NOT EXISTS lessons (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    language_code TEXT NOT NULL,
    type TEXT NOT NULL,
    difficulty INTEGER NOT NULL,
    estimated_minutes INTEGER NOT NULL,
    xp_reward INTEGER NOT NULL,
    questions TEXT NOT NULL, -- JSON array
    thumbnail TEXT,
    is_locked INTEGER NOT NULL DEFAULT 0,
    is_premium INTEGER NOT NULL DEFAULT 0,
    prerequisite_lessons TEXT, -- JSON array
    FOREIGN KEY (language_code) REFERENCES languages(code)
  );
`;

export const CREATE_ACHIEVEMENTS_TABLE = `
  CREATE TABLE IF NOT EXISTS achievements (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    rarity TEXT NOT NULL,
    xp_reward INTEGER NOT NULL,
    category TEXT NOT NULL,
    requirement_type TEXT NOT NULL,
    requirement_value INTEGER NOT NULL
  );
`;

export const CREATE_INDEXES = [
  'CREATE INDEX IF NOT EXISTS idx_words_language ON words(language_code);',
  'CREATE INDEX IF NOT EXISTS idx_words_category ON words(category);',
  'CREATE INDEX IF NOT EXISTS idx_lessons_language ON lessons(language_code);',
  'CREATE INDEX IF NOT EXISTS idx_lessons_type ON lessons(type);',
];
