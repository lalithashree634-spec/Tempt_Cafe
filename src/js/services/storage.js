import { DEFAULT_CATEGORIES, DEFAULT_HELD_ORDERS, DEFAULT_KOT_TICKETS, DEFAULT_MENU_ITEMS, DEFAULT_ORDERS, DEFAULT_SETTINGS, } from '../data/seedData.js';
const KEYS = {
    SETTINGS: 'temptcafe_pos_settings_v1',
    CATEGORIES: 'temptcafe_pos_categories_v2',
    MENU: 'temptcafe_pos_menu_v2',
    ORDERS: 'temptcafe_pos_orders_v1',
    HELD: 'temptcafe_pos_held_v1',
    KOT: 'temptcafe_pos_kot_v1',
};
function safeRead(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw)
            return fallback;
        return JSON.parse(raw);
    }
    catch {
        return fallback;
    }
}
function safeWrite(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    }
    catch {
        return false;
    }
}
/**
 * Storage abstraction layer.
 * Uses localStorage with Mock JSON seeds; structured for 1:1 Supabase table migration.
 */
export const posStorage = {
    loadSettings() {
        const raw = safeRead(KEYS.SETTINGS, {});
        return {
            ...DEFAULT_SETTINGS,
            ...raw,
            theme: {
                ...DEFAULT_SETTINGS.theme,
                ...raw.theme,
            },
        };
    },
    saveSettings(settings) {
        return safeWrite(KEYS.SETTINGS, settings);
    },
    loadCategories() {
        const stored = safeRead(KEYS.CATEGORIES, null);
        if (!stored || !Array.isArray(stored)) {
            safeWrite(KEYS.CATEGORIES, DEFAULT_CATEGORIES);
            return DEFAULT_CATEGORIES;
        }
        return [...stored].sort((a, b) => a.sortOrder - b.sortOrder);
    },
    saveCategories(categories) {
        return safeWrite(KEYS.CATEGORIES, categories);
    },
    loadMenu() {
        const stored = safeRead(KEYS.MENU, null);
        if (!stored || !Array.isArray(stored)) {
            safeWrite(KEYS.MENU, DEFAULT_MENU_ITEMS);
            return DEFAULT_MENU_ITEMS;
        }
        const defaultById = new Map(DEFAULT_MENU_ITEMS.map((item) => [item.id, item]));
        let changed = false;
        const hydrated = stored.map((item) => {
            const def = defaultById.get(item.id);
            if (!def)
                return item;
            const needsHydration = (!item.image && def.image) ||
                (item.costPrice === undefined && def.costPrice !== undefined);
            if (needsHydration) {
                changed = true;
                return {
                    ...def,
                    ...item,
                    image: item.image || def.image,
                    costPrice: item.costPrice ?? def.costPrice,
                };
            }
            return item;
        });
        if (changed)
            safeWrite(KEYS.MENU, hydrated);
        return hydrated;
    },
    saveMenu(menu) {
        return safeWrite(KEYS.MENU, menu);
    },
    loadOrders() {
        const stored = safeRead(KEYS.ORDERS, null);
        if (!stored || !Array.isArray(stored)) {
            safeWrite(KEYS.ORDERS, DEFAULT_ORDERS);
            return DEFAULT_ORDERS;
        }
        return stored;
    },
    saveOrders(orders) {
        return safeWrite(KEYS.ORDERS, orders);
    },
    loadHeldOrders() {
        const stored = safeRead(KEYS.HELD, null);
        if (!stored || !Array.isArray(stored)) {
            safeWrite(KEYS.HELD, DEFAULT_HELD_ORDERS);
            return DEFAULT_HELD_ORDERS;
        }
        return stored;
    },
    saveHeldOrders(held) {
        return safeWrite(KEYS.HELD, held);
    },
    loadKots() {
        const stored = safeRead(KEYS.KOT, null);
        if (!stored || !Array.isArray(stored)) {
            safeWrite(KEYS.KOT, DEFAULT_KOT_TICKETS);
            return DEFAULT_KOT_TICKETS;
        }
        const clean = stored.filter((k) => Boolean(k && typeof k === 'object' && typeof k.id === 'string'));
        if (clean.length !== stored.length) {
            safeWrite(KEYS.KOT, clean);
        }
        return clean;
    },
    saveKots(kots) {
        return safeWrite(KEYS.KOT, kots);
    },
    exportBackup() {
        return {
            version: 3,
            exportedAt: new Date().toISOString(),
            settings: this.loadSettings(),
            categories: this.loadCategories(),
            menu: this.loadMenu(),
            orders: this.loadOrders(),
            heldOrders: this.loadHeldOrders(),
            kotTickets: this.loadKots(),
        };
    },
    restoreBackup(raw) {
        if (!raw || typeof raw !== 'object') {
            return { ok: false, error: 'Invalid backup file format.' };
        }
        const payload = raw;
        if (!Array.isArray(payload.menu) || !Array.isArray(payload.orders) || !payload.settings) {
            return { ok: false, error: 'Backup is missing menu, orders, or settings.' };
        }
        this.saveSettings({ ...DEFAULT_SETTINGS, ...payload.settings });
        if (Array.isArray(payload.categories)) {
            this.saveCategories(payload.categories);
        }
        this.saveMenu(payload.menu);
        this.saveOrders(payload.orders);
        this.saveHeldOrders(Array.isArray(payload.heldOrders) ? payload.heldOrders : []);
        if (Array.isArray(payload.kotTickets)) {
            this.saveKots(payload.kotTickets);
        }
        return { ok: true };
    },
    resetToDemo() {
        this.saveSettings(DEFAULT_SETTINGS);
        this.saveCategories(DEFAULT_CATEGORIES);
        this.saveMenu(DEFAULT_MENU_ITEMS);
        this.saveOrders(DEFAULT_ORDERS);
        this.saveHeldOrders(DEFAULT_HELD_ORDERS);
        this.saveKots(DEFAULT_KOT_TICKETS);
    },
};
export function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}
