export type StoreId = 'myntra' | 'ajio' | 'nykaa-fashion' | 'tata-cliq'

export type IntegrationStatus = 'planned' | 'in-progress' | 'live'

export interface StoreInfo {
  id: StoreId
  name: string
  integration: IntegrationStatus
}

export type Category =
  | 'Dresses'
  | 'Kurtas & Sets'
  | 'Sarees'
  | 'Tops'
  | 'Co-ords'
  | 'Lehengas'

export type Occasion =
  | 'Everyday'
  | 'Office'
  | 'Festive'
  | 'Wedding'
  | 'Vacation'
  | 'Party'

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
  matchNotes: string[]
  /** Null until a retailer integration supplies a verified product URL. */
  productUrl: string | null
}

export interface MatchResult {
  product: Product
  similarity: number
  matchedOn: string[]
}

export interface PaletteSwatch {
  name: string
  hex: string
}

export interface StyleAnalysis {
  silhouette: string
  fabric: string
  mood: string
  palette: PaletteSwatch[]
  /** True when the analysis is a placeholder rather than derived from the uploaded image. */
  isIllustrative: boolean
}

export type MatchMode = 'demo' | 'live'

export interface MatchResponse {
  mode: MatchMode
  analysis: StyleAnalysis
  results: MatchResult[]
}
