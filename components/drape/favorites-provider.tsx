'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { Listing, MatchResponse } from '@/lib/catalog/types'
import { fingerprintImage, savedStore, type SavedLook } from '@/lib/saved-store'

interface FavoritesValue {
  /** False until saved items have been read from this device. */
  ready: boolean
  /** Set when this browser blocks on-device storage (e.g. some private modes). */
  storageError: string | null
  saved: Listing[]
  /** Total saved items: inspiration looks plus saved product listings. */
  savedCount: number
  isSaved: (listingId: string) => boolean
  toggle: (listing: Listing) => void
  looks: SavedLook[]
  saveLook: (image: Blob, response: MatchResponse) => Promise<string>
  removeLook: (id: string) => void
}

const FavoritesContext = createContext<FavoritesValue | null>(null)

const STORAGE_ERROR = 'This browser is blocking on-device storage, so saves will only last for this visit.'

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [storageError, setStorageError] = useState<string | null>(null)
  const [savedMap, setSavedMap] = useState<Map<string, Listing>>(() => new Map())
  const [looks, setLooks] = useState<SavedLook[]>([])

  useEffect(() => {
    let cancelled = false
    Promise.all([savedStore.allListings(), savedStore.allLooks()])
      .then(([listings, storedLooks]) => {
        if (cancelled) return
        setSavedMap(new Map(listings.map((l) => [l.id, l])))
        setLooks(storedLooks.sort((a, b) => b.savedAt - a.savedAt))
      })
      .catch(() => !cancelled && setStorageError(STORAGE_ERROR))
      .finally(() => !cancelled && setReady(true))
    return () => {
      cancelled = true
    }
  }, [])

  const persist = useCallback((write: Promise<unknown>) => {
    write.catch(() => setStorageError(STORAGE_ERROR))
  }, [])

  const toggle = useCallback(
    (listing: Listing) => {
      setSavedMap((prev) => {
        const next = new Map(prev)
        if (next.has(listing.id)) {
          next.delete(listing.id)
          persist(savedStore.deleteListing(listing.id))
        } else {
          next.set(listing.id, listing)
          persist(savedStore.putListing(listing))
        }
        return next
      })
    },
    [persist],
  )

  const saveLook = useCallback(
    async (image: Blob, response: MatchResponse) => {
      const id = await fingerprintImage(image)
      const look: SavedLook = { id, savedAt: Date.now(), image, response }
      setLooks((prev) => [look, ...prev.filter((l) => l.id !== id)])
      persist(savedStore.putLook(look))
      return id
    },
    [persist],
  )

  const removeLook = useCallback(
    (id: string) => {
      setLooks((prev) => prev.filter((l) => l.id !== id))
      persist(savedStore.deleteLook(id))
    },
    [persist],
  )

  const value = useMemo<FavoritesValue>(
    () => ({
      ready,
      storageError,
      saved: Array.from(savedMap.values()),
      savedCount: looks.length + savedMap.size,
      isSaved: (id) => savedMap.has(id),
      toggle,
      looks,
      saveLook,
      removeLook,
    }),
    [ready, storageError, savedMap, toggle, looks, saveLook, removeLook],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
