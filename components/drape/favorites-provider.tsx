'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { MatchResult } from '@/lib/catalog/types'

interface FavoritesValue {
  saved: MatchResult[]
  isSaved: (productId: string) => boolean
  toggle: (result: MatchResult) => void
}

const FavoritesContext = createContext<FavoritesValue | null>(null)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [savedMap, setSavedMap] = useState<Map<string, MatchResult>>(() => new Map())

  const toggle = useCallback((result: MatchResult) => {
    setSavedMap((prev) => {
      const next = new Map(prev)
      if (next.has(result.product.id)) next.delete(result.product.id)
      else next.set(result.product.id, result)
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
