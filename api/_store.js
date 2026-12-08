const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const seededDoctors = require('./_doctorsSeed');

function getTodayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function generateInitialSlots(doctors, dateStr) {
  const slots = [];
  const times = [
    ['09:00', '09:30'],
    ['10:00', '10:30'],
    ['14:00', '14:30'],
    ['15:30', '16:00'],
  ];
  for (let di = 0; di < doctors.length; di++) {
    const doc = doctors[di];
    for (let si = 0; si < times.length; si++) {
      const isBooked = (di % 7 === 1 && si === 0) || (di % 7 === 3 && si === 2);
      slots.push({
        id: `slot-${doc.id}-${si}`,
        doctorId: doc.id,
        startTime: times[si][0],
        endTime: times[si][1],
        date: dateStr,
        isBooked,
      });
    }
  }
  return slots;
}

function getAuthSecret() {
  return (
    process.env.DOCTRACE_SECRET ||
    crypto.createHash('sha256').update('doctrace-auth-secret-v1').digest('hex')
  );
}

function createDefaultDb() {
  const today = getTodayString();
  const doctors = seededDoctors.map(d => ({
    ...d,
    coordinates: { ...d.coordinates },
  }));
  return {
    authSecret: getAuthSecret(),
    users: [],
    doctors,
    slots: generateInitialSlots(doctors, today),
    appointments: [],
  };
}

function normalizeDb(db) {
  const today = getTodayString();
  db.authSecret = getAuthSecret();
  if (!Array.isArray(db.users)) db.users = [];
  if (!Array.isArray(db.doctors) || db.doctors.length === 0) {
    db.doctors = seededDoctors.map(d => ({ ...d, coordinates: { ...d.coordinates } }));
  }
  if (!Array.isArray(db.slots) || db.slots.length === 0) {
    db.slots = generateInitialSlots(db.doctors, today);
  } else {
    // Keep unbooked slots current for "Available Today Only" across days
    for (const s of db.slots) {
      if (!s.isBooked && s.date < today) {
        s.date = today;
      }
    }
  }
  if (!Array.isArray(db.appointments)) db.appointments = [];
  return db;
}

function getKvConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ''), token };
  }
  return null;
}

function getLocalDbPath() {
  if (process.env.VERCEL === '1' || process.env.VERCEL === 'true') {
    return '/tmp/doctrace-db.json';
  }
  return path.join(__dirname, '..', 'data', 'db.json');
}

const DB_KEY = 'doctrace:db:v1';

async function loadDb() {
  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(`${kv.url}/get/${encodeURIComponent(DB_KEY)}`, {
      headers: { Authorization: `Bearer ${kv.token}` },
    });
    if (!res.ok) {
      throw new Error(`KV read failed (${res.status})`);
    }
    const json = await res.json();
    if (json && json.result) {
      const parsed = typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
      return normalizeDb(parsed);
    }
    const fresh = createDefaultDb();
    await saveDb(fresh);
    return fresh;
  }

  const filePath = getLocalDbPath();
  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, 'utf8');
    return normalizeDb(JSON.parse(raw));
  }
  const fresh = createDefaultDb();
  await saveDb(fresh);
  return fresh;
}

async function saveDb(db) {
  const kv = getKvConfig();
  if (kv) {
    const res = await fetch(`${kv.url}/set/${encodeURIComponent(DB_KEY)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${kv.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(db),
    });
    if (!res.ok) {
      throw new Error(`KV write failed (${res.status})`);
    }
    return;
  }

  const filePath = getLocalDbPath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

// ─── Password Hashing (scrypt) ─────────────────────────────────────────────
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, keyHex] = stored.split(':');
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

// ─── Token Signing (HMAC-SHA256) ───────────────────────────────────────────
function toBase64Url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function fromBase64Url(str) {
  const pad = 4 - (str.length % 4);
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + (pad < 4 ? '='.repeat(pad) : '');
  return Buffer.from(b64, 'base64').toString('utf8');
}

function signToken(payload, secret, expiresMs = 30 * 24 * 60 * 60 * 1000) {
  const fullPayload = {
    ...payload,
    exp: Date.now() + expiresMs,
  };
  const data = toBase64Url(JSON.stringify(fullPayload));
  const sig = toBase64Url(crypto.createHmac('sha256', secret).update(data).digest());
  return `${data}.${sig}`;
}

function buildAccountProof(user, db, secret) {
  const doctor = user.linkedDoctorId
    ? db.doctors.find(d => d.id === user.linkedDoctorId) || null
    : null;
  const slots = user.linkedDoctorId
    ? db.slots.filter(s => s.doctorId === user.linkedDoctorId)
    : [];
  return signToken(
    { type: 'account', user, doctor, slots },
    secret,
    365 * 24 * 60 * 60 * 1000
  );
}

function restoreFromAccountProof(db, proofToken, secret) {
  if (!proofToken) return null;
  const claims = verifyToken(proofToken, secret);
  if (!claims || claims.type !== 'account' || !claims.user || !claims.user.email) {
    return null;
  }
  const email = claims.user.email.toLowerCase();
  let user = db.users.find(u => u.email.toLowerCase() === email);
  if (!user) {
    user = claims.user;
    db.users.push(user);
  }
  if (claims.doctor && !db.doctors.some(d => d.id === claims.doctor.id)) {
    db.doctors.push(claims.doctor);
  }
  if (Array.isArray(claims.slots)) {
    for (const s of claims.slots) {
      if (!db.slots.some(existing => existing.id === s.id)) {
        db.slots.push(s);
      }
    }
  }
  return user;
}

function verifyToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expectedSig = toBase64Url(crypto.createHmac('sha256', secret).update(data).digest());
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(fromBase64Url(data));
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

function extractBearerToken(req) {
  const auth = req.headers && (req.headers.authorization || req.headers.Authorization);
  if (auth && auth.startsWith('Bearer ')) {
    return auth.slice(7).trim();
  }
  return null;
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    linkedDoctorId: user.linkedDoctorId || null,
  };
}

// ─── HTTP Helpers ──────────────────────────────────────────────────────────
function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body || '{}'));
    } catch {
      return Promise.reject(new Error('Invalid JSON body'));
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

module.exports = {
  getTodayString,
  getAuthSecret,
  loadDb,
  saveDb,
  hashPassword,
  verifyPassword,
  signToken,
  verifyToken,
  buildAccountProof,
  restoreFromAccountProof,
  extractBearerToken,
  sanitizeUser,
  readJsonBody,
  sendJson,
};
