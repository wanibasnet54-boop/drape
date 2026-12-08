import type { MatchMode, MatchResult, StyleAnalysis } from '@/lib/catalog/types'

/**
 * Contract for anything that turns a style analysis into ranked products.
 * The demo provider ranks the sample catalogue; a live provider would query
 * a retailer or affiliate product feed with the same analysis.
 */
export interface ProductSearchProvider {
  id: string
  mode: MatchMode
  search(analysis: StyleAnalysis): Promise<MatchResult[]>
}
