let DB = null;
const DB_NAME = "LocalLifeLine";
const DB_VERSION = 2;

// IndexedDB event based hai aur asynchronous hai that means ki isme previous task ka wait kiye bina next task pe move ho jayega jisse hume issues aa skte hai. Ishko resolve krne ke hum promise ka use krte hai jo hume isse synchronous bnane deta hai means control deta hai synchronoius krne ka isliye ishe promise mai wrap krte hai.

export function initDB() {
  return new Promise((resolve, reject) => {

    // TODO : OPENING DATABASE
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    // TODO: ONUPGRADENEEDED
    // *   Runs only when: - DB created first time - Version number changes
    request.onupgradeneeded = (event) => {
      DB = event.target.result;

      if (!DB.objectStoreNames.contains("reports")) {
        const store = DB.createObjectStore("reports", { keyPath: "id", autoIncrement: true });

        // * Create indexes for faster searching
        store.createIndex("type", "type", { unique: false });
        store.createIndex("timestamp", "timestamp", { unique: false });
        store.createIndex("synced", "synced", { unique: false });

      }
    }

    // TODO : ONSUCCESS
    request.onsuccess = (event) => {
      DB = event.target.result;

      DB.onversionchange = () => {
        DB.close();
        alert("Database version changed. Please reload.");
      }
      resolve(DB);
    }

    // TODO : ONERROR
    request.onerror = (event) => {
      console.error("Database error", event.target.error);
      reject(event.target.error);
    }

  })
}


// TODO : GETDB
// * Give me ready database instance
export function getDB() {
  if (!DB) {
    throw new Error("Database not initialized. Call initDB first.")
  }
  return DB;
}


// TODO : ADD REPORTS
export function addReport(data) {
  return new Promise((resolve, reject) => {
    const db = getDB();
    const tx = db.transaction("reports", "readwrite");
    const store = tx.objectStore("reports");

    const request = store.put(data);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  })
}


export function getReport() {
  return new Promise((resolve, reject) => {
    const db = getDB();
    const tx = db.transaction("reports", "readonly");
    const store = tx.objectStore("reports");

    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  })
}
