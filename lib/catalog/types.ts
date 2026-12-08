import type { CATEGORIES, OCCASIONS, TraitSet } from '@/lib/analysis/vocabulary'
import type { PlatformId } from '@/lib/shopping/platforms'

export type Category = (typeof CATEGORIES)[number]

export type Occasion = (typeof OCCASIONS)[number]

export interface PaletteSwatch {
  name: string
  hex: string
}

export interface StyleAnalysis {
  /** `vision` = read from the uploaded photo by a vision model; `curated` = hand-written example. */
  source: 'vision' | 'curated'
  garment: string
  category: Category | null
  silhouette: string
  neckline: string
  sleeves: string
  fabric: string
  pattern: string
  style: string
  occasions: Occasion[]
  palette: PaletteSwatch[]
  details: string[]
  searchQuery: string
  /** Optional so looks saved before keywords existed still load. */
  keywords?: string[]
  traits: TraitSet
}

/** A real product offer returned by a live shopping search. Never constructed from sample data. */
export interface Listing {
  id: string
  title: string
  image: string | null
  platformId: PlatformId
  /** Price in rupees as reported by the search result, or null when not reported. */
  priceInr: number | null
  /** The price text exactly as the search result displayed it. */
  priceText: string | null
  url: string
  /** `product` = the platform's own product page; `offer` = the search engine's page for this offer. */
  urlKind: 'product' | 'offer'
}

export type ShoppingStatus = 'live' | 'not-configured' | 'error'

export interface ShoppingResults {
  status: ShoppingStatus
  query: string
  /** Only listings sold on the six supported platforms. Empty unless status is `live`. */
  listings: Listing[]
}

export interface MatchResponse {
  analysis: StyleAnalysis
  shopping: ShoppingResults
}
