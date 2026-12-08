'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { Listing } from '@/lib/catalog/types'

interface FavoritesValue {
  saved: Listing[]
  isSaved: (listingId: string) => boolean
  toggle: (listing: Listing) => void
}

const FavoritesContext = createContext<FavoritesValue | null>(null)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [savedMap, setSavedMap] = useState<Map<string, Listing>>(() => new Map())

  const toggle = useCallback((listing: Listing) => {
    setSavedMap((prev) => {
      const next = new Map(prev)
      if (next.has(listing.id)) next.delete(listing.id)
      else next.set(listing.id, listing)
      return next
    })
  }, [])

  const value = useMemo<FavoritesValue>(
    () => ({
      saved: Array.from(savedMap.values()),
      isSaved: (id) => savedMap.has(id),
      toggle,
    }),
    [savedMap, toggle],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider')
  return ctx
}
