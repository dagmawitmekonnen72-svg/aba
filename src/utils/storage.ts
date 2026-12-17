import { GiftContent } from '../types/gift';
import { DEFAULT_GIFT_CONTENT } from '../data/defaultGiftContent';

const CONTENT_STORAGE_KEY = 'still_you_gift_content_v1';
const DB_NAME = 'still_you_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'media_blobs';

export function mergeGiftContent(parsed?: Partial<GiftContent> | null): GiftContent {
  if (!parsed) return DEFAULT_GIFT_CONTENT;
  return {
    ...DEFAULT_GIFT_CONTENT,
    ...parsed,
    opening: { ...DEFAULT_GIFT_CONTENT.opening, ...(parsed.opening || {}) },
    timelineIntro: { ...DEFAULT_GIFT_CONTENT.timelineIntro, ...(parsed.timelineIntro || {}) },
    galleryIntro: { ...DEFAULT_GIFT_CONTENT.galleryIntro, ...(parsed.galleryIntro || {}) },
    effort: { ...DEFAULT_GIFT_CONTENT.effort, ...(parsed.effort || {}) },
    distance: { ...DEFAULT_GIFT_CONTENT.distance, ...(parsed.distance || {}) },
    thingsILoveIntro: { ...DEFAULT_GIFT_CONTENT.thingsILoveIntro, ...(parsed.thingsILoveIntro || {}) },
    letter: { ...DEFAULT_GIFT_CONTENT.letter, ...(parsed.letter || {}) },
    chaptersIntro: { ...DEFAULT_GIFT_CONTENT.chaptersIntro, ...(parsed.chaptersIntro || {}) },
    dreamMoments:
      parsed.dreamMoments && parsed.dreamMoments.length > 0
        ? parsed.dreamMoments
        : DEFAULT_GIFT_CONTENT.dreamMoments,
    surprises: {
      ...DEFAULT_GIFT_CONTENT.surprises,
      ...(parsed.surprises || {}),
      missMeLetter: {
        ...DEFAULT_GIFT_CONTENT.surprises.missMeLetter,
        ...(parsed.surprises?.missMeLetter || {}),
      },
      difficultDaysCard: {
        ...DEFAULT_GIFT_CONTENT.surprises.difficultDaysCard,
        ...(parsed.surprises?.difficultDaysCard || {}),
      },
    },
    finalMessage: { ...DEFAULT_GIFT_CONTENT.finalMessage, ...(parsed.finalMessage || {}) },
    music: { ...DEFAULT_GIFT_CONTENT.music, ...(parsed.music || {}) },
  };
}

export function hasSavedLocalContent(): boolean {
  try {
    return localStorage.getItem(CONTENT_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

export function loadGiftContent(): GiftContent {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return DEFAULT_GIFT_CONTENT;
    const parsed = JSON.parse(raw) as Partial<GiftContent>;
    return mergeGiftContent(parsed);
  } catch {
    return DEFAULT_GIFT_CONTENT;
  }
}

export function saveGiftContent(content: GiftContent): void {
  try {
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Ignore quota failures gracefully
  }
}

export function resetGiftContent(): void {
  try {
    localStorage.removeItem(CONTENT_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

function openMediaDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMediaDataUrl(mediaId: string, dataUrl: string): Promise<void> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(dataUrl, mediaId);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function getMediaDataUrl(mediaId: string): Promise<string | null> {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(mediaId);
    req.onsuccess = () => {
      db.close();
      resolve((req.result as string | undefined) ?? null);
    };
    req.onerror = () => {
      db.close();
      reject(req.error);
    };
  });
}

export async function getAllMediaMap(): Promise<Record<string, string>> {
  try {
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const map: Record<string, string> = {};
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
          map[String(cursor.key)] = String(cursor.value);
          cursor.continue();
        } else {
          db.close();
          resolve(map);
        }
      };
      cursorReq.onerror = () => {
        db.close();
        resolve({});
      };
    });
  } catch {
    return {};
  }
}

export async function deleteMediaDataUrl(mediaId: string): Promise<void> {
  try {
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(mediaId);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Ignore
  }
}

export async function clearAllMedia(): Promise<void> {
  try {
    const db = await openMediaDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Ignore
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
