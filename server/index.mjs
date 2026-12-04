import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { hashPassword, signToken, verifyPassword, verifyToken } from './auth.mjs';
import {
  db,
  deleteCompany,
  getBootstrapData,
  listCompanies,
  replaceCategories,
  replaceHeldOrders,
  replaceKotTickets,
  replaceMenu,
  replaceOrders,
  resetDatabaseToDemo,
  saveSettingsRow,
  upsertCompany,
} from './db.mjs';

const PORT = Number(process.env.PORT || 4000);
const MAX_BODY_BYTES = 15 * 1024 * 1024; // 15MB for base64 image uploads & JSON backups
const DIST_DIR = path.resolve(process.cwd(), 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function tryServeDist(req, res, pathname) {
  if (req.method !== 'GET' || pathname.startsWith('/api')) return false;
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) return false;

  const cleanRel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const candidate = path.resolve(DIST_DIR, cleanRel);
  const insideDist = candidate.startsWith(DIST_DIR);
  const target = insideDist && fs.existsSync(candidate) && fs.statSync(candidate).isFile()
    ? candidate
    : path.join(DIST_DIR, 'index.html');

  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(target).pipe(res);
  return true;
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  });
  res.end(payload);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sanitizeUser(row) {
  return {
    id: row.id,
    username: row.username,
    name: row.name,
    role: row.role,
    pinCode: row.pin_code || '',
    active: Boolean(row.active),
    createdAt: row.created_at,
  };
}

function authenticate(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  const payload = verifyToken(header.slice(7).trim());
  if (!payload) return null;
  const user = db.prepare('SELECT * FROM users WHERE id = ? AND active = 1').get(payload.sub);
  return user ? sanitizeUser(user) : null;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    });
    res.end();
    return;
  }

  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  try {
    if (tryServeDist(req, res, pathname)) {
      return;
    }

    if (req.method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, { ok: true, db: 'sqlite' });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/auth/login') {
      const body = await readJsonBody(req);
      const username = String(body.username || '').trim().toLowerCase();
      const password = body.password !== undefined ? String(body.password) : '';
      const pin = body.pin !== undefined ? String(body.pin).trim() : '';

      let matched = null;
      if (pin && !username) {
        matched = db.prepare('SELECT * FROM users WHERE pin_code = ? AND active = 1').get(pin);
      } else if (username) {
        const candidate = db.prepare('SELECT * FROM users WHERE lower(username) = ? AND active = 1').get(username);
        if (candidate) {
          if (pin && candidate.pin_code === pin) {
            matched = candidate;
          } else if (password && verifyPassword(password, candidate.password_hash)) {
            matched = candidate;
          }
        }
      }

      if (!matched) {
        sendJson(res, 401, { error: 'Invalid username, password, or PIN' });
        return;
      }

      const user = sanitizeUser(matched);
      const token = signToken(user);
      sendJson(res, 200, { token, user });
      return;
    }

    const currentUser = authenticate(req);
    if (!currentUser) {
      sendJson(res, 401, { error: 'Authentication required' });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/auth/me') {
      sendJson(res, 200, { user: currentUser });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/bootstrap') {
      sendJson(res, 200, getBootstrapData());
      return;
    }

    if (req.method === 'PUT' && pathname.startsWith('/api/state/')) {
      const collection = pathname.slice('/api/state/'.length);
      const body = await readJsonBody(req);
      const data = body.data;

      if (collection === 'settings' && data && typeof data === 'object') {
        saveSettingsRow(data);
        sendJson(res, 200, { ok: true });
        return;
      }
      if (collection === 'categories' && Array.isArray(data)) {
        replaceCategories(data);
        sendJson(res, 200, { ok: true });
        return;
      }
      if (collection === 'menu' && Array.isArray(data)) {
        replaceMenu(data);
        sendJson(res, 200, { ok: true });
        return;
      }
      if (collection === 'orders' && Array.isArray(data)) {
        replaceOrders(data);
        sendJson(res, 200, { ok: true });
        return;
      }
      if (collection === 'heldOrders' && Array.isArray(data)) {
        replaceHeldOrders(data);
        sendJson(res, 200, { ok: true });
        return;
      }
      if (collection === 'kotTickets' && Array.isArray(data)) {
        replaceKotTickets(data);
        sendJson(res, 200, { ok: true });
        return;
      }

      sendJson(res, 400, { error: `Invalid collection or payload for "${collection}"` });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/backup/restore') {
      if (currentUser.role !== 'owner') {
        sendJson(res, 403, { error: 'Owner permission required' });
        return;
      }
      const payload = await readJsonBody(req);
      if (!payload || !Array.isArray(payload.menu) || !Array.isArray(payload.orders) || !payload.settings) {
        sendJson(res, 400, { error: 'Backup is missing menu, orders, or settings.' });
        return;
      }
      saveSettingsRow(payload.settings);
      if (Array.isArray(payload.categories)) replaceCategories(payload.categories);
      replaceMenu(payload.menu);
      replaceOrders(payload.orders);
      replaceHeldOrders(Array.isArray(payload.heldOrders) ? payload.heldOrders : []);
      if (Array.isArray(payload.kotTickets)) replaceKotTickets(payload.kotTickets);
      sendJson(res, 200, { ok: true, data: getBootstrapData() });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/backup/reset') {
      if (currentUser.role !== 'owner') {
        sendJson(res, 403, { error: 'Owner permission required' });
        return;
      }
      const data = resetDatabaseToDemo();
      sendJson(res, 200, { ok: true, data });
      return;
    }

    if (pathname === '/api/companies' && req.method === 'GET') {
      sendJson(res, 200, { companies: listCompanies() });
      return;
    }

    if (pathname === '/api/companies' && req.method === 'POST') {
      if (currentUser.role !== 'owner') {
        sendJson(res, 403, { error: 'Owner permission required' });
        return;
      }
      const body = await readJsonBody(req);
      const name = String(body.name || '').trim();
      if (!name) {
        sendJson(res, 400, { error: 'Company name is required' });
        return;
      }
      const id = body.id ? String(body.id) : `comp_${crypto.randomBytes(4).toString('hex')}`;
      const saved = upsertCompany({
        id,
        name,
        businessType: String(body.businessType || 'Cafe & Restaurant').trim(),
        phone: String(body.phone || '').trim(),
        address: String(body.address || '').trim(),
        logo: body.logo ? String(body.logo) : './logo.png',
        active: body.active !== false,
      });
      sendJson(res, 200, { company: saved });
      return;
    }

    if (pathname.startsWith('/api/companies/') && req.method === 'DELETE') {
      if (currentUser.role !== 'owner') {
        sendJson(res, 403, { error: 'Owner permission required' });
        return;
      }
      const all = listCompanies();
      if (all.length <= 1) {
        sendJson(res, 400, { error: 'At least one company is required' });
        return;
      }
      const targetId = pathname.slice('/api/companies/'.length);
      deleteCompany(targetId);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (pathname === '/api/users' && req.method === 'GET') {
      if (currentUser.role !== 'owner') {
        sendJson(res, 403, { error: 'Owner permission required' });
        return;
      }
      const rows = db.prepare('SELECT * FROM users ORDER BY created_at ASC').all();
      sendJson(res, 200, { users: rows.map(sanitizeUser) });
      return;
    }

    if (pathname === '/api/users' && req.method === 'POST') {
      if (currentUser.role !== 'owner') {
        sendJson(res, 403, { error: 'Owner permission required' });
        return;
      }
      const body = await readJsonBody(req);
      const id = body.id ? String(body.id) : `usr_${crypto.randomBytes(4).toString('hex')}`;
      const username = String(body.username || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      const role = ['owner', 'cashier', 'kitchen'].includes(body.role) ? body.role : 'cashier';
      const pinCode = body.pinCode ? String(body.pinCode).trim() : null;
      const active = body.active === false ? 0 : 1;

      if (!username || !name) {
        sendJson(res, 400, { error: 'Username and name are required' });
        return;
      }

      const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
      if (existing) {
        const nextHash = body.password ? hashPassword(body.password) : existing.password_hash;
        db.prepare(`
          UPDATE users
          SET username = ?, name = ?, role = ?, password_hash = ?, pin_code = ?, active = ?
          WHERE id = ?
        `).run(username, name, role, nextHash, pinCode, active, id);
      } else {
        if (!body.password) {
          sendJson(res, 400, { error: 'Password is required for new users' });
          return;
        }
        db.prepare(`
          INSERT INTO users (id, username, name, role, password_hash, pin_code, active, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(id, username, name, role, hashPassword(body.password), pinCode, active, new Date().toISOString());
      }

      const saved = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
      sendJson(res, 200, { user: sanitizeUser(saved) });
      return;
    }

    if (pathname.startsWith('/api/users/') && req.method === 'DELETE') {
      if (currentUser.role !== 'owner') {
        sendJson(res, 403, { error: 'Owner permission required' });
        return;
      }
      const targetId = pathname.slice('/api/users/'.length);
      if (targetId === currentUser.id) {
        sendJson(res, 400, { error: 'Cannot delete the currently signed-in account' });
        return;
      }
      db.prepare('DELETE FROM users WHERE id = ?').run(targetId);
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    console.error('[TemptCafe API Error]', err);
    sendJson(res, 500, { error: err?.message || 'Internal server error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`  TemptCafe SQLite API running on http://localhost:${PORT}/ (DB: data/temptcafe.db)`);
});
