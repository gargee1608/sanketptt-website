// Recordings are stored in IndexedDB (much larger limit than localStorage).
const DB_NAME = 'sanketptt';
const DB_STORE = 'recordings';
const LEGACY_KEY = 'sanketptt_recordings'; // old localStorage key, migrated once
export const KEEP_MIN_MS = 24 * 60 * 60 * 1000; // recordings are kept for at least 1 day

let dbPromise = null;

function openDb() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(DB_STORE, { keyPath: 'id' });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

function dbRequest(mode, action) {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, mode);
        const req = action(tx.objectStore(DB_STORE));
        tx.oncomplete = () => resolve(req ? req.result : undefined);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      })
  );
}

// All saved recordings, newest first
export function loadSavedRecordings() {
  return dbRequest('readonly', (s) => s.getAll()).then((list) => list.sort((a, b) => b.id - a.id));
}

function putRecording(rec) {
  return dbRequest('readwrite', (s) => s.put(rec));
}

// Save transcript fields onto an already saved recording
export function updateRecording(rec) {
  return putRecording(rec).catch((err) => console.warn('Could not save transcript', err));
}

function deleteRecording(id) {
  return dbRequest('readwrite', (s) => s.delete(id));
}

// Saves a recording. If the browser is out of space, it removes only the oldest
// recordings that are already older than KEEP_MIN_MS, then retries.
// Recordings younger than 1 day are never deleted.
export async function saveRecording(rec) {
  try {
    await putRecording(rec);
    return true;
  } catch (err) {
    const cutoff = Date.now() - KEEP_MIN_MS;
    const expired = (await loadSavedRecordings()).filter((r) => r.id < cutoff).reverse(); // oldest first
    for (const old of expired) {
      await deleteRecording(old.id);
      try {
        await putRecording(rec);
        return true;
      } catch (e) {
        /* still full, try removing the next expired one */
      }
    }
    console.warn('Could not save recording (storage full, nothing older than 1 day to remove)', err);
    return false;
  }
}

// One-time move of recordings saved by the old localStorage version
export async function migrateLegacyRecordings() {
  let legacy = null;
  try {
    legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || 'null');
  } catch {
    return;
  }
  if (!Array.isArray(legacy)) return;
  let allMoved = true;
  for (const r of legacy) {
    try {
      const blob = await (await fetch(r.audio)).blob();
      await putRecording({
        id: r.id || Date.now(),
        name: r.name || 'You',
        blob,
        duration: r.duration || 1,
        meta: r.meta || '',
      });
    } catch (e) {
      allMoved = false;
      console.warn('Could not migrate a recording', e);
    }
  }
  if (allMoved) localStorage.removeItem(LEGACY_KEY);
}

// Ask the browser not to clear this site's recordings under storage pressure
export function requestPersistentStorage() {
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
}
