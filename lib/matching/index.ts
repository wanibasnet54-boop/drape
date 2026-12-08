import { buildStoreSearches } from '@/lib/catalog/stores'
import type { MatchResponse, StyleAnalysis } from '@/lib/catalog/types'
import { demoSearchProvider } from './demo-provider'
import type { ProductSearchProvider } from './provider'

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] as const

export function getSearchProvider(): ProductSearchProvider {
  return demoSearchProvider
}

export async function recommend(analysis: StyleAnalysis): Promise<MatchResponse> {
  const provider = getSearchProvider()
  const results = await provider.search(analysis)
  return {
    mode: provider.mode,
    analysis,
    results,
    storeSearches: buildStoreSearches(analysis.searchQuery),
  }
}

export type { ProductSearchProvider } from './provider'
