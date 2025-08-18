import { Question, QuizCategory, QuizResult } from "@/data/quizData"
// import {  updateKeyAsync } from "../redux/dbVersionReducer"
import { store } from "../redux/store"


export enum CONSTANTS {
  Db_NAME = "kyc-onboarding",
  STORE_NAME = "titans",
  OBJECT_STORE = "quizresult"
}

interface EntitySchema {
  category: QuizCategory
  results: QuizResult[],
  startAt?: Date
  // categoryId: string
}

class MyindexedDB {
  dbName: string
  storeName: string
  version: number
  db: any
  constructor(dbName: string, storeName: string,version: number) {
    this.dbName = dbName;
    this.storeName = storeName;
    this.version = version
    this.db = null;
  }

  openDB(storeName: string) {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);
      request.onerror = (e: any) => {
        reject('Error opening database:');
      };

      request.onsuccess = (e: any) => {
        this.db = e.target.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (e: any) => {
        const db = e.target.result;

        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath: 'id', autoIncrement: true });
        }
      };
    });
  }

  addData(data: EntitySchema, storeName: string) {
    return new Promise(async (resolve, reject) => {
      if (!this.db) await this.openDB(storeName);

      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.add(data);

      request.onsuccess = () => {
        const value = store.get(request.result);
        value.onsuccess = () => resolve(value.result);
      }
      request.onerror = () => reject('Error adding data');
    });
  }

  getData(storeName: string,id:number) {
    return new Promise(async (resolve, reject) => {
      if (!this.db) await this.openDB(storeName);

      const tx = this.db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const getCursorRequest = store.openCursor()

      getCursorRequest.onsuccess = (e: any) => {
        const cursor = e.target.result;
        if (cursor) {
          if (cursor.value.id == id) {
            resolve({ data: cursor.value, status: 200 })
          } else cursor.continue();
        } else {
          resolve({ message: 'No document found', status: 404 });
        }
      }
      getCursorRequest.onerror = () =>{

         reject('Error reading data');
      }
    });
  }

  editData(storeName: string, data: EntitySchema, id: number | string) {
    return new Promise(async (resolve, reject) => {
      if (!this.db) await this.openDB(storeName);

      const dataStore = { id, ...data }
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.put(dataStore); // must include `id` in `data`

      request.onsuccess = () => {
        const value = store.get(request.result);
        value.onsuccess = () => resolve(value.result);
      }
      request.onerror = () => reject('Error updating data');
    });
  }

  deleteData(storeName: string, id:number) {
  return new Promise(async (resolve, reject) => {
    if (!this.db) await this.openDB(storeName);

    const tx = this.db.transaction(storeName, 'readwrite');
    const objStore = tx.objectStore(storeName);
    let request = objStore.delete(id)

    request.onerror = (e) => {
      console.log('error opening database', e)
      reject('Error deleting item');
    };

    request.onsuccess = (e: any) => {
      // store.dispatch(updateKeyAsync(null))
      resolve(`Object store with key ${id} deleted`);
    };
  });
  }
}


export default MyindexedDB