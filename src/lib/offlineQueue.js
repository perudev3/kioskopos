import { currentUser } from './session';

const DB_NAME = 'kiopos-local';
const STORE = 'pending_sales';

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getPendingSales() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly');
    const request = tx.objectStore(STORE).getAll();
    // Cada usuario sincroniza solo sus ventas (las antiguas no tienen dueño registrado)
    request.onsuccess = () => resolve((request.result || []).filter(r => !r.user_id || r.user_id === currentUser()?.id));
    request.onerror = () => reject(request.error);
    tx.oncomplete = () => db.close();
  });
}

export async function enqueueSale(payload) {
  const db = await openDb();
  const id = payload.idempotency_key || (window.crypto?.randomUUID ? window.crypto.randomUUID() : 'sale-' + Date.now() + '-' + Math.random().toString(36).slice(2));
  const record = { id, user_id: currentUser()?.id ?? null, payload: { ...payload, idempotency_key: id }, created_at: new Date().toISOString(), last_error: null };
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(record);
    tx.oncomplete = () => { db.close(); resolve(record); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

export async function removePendingSale(id) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}

export async function markPendingSaleError(id, message) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    const store = tx.objectStore(STORE);
    const get = store.get(id);
    get.onsuccess = () => { if (get.result) { get.result.last_error = message; store.put(get.result); } };
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  });
}