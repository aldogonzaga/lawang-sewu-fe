const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

const VISITOR_TOKEN_KEY = 'ls_visitor_token';
const ADMIN_TOKEN_KEY = 'ls_admin_token';

function readStored(key) {
  if (typeof window === 'undefined') return '';
  return window.localStorage.getItem(key) || window.sessionStorage.getItem(key) || '';
}

function writeStored(key, value, remember = true) {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(key);
  window.sessionStorage.removeItem(key);
  if (!value) return;
  if (remember) {
    window.localStorage.setItem(key, value);
  } else {
    window.sessionStorage.setItem(key, value);
  }
}

export const tokenStorage = {
  getVisitor: () => readStored(VISITOR_TOKEN_KEY),
  setVisitor: (token, remember = true) => writeStored(VISITOR_TOKEN_KEY, token, remember),
  clearVisitor: () => writeStored(VISITOR_TOKEN_KEY, ''),

  getAdmin: () => readStored(ADMIN_TOKEN_KEY),
  setAdmin: (token, remember = true) => writeStored(ADMIN_TOKEN_KEY, token, remember),
  clearAdmin: () => writeStored(ADMIN_TOKEN_KEY, ''),
};

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function extractErrorMessage(data, fallback = 'Terjadi kesalahan pada server.') {
  if (!data) return fallback;
  if (data.errors && typeof data.errors === 'object') {
    const firstKey = Object.keys(data.errors)[0];
    if (firstKey && Array.isArray(data.errors[firstKey]) && data.errors[firstKey][0]) {
      return data.errors[firstKey][0];
    }
  }
  return data.reason || data.message || fallback;
}

export async function apiRequest(path, { method = 'GET', body, token, headers = {} } = {}) {
  const reqHeaders = {
    Accept: 'application/json',
    ...headers,
  };

  if (body !== undefined) {
    reqHeaders['Content-Type'] = 'application/json';
  }
  if (token) {
    reqHeaders.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers: reqHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Tidak dapat terhubung ke server backend. Pastikan server Laravel sedang berjalan.', 0);
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await response.json().catch(() => null);
  }

  if (!response.ok) {
    throw new ApiError(extractErrorMessage(data, `Permintaan gagal (${response.status}).`), response.status, data);
  }

  return data;
}

export const publicApi = {
  getTicketTypes: () => apiRequest('/api/ticket-types'),
  getAnnouncements: () => apiRequest('/api/announcements'),
};

export const visitorApi = {
  login: (identifier, password) =>
    apiRequest('/api/auth/login', { method: 'POST', body: { identifier, password } }),
  googleRedirect: () =>
    apiRequest('/api/auth/google/redirect'),
  register: (name, email, password) =>
    apiRequest('/api/auth/register', { method: 'POST', body: { name, email, password } }),
  forgotPassword: (email) =>
    apiRequest('/api/auth/forgot-password', { method: 'POST', body: { email } }),
  me: (token) => apiRequest('/api/auth/me', { token }),
  logout: (token) => apiRequest('/api/auth/logout', { method: 'POST', token }),
  getBookings: (token) => apiRequest('/api/bookings', { token }),
  createBooking: (token, payload) =>
    apiRequest('/api/bookings', { method: 'POST', token, body: payload }),
  syncPayment: (token, code) =>
    apiRequest(`/api/bookings/${encodeURIComponent(code)}/sync-payment`, {
      method: 'POST',
      token,
    }),
};

export const adminApi = {
  login: (identifier, password) =>
    apiRequest('/api/admin/login', { method: 'POST', body: { identifier, password } }),
  me: (token) => apiRequest('/api/auth/me', { token }),
  logout: (token) => apiRequest('/api/auth/logout', { method: 'POST', token }),
  getDashboard: (token, range = '7') =>
    apiRequest(`/api/admin/dashboard?range=${encodeURIComponent(range)}`, { token }),
  getTicketTypes: (token) => apiRequest('/api/admin/ticket-types', { token }),
  createTicketType: (token, payload) =>
    apiRequest('/api/admin/ticket-types', { method: 'POST', token, body: payload }),
  updateTicketType: (token, id, payload) =>
    apiRequest(`/api/admin/ticket-types/${encodeURIComponent(id)}`, { method: 'PUT', token, body: payload }),
  deleteTicketType: (token, id) =>
    apiRequest(`/api/admin/ticket-types/${encodeURIComponent(id)}`, { method: 'DELETE', token }),
  getBookings: (token, params = {}) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.status && params.status !== 'Semua') qs.set('status', params.status);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return apiRequest(`/api/admin/bookings${suffix}`, { token });
  },
  updateBookingStatus: (token, code, status) =>
    apiRequest(`/api/admin/bookings/${encodeURIComponent(code)}/status`, {
      method: 'PATCH',
      token,
      body: { status },
    }),
  deleteBooking: (token, code) =>
    apiRequest(`/api/admin/bookings/${encodeURIComponent(code)}`, { method: 'DELETE', token }),
  scanCode: (token, code) =>
    apiRequest('/api/admin/scan', { method: 'POST', token, body: { code } }),
  getAnnouncements: (token) => apiRequest('/api/admin/announcements', { token }),
  createAnnouncement: (token, payload) =>
    apiRequest('/api/admin/announcements', { method: 'POST', token, body: payload }),
  updateAnnouncement: (token, id, payload) =>
    apiRequest(`/api/admin/announcements/${encodeURIComponent(id)}`, { method: 'PUT', token, body: payload }),
  deleteAnnouncement: (token, id) =>
    apiRequest(`/api/admin/announcements/${encodeURIComponent(id)}`, { method: 'DELETE', token }),
};

