import cors from 'cors';
import express from 'express';
import fs from 'node:fs';
import multer from 'multer';
import path from 'node:path';
import {
  ALLOWED_SECTIONS,
  DB_PATH,
  UPLOADS_DIR,
  createSession,
  deleteSession,
  findAdminUser,
  getAllSections,
  getSection,
  initDatabase,
  resetAllSections,
  saveSection,
  validateSession,
  verifyPassword,
} from './db.mjs';

const PORT = Number(process.env.PORT || 3001);
const SESSION_COOKIE = 'vb_admin_session';

await initDatabase();

const app = express();
app.use(express.json({ limit: '10mb' }));
const ALLOWED_ORIGINS = [
  'https://veda-bhavishya.vercel.app',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:4173',
  ...(process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(',').map((o) => o.trim()).filter(Boolean)
    : []),
];

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server requests (no Origin header)
      if (!origin) return callback(null, true);
      if (
        ALLOWED_ORIGINS.includes(origin) ||
        origin.endsWith('.vercel.app')
      ) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

function parseCookies(header = '') {
  const cookies = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    cookies[key] = val;
  }
  return cookies;
}

function getTokenFromRequest(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) {
    return auth.slice(7).trim();
  }
  const cookies = parseCookies(req.headers.cookie || '');
  return cookies[SESSION_COOKIE] || '';
}

function requireAdmin(req, res, next) {
  const token = getTokenFromRequest(req);
  const session = validateSession(token);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized. Please log in.' });
  }
  req.adminUser = session.username;
  req.sessionToken = token;
  next();
}

function setSessionCookie(res, token, expiresAt) {
  const maxAgeSec = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
  const isProd = process.env.NODE_ENV === 'production';
  const secureCookie = isProd && process.env.COOKIE_SECURE !== 'false';
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    `Path=/`,
    `HttpOnly`,
    `SameSite=${secureCookie ? 'None' : 'Lax'}`,
    `Max-Age=${maxAgeSec}`,
  ];
  if (secureCookie) {
    parts.push('Secure');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(res) {
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
}

// Multer storage for uploaded Resume PDFs & Profile Photos
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const prefix = req.path.includes('resume') ? 'resume' : 'profile';
    const safeExt =
      prefix === 'resume'
        ? '.pdf'
        : ['.png', '.jpg', '.jpeg', '.webp'].includes(ext)
          ? ext
          : '.jpg';
    cb(null, `${prefix}-${Date.now()}${safeExt}`);
  },
});

const uploadResume = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB PDF
  fileFilter: (_req, file, cb) => {
    const isPdf =
      file.mimetype === 'application/pdf' ||
      String(file.originalname || '').toLowerCase().endsWith('.pdf');
    cb(isPdf ? null : new Error('Only PDF files are allowed.'), isPdf);
  },
});

const uploadPhoto = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB image
  fileFilter: (_req, file, cb) => {
    const ok = ['image/png', 'image/jpeg', 'image/webp'].includes(file.mimetype);
    cb(
      ok ? null : new Error('Only PNG, JPG, or WebP images are allowed.'),
      ok
    );
  },
});

function deleteOldUploadIfManaged(urlPath) {
  if (!urlPath || !String(urlPath).startsWith('/uploads/')) return;
  const filename = path.basename(urlPath);
  const fullPath = path.join(UPLOADS_DIR, filename);
  if (fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath);
    } catch {
      // Non-fatal cleanup error
    }
  }
}

// ---------------------------------------------------------------------------
// Health & Public Read Routes
// ---------------------------------------------------------------------------
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    database: 'sqlite',
    dbFile: path.relative(process.cwd(), DB_PATH),
  });
});

app.get('/api/portfolio', (_req, res) => {
  res.json(getAllSections());
});

// Serve uploaded files cleanly
app.use('/uploads', express.static(UPLOADS_DIR));

// ---------------------------------------------------------------------------
// Authentication Routes (real salted scrypt password hashing + SQLite sessions)
// ---------------------------------------------------------------------------
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  const user = findAdminUser(username);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }
  const { token, expiresAt } = createSession(user.username);
  setSessionCookie(res, token, expiresAt);
  res.json({ ok: true, user: { username: user.username }, token });
});

app.post('/api/auth/logout', (req, res) => {
  const token = getTokenFromRequest(req);
  deleteSession(token);
  clearSessionCookie(res);
  res.json({ ok: true });
});

app.get('/api/auth/me', (req, res) => {
  const token = getTokenFromRequest(req);
  const session = validateSession(token);
  if (!session) {
    return res.status(401).json({ ok: false });
  }
  res.json({ ok: true, user: { username: session.username } });
});

// ---------------------------------------------------------------------------
// Protected Admin Write Routes
// ---------------------------------------------------------------------------
app.put('/api/portfolio/:section', requireAdmin, (req, res) => {
  const sectionKey = req.params.section;
  if (!ALLOWED_SECTIONS.includes(sectionKey)) {
    return res.status(400).json({ error: `Invalid section: ${sectionKey}` });
  }
  const value = req.body?.value;
  if (value === undefined || value === null) {
    return res.status(400).json({ error: 'Missing section value in body.' });
  }
  saveSection(sectionKey, value);
  res.json({ ok: true, section: sectionKey, data: getAllSections() });
});

app.post('/api/portfolio/import', requireAdmin, (req, res) => {
  const payload = req.body?.data;
  if (!payload || typeof payload !== 'object') {
    return res.status(400).json({ error: 'Missing import data object.' });
  }
  for (const key of ALLOWED_SECTIONS) {
    if (payload[key] !== undefined && payload[key] !== null) {
      saveSection(key, payload[key]);
    }
  }
  res.json({ ok: true, data: getAllSections() });
});

app.post('/api/portfolio/reset', requireAdmin, (_req, res) => {
  const data = resetAllSections();
  res.json({ ok: true, data });
});

// Upload & replace Resume PDF
app.post(
  '/api/upload/resume',
  requireAdmin,
  (req, res, next) => {
    uploadResume.single('file')(req, res, (err) => {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      next();
    });
  },
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No PDF file uploaded.' });
    }
    const currentProfile = getSection('profile');
    deleteOldUploadIfManaged(currentProfile.resumeUrl);

    const nextProfile = {
      ...currentProfile,
      resumeUrl: `/uploads/${req.file.filename}`,
      resumeFileName: req.file.originalname || req.file.filename,
      resumeIsCustom: true,
      resumeUpdatedAt: new Date().toISOString(),
      resumeSize: req.file.size,
    };
    saveSection('profile', nextProfile);
    res.json({ ok: true, profile: nextProfile, data: getAllSections() });
  }
);

app.delete('/api/upload/resume', requireAdmin, (_req, res) => {
  const currentProfile = getSection('profile');
  deleteOldUploadIfManaged(currentProfile.resumeUrl);

  const nextProfile = {
    ...currentProfile,
    resumeUrl: '/Veda_Bhavishya_Gudivaka_Resume.pdf',
    resumeFileName: 'Veda_Bhavishya_Gudivaka_Resume.pdf',
    resumeIsCustom: false,
    resumeUpdatedAt: '',
    resumeSize: 0,
  };
  saveSection('profile', nextProfile);
  res.json({ ok: true, profile: nextProfile, data: getAllSections() });
});

// Upload & replace Profile Photo
app.post(
  '/api/upload/photo',
  requireAdmin,
  (req, res, next) => {
    uploadPhoto.single('file')(req, res, (err) => {
      if (err) {
        return res.status(400).json({ error: err.message });
      }
      next();
    });
  },
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded.' });
    }
    const currentProfile = getSection('profile');
    deleteOldUploadIfManaged(currentProfile.heroVisual);

    const nextProfile = {
      ...currentProfile,
      heroVisual: `/uploads/${req.file.filename}`,
    };
    saveSection('profile', nextProfile);
    res.json({ ok: true, profile: nextProfile, data: getAllSections() });
  }
);

// ---------------------------------------------------------------------------
// Serve built React app in production (single-server deployment!)
// ---------------------------------------------------------------------------
const DIST_DIR = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (req, res) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Portfolio + SQLite server running on http://localhost:${PORT}`);
  console.log(`Database file: ${DB_PATH}`);
});
