// ============================================================
//  db/database.js
//  PROJECT 3 — Database Integration | DecodeLabs Batch 2026
//  Pillar 1: The Blueprint — Schema & Design (PDF Slide 6)
//  "The Database is the Final Source of Truth" (PDF Slide 14)
// ============================================================

const Database = require('better-sqlite3');
const path     = require('path');

// Database file — persistent storage (not temporary variables!)
const DB_PATH = path.join(__dirname, 'portfolio.db');

// Create / connect to SQLite database
const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
// Foreign key enforcement — Referential Integrity (PDF Slide 9)
db.pragma('foreign_keys = ON');

// ============================================================
//  SCHEMA DESIGN — Pillar 1: The Blueprint (PDF Slide 6)
//  Constraints: UNIQUE, NOT NULL, CHECK (PDF Slide 14)
//  Primary Key + Foreign Key  (PDF Slide 9)
// ============================================================
const initSchema = () => {

  // TABLE 1: contacts
  // Stores messages from Project 1 contact form
  // One contact can have many messages (1:Many — PDF Slide 8)
  db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT    NOT NULL CHECK(length(name) >= 2 AND length(name) <= 100),
      email      TEXT    NOT NULL CHECK(email LIKE '%@%.%'),
      message    TEXT    NOT NULL CHECK(length(message) >= 10 AND length(message) <= 1000),
      status     TEXT    NOT NULL DEFAULT 'received' CHECK(status IN ('received','read','replied')),
      created_at TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // TABLE 2: projects
  // Portfolio projects data
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL UNIQUE,
      type        TEXT    NOT NULL,
      description TEXT    NOT NULL,
      stack       TEXT    NOT NULL,
      period      TEXT    NOT NULL,
      github_url  TEXT,
      created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // TABLE 3: skills
  // Developer skills
  db.exec(`
    CREATE TABLE IF NOT EXISTS skills (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT    NOT NULL UNIQUE,
      category   TEXT    NOT NULL CHECK(category IN ('language','framework','tool','database','other')),
      level      INTEGER NOT NULL DEFAULT 80 CHECK(level >= 0 AND level <= 100),
      created_at TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Seed initial data if tables are empty
  seedData();

  console.log('✅ Database schema initialized — portfolio.db ready');
};

// ============================================================
//  SEED DATA — Initial records
// ============================================================
const seedData = () => {
  // Seed projects
  const projCount = db.prepare('SELECT COUNT(*) as count FROM projects').get();
  if (projCount.count === 0) {
    const insertProj = db.prepare(`
      INSERT INTO projects (name, type, description, stack, period, github_url)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    insertProj.run(
      'Halwai Setu',
      'Full Stack Mobile App',
      'Booking platform connecting clients with halwais (caterers) for events',
      'React Native, Expo, Node.js, REST API, Firebase',
      'Jan 2026 – May 2026',
      'https://github.com/vikas1311code'
    );
    insertProj.run(
      'ZERO — Plagiarism Detection',
      'Cross-Platform Desktop App',
      'NLP-based plagiarism detection tool for academic use',
      'Electron.js, NLP, SQLite, mammoth, pdf-parse',
      'Apr 2026 – May 2026',
      'https://github.com/vikas1311code'
    );
    console.log('✅ Projects seeded');
  }

  // Seed skills
  const skillCount = db.prepare('SELECT COUNT(*) as count FROM skills').get();
  if (skillCount.count === 0) {
    const insertSkill = db.prepare(`
      INSERT INTO skills (name, category, level) VALUES (?, ?, ?)
    `);
    const skills = [
      ['JavaScript', 'language',  92],
      ['Python',     'language',  74],
      ['C/C++',      'language',  70],
      ['HTML/CSS',   'language',  88],
      ['SQL',        'language',  78],
      ['React Native','framework',92],
      ['Expo',       'framework', 88],
      ['Electron.js','framework', 80],
      ['Node.js',    'framework', 82],
      ['Express',    'framework', 82],
      ['Git',        'tool',      85],
      ['VS Code',    'tool',      90],
      ['SQLite',     'database',  80],
      ['Firebase',   'database',  75],
    ];
    skills.forEach(([name, category, level]) => {
      insertSkill.run(name, category, level);
    });
    console.log('✅ Skills seeded');
  }
};

// Initialize schema on startup
initSchema();

module.exports = db;