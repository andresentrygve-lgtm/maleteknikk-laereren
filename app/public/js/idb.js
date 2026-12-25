// Lagrer kladder (strekene i skrivefeltet) lokalt på enheten i IndexedDB.
const DB = "maleteknikk", STORE = "drafts";
let dbp;
function open() {
  if (!dbp) dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbp;
}
async function tx(mode, fn) {
  const db = await open();
  return new Promise((res, rej) => {
    const t = db.transaction(STORE, mode);
    const req = fn(t.objectStore(STORE));
    t.oncomplete = () => res(req?.result);
    t.onerror = () => rej(t.error);
  });
}
export const getDraft = (key) => tx("readonly", (s) => s.get(key)).catch(() => null);
export const setDraft = (key, val) => tx("readwrite", (s) => s.put(val, key)).catch(() => null);
export const delDraft = (key) => tx("readwrite", (s) => s.delete(key)).catch(() => null);
