import type { CATEGORIES, OCCASIONS, TraitSet } from '@/lib/analysis/vocabulary'

export type StoreId = 'myntra' | 'ajio' | 'nykaa-fashion' | 'tata-cliq'

export type IntegrationStatus = 'planned' | 'in-progress' | 'live'

export interface StoreInfo {
  id: StoreId
  name: string
  integration: IntegrationStatus
  /** Builds a link to the retailer's own public search results page. */
  searchUrl: (query: string) => string
}

export type Category = (typeof CATEGORIES)[number]

export type Occasion = (typeof OCCASIONS)[number]

export interface Product {
  id: string
  name: string
  brand: string
  category: Category
  color: string
  colorHex: string
  occasions: Occasion[]
  priceInr: number
  storeId: StoreId
  image: string
  traits: TraitSet
  /** True for demonstration catalogue items that are not real listings. */
  isSample: boolean
  /** Null until a retailer integration supplies a verified product URL. */
  productUrl: string | null
}

export interface MatchResult {
  product: Product
  /** Internal ranking score from trait overlap. Not a similarity percentage and never shown to users. */
  relevance: number
  /** Human-readable traits the product shares with the analysed outfit. */
  sharedTraits: string[]
}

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
  fabric: string
  pattern: string
  style: string
  occasions: Occasion[]
  palette: PaletteSwatch[]
  details: string[]
  searchQuery: string
  traits: TraitSet
}

/** `demo` = ranked from the demonstration catalogue; `live` = real retailer listings. */
export type MatchMode = 'demo' | 'live'

export interface StoreSearchLink {
  storeId: StoreId
  storeName: string
  url: string
}

export interface MatchResponse {
  mode: MatchMode
  analysis: StyleAnalysis
  results: MatchResult[]
  storeSearches: StoreSearchLink[]
}
