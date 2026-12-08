import 'server-only'
import type { MatchResponse, StyleAnalysis } from '@/lib/catalog/types'
import { searchListings } from '@/lib/shopping/search'

export { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES } from './limits'

export async function recommend(analysis: StyleAnalysis): Promise<MatchResponse> {
  return { analysis, shopping: await searchListings(analysis.searchQuery) }
}
