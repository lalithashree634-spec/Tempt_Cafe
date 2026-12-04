import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { hashPassword } from './auth.mjs';

const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_PATH = path.join(DATA_DIR, 'temptcafe.db');
const MOCKS_DIR = path.join(ROOT_DIR, 'src', 'mocks');

function readMockJson(filename, fallback) {
  try {
    const raw = fs.readFileSync(path.join(MOCKS_DIR, filename), 'utf8').replace(/^\uFEFF/, '');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

fs.mkdirSync(DATA_DIR, { recursive: true });
export const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL;');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    pin_code TEXT,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    data_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    description TEXT,
    image TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS menu_items (
    id TEXT PRIMARY KEY,
    code TEXT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    cost_price REAL,
    tax_rate REAL NOT NULL DEFAULT 0,
    hsn_code TEXT,
    available INTEGER NOT NULL DEFAULT 1,
    veg INTEGER NOT NULL DEFAULT 1,
    featured INTEGER NOT NULL DEFAULT 0,
    track_stock INTEGER NOT NULL DEFAULT 0,
    stock_qty REAL,
    low_stock_alert REAL,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    bill_no TEXT NOT NULL,
    created_at TEXT NOT NULL,
    data_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS held_orders (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    data_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS kot_tickets (
    id TEXT PRIMARY KEY,
    kot_no TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    data_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS companies (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    business_type TEXT NOT NULL DEFAULT 'Cafe & Restaurant',
    phone TEXT,
    address TEXT,
    logo TEXT,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL
  );
`);

function runInTx(fn) {
  db.exec('BEGIN IMMEDIATE;');
  try {
    const result = fn();
    db.exec('COMMIT;');
    return result;
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

export function replaceCategories(list) {
  runInTx(() => {
    db.exec('DELETE FROM categories;');
    const stmt = db.prepare(`
      INSERT INTO categories (id, name, slug, description, image, sort_order, active)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of list) {
      stmt.run(
        c.id,
        c.name,
        c.slug || '',
        c.description ?? null,
        c.image ?? null,
        Number(c.sortOrder ?? 0),
        c.active === false ? 0 : 1
      );
    }
  });
}

export function replaceMenu(list) {
  runInTx(() => {
    db.exec('DELETE FROM menu_items;');
    const stmt = db.prepare(`
      INSERT INTO menu_items (
        id, code, name, category, description, price, cost_price, tax_rate,
        hsn_code, available, veg, featured, track_stock, stock_qty, low_stock_alert, image
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const m of list) {
      stmt.run(
        m.id,
        m.code ?? null,
        m.name,
        m.category,
        m.description ?? null,
        Number(m.price ?? 0),
        m.costPrice !== undefined && m.costPrice !== null ? Number(m.costPrice) : null,
        Number(m.taxRate ?? 0),
        m.hsnCode ?? null,
        m.available === false ? 0 : 1,
        m.veg === false ? 0 : 1,
        m.featured ? 1 : 0,
        m.trackStock ? 1 : 0,
        m.stockQty !== undefined && m.stockQty !== null ? Number(m.stockQty) : null,
        m.lowStockAlert !== undefined && m.lowStockAlert !== null ? Number(m.lowStockAlert) : null,
        m.image ?? null
      );
    }
  });
}

export function saveSettingsRow(settings) {
  db.prepare('INSERT OR REPLACE INTO settings (id, data_json) VALUES (1, ?)').run(JSON.stringify(settings));
}

export function replaceOrders(list) {
  runInTx(() => {
    db.exec('DELETE FROM orders;');
    const stmt = db.prepare('INSERT INTO orders (id, bill_no, created_at, data_json) VALUES (?, ?, ?, ?)');
    for (const o of list) {
      stmt.run(o.id, o.billNo || '', o.createdAt || new Date().toISOString(), JSON.stringify(o));
    }
  });
}

export function replaceHeldOrders(list) {
  runInTx(() => {
    db.exec('DELETE FROM held_orders;');
    const stmt = db.prepare('INSERT INTO held_orders (id, created_at, data_json) VALUES (?, ?, ?)');
    for (const h of list) {
      stmt.run(h.id, h.createdAt || new Date().toISOString(), JSON.stringify(h));
    }
  });
}

export function replaceKotTickets(list) {
  runInTx(() => {
    db.exec('DELETE FROM kot_tickets;');
    const stmt = db.prepare(`
      INSERT INTO kot_tickets (id, kot_no, status, created_at, updated_at, data_json)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const k of list) {
      stmt.run(
        k.id,
        k.kotNo || '',
        k.status || 'pending',
        k.createdAt || new Date().toISOString(),
        k.updatedAt || k.createdAt || new Date().toISOString(),
        JSON.stringify(k)
      );
    }
  });
}

function seedIfEmpty() {
  const userCount = db.prepare('SELECT COUNT(*) AS cnt FROM users').get().cnt;
  if (userCount === 0) {
    const now = new Date().toISOString();
    const insertUser = db.prepare(`
      INSERT INTO users (id, username, name, role, password_hash, pin_code, active, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?)
    `);
    insertUser.run('usr_admin', 'admin', 'TemptCafe Owner', 'owner', hashPassword('admin123'), '1234', now);
    insertUser.run('usr_cashier', 'cashier', 'Counter Cashier', 'cashier', hashPassword('cashier123'), '1111', now);
    insertUser.run('usr_kitchen', 'kitchen', 'Kitchen Display', 'kitchen', hashPassword('kitchen123'), '2222', now);
  }

  const settingsCount = db.prepare('SELECT COUNT(*) AS cnt FROM settings').get().cnt;
  if (settingsCount === 0) {
    saveSettingsRow(readMockJson('shopSettings.json', {}));
  }

  const catCount = db.prepare('SELECT COUNT(*) AS cnt FROM categories').get().cnt;
  if (catCount === 0) {
    replaceCategories(readMockJson('categories.json', []));
  }

  const menuCount = db.prepare('SELECT COUNT(*) AS cnt FROM menu_items').get().cnt;
  if (menuCount === 0) {
    replaceMenu(readMockJson('menuItems.json', []));
  }

  const orderCount = db.prepare('SELECT COUNT(*) AS cnt FROM orders').get().cnt;
  if (orderCount === 0) {
    replaceOrders(readMockJson('orders.json', []));
  }

  const heldCount = db.prepare('SELECT COUNT(*) AS cnt FROM held_orders').get().cnt;
  if (heldCount === 0) {
    replaceHeldOrders(readMockJson('heldOrders.json', []));
  }

  const kotCount = db.prepare('SELECT COUNT(*) AS cnt FROM kot_tickets').get().cnt;
  if (kotCount === 0) {
    replaceKotTickets(readMockJson('kotTickets.json', []));
  }

  const companyCount = db.prepare('SELECT COUNT(*) AS cnt FROM companies').get().cnt;
  if (companyCount === 0) {
    const sRow = db.prepare('SELECT data_json FROM settings WHERE id = 1').get();
    const s = sRow ? JSON.parse(sRow.data_json) : readMockJson('shopSettings.json', {});
    db.prepare(`
      INSERT INTO companies (id, name, business_type, phone, address, logo, active, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?)
    `).run(
      'comp-default',
      s.shopName || 'TemptCafe',
      'Cafe & Restaurant',
      s.phone || '',
      s.address || '',
      s.shopLogo || './logo.png',
      new Date().toISOString()
    );
  }
}

seedIfEmpty();

export function getBootstrapData() {
  const settingsRow = db.prepare('SELECT data_json FROM settings WHERE id = 1').get();
  const settings = settingsRow ? JSON.parse(settingsRow.data_json) : readMockJson('shopSettings.json', {});

  const categories = db
    .prepare('SELECT * FROM categories ORDER BY sort_order ASC')
    .all()
    .map((r) => ({
      id: r.id,
      name: r.name,
      slug: r.slug,
      description: r.description ?? undefined,
      image: r.image ?? undefined,
      sortOrder: r.sort_order,
      active: Boolean(r.active),
    }));

  const menu = db
    .prepare('SELECT * FROM menu_items')
    .all()
    .map((r) => ({
      id: r.id,
      code: r.code ?? undefined,
      name: r.name,
      category: r.category,
      description: r.description ?? undefined,
      price: r.price,
      costPrice: r.cost_price ?? undefined,
      taxRate: r.tax_rate,
      hsnCode: r.hsn_code ?? undefined,
      available: Boolean(r.available),
      veg: Boolean(r.veg),
      featured: Boolean(r.featured),
      trackStock: Boolean(r.track_stock),
      stockQty: r.stock_qty ?? undefined,
      lowStockAlert: r.low_stock_alert ?? undefined,
      image: r.image ?? undefined,
    }));

  const orders = db
    .prepare('SELECT data_json FROM orders ORDER BY created_at DESC')
    .all()
    .map((r) => JSON.parse(r.data_json));

  const heldOrders = db
    .prepare('SELECT data_json FROM held_orders ORDER BY created_at DESC')
    .all()
    .map((r) => JSON.parse(r.data_json));

  const kotTickets = db
    .prepare('SELECT data_json FROM kot_tickets ORDER BY created_at DESC')
    .all()
    .map((r) => JSON.parse(r.data_json));

  return { settings, categories, menu, orders, heldOrders, kotTickets };
}

export function listCompanies() {
  return db
    .prepare('SELECT * FROM companies ORDER BY created_at ASC')
    .all()
    .map((r) => ({
      id: r.id,
      name: r.name,
      businessType: r.business_type,
      phone: r.phone || '',
      address: r.address || '',
      logo: r.logo || './logo.png',
      active: Boolean(r.active),
      createdAt: r.created_at,
    }));
}

export function upsertCompany(company) {
  const existing = db.prepare('SELECT * FROM companies WHERE id = ?').get(company.id);
  if (existing) {
    db.prepare(`
      UPDATE companies
      SET name = ?, business_type = ?, phone = ?, address = ?, logo = ?, active = ?
      WHERE id = ?
    `).run(
      company.name,
      company.businessType || 'Cafe & Restaurant',
      company.phone || '',
      company.address || '',
      company.logo || './logo.png',
      company.active === false ? 0 : 1,
      company.id
    );
  } else {
    db.prepare(`
      INSERT INTO companies (id, name, business_type, phone, address, logo, active, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      company.id,
      company.name,
      company.businessType || 'Cafe & Restaurant',
      company.phone || '',
      company.address || '',
      company.logo || './logo.png',
      company.active === false ? 0 : 1,
      new Date().toISOString()
    );
  }
  return listCompanies().find((c) => c.id === company.id);
}

export function deleteCompany(id) {
  db.prepare('DELETE FROM companies WHERE id = ?').run(id);
}

export function resetDatabaseToDemo() {
  saveSettingsRow(readMockJson('shopSettings.json', {}));
  replaceCategories(readMockJson('categories.json', []));
  replaceMenu(readMockJson('menuItems.json', []));
  replaceOrders(readMockJson('orders.json', []));
  replaceHeldOrders(readMockJson('heldOrders.json', []));
  replaceKotTickets(readMockJson('kotTickets.json', []));
  return getBootstrapData();
}
