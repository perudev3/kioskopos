import api from './axios';

// Las imágenes se sirven desde la carpeta public del API: la URL sale de la misma configuración
const STORAGE_BASE = String(api.defaults.baseURL || '').replace(/\/api\/?$/, '');

// La BD puede guardar URLs con un dominio antiguo: se conserva solo la ruta desde /storage
export const resolveImageUrl = (value) => {
  if (!value) return '';
  const raw = String(value).trim();
  if (raw.startsWith('blob:') || raw.startsWith('data:')) return raw;

  let path = raw;
  if (/^https?:\/\//i.test(raw)) {
    try {
      const parsed = new URL(raw);
      const storageIndex = parsed.pathname.indexOf('/storage/');
      if (storageIndex === -1) return raw;
      path = parsed.pathname.slice(storageIndex + 1) + parsed.search + parsed.hash;
    } catch (_) {
      return raw;
    }
  }

  const storageMatch = path.match(/(?:^|\/)(storage\/[^?#]+)/);
  if (storageMatch) return `${STORAGE_BASE}/${storageMatch[1]}`;

  const clean = path.split(/[?#]/, 1)[0].replace(/^\/+/, '').replace(/^products\//, '');
  return `${STORAGE_BASE}/storage/products/${clean}`;
};
