const AUTH_TOKEN_KEY = 'temptcafe_auth_token_v1';
const API_BASE_KEY = 'temptcafe_api_base_v1';

export function getApiBaseUrl() {
  try {
    const custom = localStorage.getItem(API_BASE_KEY)?.trim();
    if (custom) return custom.replace(/\/+$/, '');
  } catch {
    // Ignore storage error
  }
  const isNative = Boolean(typeof window !== 'undefined' && window.Capacitor?.isNativePlatform?.());
  if (isNative) {
    const hostIp = import.meta.env.VITE_LOCAL_IP || 'localhost';
    return `http://${hostIp}:4000`;
  }
  return '';
}

export function setApiBaseUrl(url) {
  try {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    if (clean) {
      localStorage.setItem(API_BASE_KEY, clean);
    } else {
      localStorage.removeItem(API_BASE_KEY);
    }
  } catch {
    // Ignore storage error
  }
}

export function getStoredAuthToken() {
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredAuthToken(token) {
  try {
    if (token) {
      localStorage.setItem(AUTH_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {
    // Ignore storage error
  }
}

async function apiRequest(path, options = {}) {
  const token = getStoredAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${getApiBaseUrl()}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('Cannot reach TemptCafe server. Start it with "npm run dev".');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const authApi = {
  login(credentials) {
    return apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },
  me() {
    return apiRequest('/api/auth/me');
  },
  listUsers() {
    return apiRequest('/api/users');
  },
  saveUser(user) {
    return apiRequest('/api/users', {
      method: 'POST',
      body: JSON.stringify(user),
    });
  },
  deleteUser(id) {
    return apiRequest(`/api/users/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};

export const posApi = {
  bootstrap() {
    return apiRequest('/api/bootstrap');
  },
  saveCollection(collection, data) {
    return apiRequest(`/api/state/${encodeURIComponent(collection)}`, {
      method: 'PUT',
      body: JSON.stringify({ data }),
    });
  },
  restoreBackup(payload) {
    return apiRequest('/api/backup/restore', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  resetDemo() {
    return apiRequest('/api/backup/reset', {
      method: 'POST',
    });
  },
};
