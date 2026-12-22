import api from './axios';

const API_BASE = String(api.defaults.baseURL || '').replace(/\\/$/, '');

// Todas las imágenes propias se sirven mediante Laravel; no dependen del symlink public/storage.
export const resolveImageUrl = (value) => {
  if (!value) return '';
  const raw = String(value).trim();
  if (raw.startsWith('blob:') || raw.startsWith('data:')) return raw;

  let path = raw;
  if (/^https?:\\/\\//i.test(raw)) {
    try {
      const parsed = new URL(raw);
      path = parsed.pathname;
      if (!path.includes('/storage/') && !path.includes('/api/product-images/')) return raw;
    } catch (_) {
      return raw;
    }
  }

  let filename = '';
  const apiImageMatch = path.match(/\\/api\\/product-images\\/([^/?#]+)/i);
  const storageMatch = path.match(/\\/storage\\/products\\/([^/?#]+)/i);
  if (apiImageMatch) filename = apiImageMatch[1];
  else if (storageMatch) filename = storageMatch[1];
  else filename = path.split(/[?#]/, 1)[0].split('/').pop() || '';

  if (!filename || filename === '.' || filename === '..') return '';
  return `${API_BASE}/product-images/${encodeURIComponent(filename)}`;
};
