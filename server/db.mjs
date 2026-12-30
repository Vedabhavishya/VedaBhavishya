import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import initSqlJs from 'sql.js';
import { getSeedData } from './seed.mjs';

export const ALLOWED_SECTIONS = [
  'profile',
  'about',
  'skills',
  'experiences',
  'projects',
  'education',
  'certifications',
];

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
export const DB_PATH = path.join(DATA_DIR, 'portfolio.sqlite');
export const UPLOADS_DIR = path.resolve(process.cwd(), 'server', 'uploads');

const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, expectedHex] = String(storedHash || '').split(':');
  if (!salt || !expectedHex) return false;
  const actualBuf = crypto.scryptSync(String(password), salt, 64);
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
}

let dbInstance = null;

function persistDb() {
  if (!dbInstance) return;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const binary = dbInstance.export();
  const tempPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tempPath, Buffer.from(binary));
  fs.renameSync(tempPath, DB_PATH);
}

export async function initDatabase() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });

  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const fileBuf = fs.readFileSync(DB_PATH);
    dbInstance = new SQL.Database(fileBuf);
  } else {
    dbInstance = new SQL.Database();
  }

  dbInstance.run(`
    CREATE TABLE IF NOT EXISTS portfolio_sections (
      section_key TEXT PRIMARY KEY,
      data_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      username TEXT PRIMARY KEY,
      password_hash TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      username TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);

  // Seed default portfolio sections if missing
  const seed = getSeedData();
  const now = new Date().toISOString();
  let mutated = false;

  for (const key of ALLOWED_SECTIONS) {
    const check = dbInstance.exec(
      `SELECT section_key FROM portfolio_sections WHERE section_key = ?`,
      [key]
    );
    if (!check.length || !check[0].values.length) {
      dbInstance.run(
        `INSERT INTO portfolio_sections (section_key, data_json, updated_at) VALUES (?, ?, ?)`,
        [key, JSON.stringify(seed[key]), now]
      );
      mutated = true;
    }
  }

  // Seed admin user (use env vars in production!)
  const adminUsername = (process.env.ADMIN_USERNAME || 'admin').trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Veda@2006';

  const existingAdmin = dbInstance.exec(
    `SELECT username FROM admin_users WHERE username = ?`,
    [adminUsername]
  );
  if (!existingAdmin.length || !existingAdmin[0].values.length) {
    dbInstance.run(
      `INSERT INTO admin_users (username, password_hash, updated_at) VALUES (?, ?, ?)`,
      [adminUsername, hashPassword(adminPassword), now]
    );
    mutated = true;
  }

  // Clean up expired sessions on startup
  dbInstance.run(`DELETE FROM sessions WHERE expires_at < ?`, [Date.now()]);

  if (mutated || !fs.existsSync(DB_PATH)) {
    persistDb();
  }

  return dbInstance;
}

export function getAllSections() {
  const result = {};
  const seed = getSeedData();
  const rows = dbInstance.exec(
    `SELECT section_key, data_json FROM portfolio_sections`
  );
  if (rows.length) {
    for (const [key, json] of rows[0].values) {
      try {
        result[key] = JSON.parse(json);
      } catch {
        result[key] = seed[key];
      }
    }
  }
  for (const key of ALLOWED_SECTIONS) {
    if (result[key] === undefined) {
      result[key] = seed[key];
    }
  }
  return result;
}

export function getSection(key) {
  const rows = dbInstance.exec(
    `SELECT data_json FROM portfolio_sections WHERE section_key = ?`,
    [key]
  );
  if (!rows.length || !rows[0].values.length) {
    return getSeedData()[key];
  }
  return JSON.parse(rows[0].values[0][0]);
}

export function saveSection(key, value) {
  if (!ALLOWED_SECTIONS.includes(key)) {
    throw new Error(`Invalid section key: ${key}`);
  }
  const now = new Date().toISOString();
  dbInstance.run(
    `INSERT INTO portfolio_sections (section_key, data_json, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(section_key) DO UPDATE SET
       data_json = excluded.data_json,
       updated_at = excluded.updated_at`,
    [key, JSON.stringify(value), now]
  );
  persistDb();
  return value;
}

export function resetAllSections() {
  const seed = getSeedData();
  const now = new Date().toISOString();
  for (const key of ALLOWED_SECTIONS) {
    dbInstance.run(
      `INSERT INTO portfolio_sections (section_key, data_json, updated_at)
       VALUES (?, ?, ?)
       ON CONFLICT(section_key) DO UPDATE SET
         data_json = excluded.data_json,
         updated_at = excluded.updated_at`,
      [key, JSON.stringify(seed[key]), now]
    );
  }
  persistDb();
  return getAllSections();
}

export function findAdminUser(username) {
  const rows = dbInstance.exec(
    `SELECT username, password_hash FROM admin_users WHERE username = ?`,
    [String(username || '').trim()]
  );
  if (!rows.length || !rows[0].values.length) return null;
  const [user, passwordHash] = rows[0].values[0];
  return { username: user, passwordHash };
}

export function createSession(username) {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  dbInstance.run(
    `INSERT INTO sessions (token, username, expires_at, created_at) VALUES (?, ?, ?, ?)`,
    [token, username, expiresAt, now]
  );
  persistDb();
  return { token, expiresAt };
}

export function validateSession(token) {
  if (!token) return null;
  const rows = dbInstance.exec(
    `SELECT username, expires_at FROM sessions WHERE token = ?`,
    [token]
  );
  if (!rows.length || !rows[0].values.length) return null;
  const [username, expiresAt] = rows[0].values[0];
  if (Date.now() > Number(expiresAt)) {
    dbInstance.run(`DELETE FROM sessions WHERE token = ?`, [token]);
    persistDb();
    return null;
  }
  return { username };
}

export function deleteSession(token) {
  if (!token) return;
  dbInstance.run(`DELETE FROM sessions WHERE token = ?`, [token]);
  persistDb();
}
