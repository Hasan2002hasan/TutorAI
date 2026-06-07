// ─────────────────────────────────────────
//  db.js  —  IndexedDB database layer
//  Stores full chat sessions permanently
//  in the browser. No server needed.
// ─────────────────────────────────────────

const DB_NAME    = 'TutorAI';
const DB_VERSION = 1;
const STORE      = 'sessions';

let _db = null;

// ── Open / init the database ────────────
function openDB() {
  return new Promise((resolve, reject) => {
    if (_db) return resolve(_db);

    const req = indexedDB.open(DB_NAME, DB_VERSION);

    // First time: create the object store
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, {
          keyPath: 'id',
          autoIncrement: true,
        });
        store.createIndex('subject',   'subject',   { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };

    req.onsuccess = e => { _db = e.target.result; resolve(_db); };
    req.onerror   = e => reject(e.target.error);
  });
}

// ── Save a new session ──────────────────
/**
 * @param {string} subject   - e.g. 'Mathematics'
 * @param {string} title     - First user question (used as display title)
 * @param {Array}  messages  - [{role, content}, ...]
 * @returns {Promise<number>} - The new session id
 */
async function saveSession(subject, title, messages) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx    = db.transaction(STORE, 'readwrite');
    const store = tx.objectStore(STORE);
    const req   = store.add({
      subject,
      title:     title.slice(0, 80),   // cap title length
      messages,
      createdAt: Date.now(),
    });
    req.onsuccess = e => resolve(e.target.result);
    req.onerror   = e => reject(e.target.error);
  });
}

// ── Update an existing session ──────────
/**
 * Called after every AI reply so messages stay in sync.
 */
async function updateSession(id, messages) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx    = db.transaction(STORE, 'readwrite');
    const store = tx.objectStore(STORE);
    const getReq = store.get(id);
    getReq.onsuccess = e => {
      const record = e.target.result;
      if (!record) return resolve();
      record.messages = messages;
      const putReq = store.put(record);
      putReq.onsuccess = () => resolve();
      putReq.onerror   = ev => reject(ev.target.error);
    };
    getReq.onerror = e => reject(e.target.error);
  });
}

// ── Load all sessions (newest first) ───
async function getAllSessions() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx    = db.transaction(STORE, 'readonly');
    const store = tx.objectStore(STORE);
    const req   = store.getAll();
    req.onsuccess = e => {
      const all = e.target.result || [];
      resolve(all.sort((a, b) => b.createdAt - a.createdAt));
    };
    req.onerror = e => reject(e.target.error);
  });
}

// ── Load one session by id ──────────────
async function getSession(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx    = db.transaction(STORE, 'readonly');
    const store = tx.objectStore(STORE);
    const req   = store.get(id);
    req.onsuccess = e => resolve(e.target.result);
    req.onerror   = e => reject(e.target.error);
  });
}

// ── Delete one session ──────────────────
async function deleteSession(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx    = db.transaction(STORE, 'readwrite');
    const store = tx.objectStore(STORE);
    const req   = store.delete(id);
    req.onsuccess = () => resolve();
    req.onerror   = e => reject(e.target.error);
  });
}
