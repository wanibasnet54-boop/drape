'use client'

import type { Listing, MatchResponse } from '@/lib/catalog/types'

/** An uploaded inspiration photo with the analysis Drapé produced for it, kept on this device. */
export interface SavedLook {
  id: string
  savedAt: number
  image: Blob
  response: MatchResponse
}

const DB_NAME = 'drape'
const DB_VERSION = 1
const LOOKS = 'looks'
const LISTINGS = 'listings'

let dbPromise: Promise<IDBDatabase> | null = null

function openDb(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB unavailable'))
  dbPromise ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(LOOKS)) db.createObjectStore(LOOKS, { keyPath: 'id' })
      if (!db.objectStoreNames.contains(LISTINGS)) db.createObjectStore(LISTINGS, { keyPath: 'id' })
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => {
      dbPromise = null
      reject(request.error)
    }
  })
  return dbPromise
}

function run<T>(store: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(store, mode)
        const request = fn(tx.objectStore(store))
        tx.oncomplete = () => resolve(request.result)
        tx.onerror = () => reject(tx.error)
        tx.onabort = () => reject(tx.error)
      }),
  )
}

export const savedStore = {
  allLooks: () => run<SavedLook[]>(LOOKS, 'readonly', (s) => s.getAll()),
  putLook: (look: SavedLook) => run(LOOKS, 'readwrite', (s) => s.put(look)),
  deleteLook: (id: string) => run(LOOKS, 'readwrite', (s) => s.delete(id)),
  allListings: () => run<Listing[]>(LISTINGS, 'readonly', (s) => s.getAll()),
  putListing: (listing: Listing) => run(LISTINGS, 'readwrite', (s) => s.put(listing)),
  deleteListing: (id: string) => run(LISTINGS, 'readwrite', (s) => s.delete(id)),
}

/** Stable ID for an image's contents, so saving the same photo twice keeps one entry. */
export async function fingerprintImage(image: Blob): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', await image.arrayBuffer())
  return Array.from(new Uint8Array(digest).slice(0, 12), (b) => b.toString(16).padStart(2, '0')).join('')
}
