import { COLOR_FAMILIES } from '@/lib/analysis/vocabulary'
import type { StyleAnalysis } from '@/lib/catalog/types'

const CATEGORY_TERMS: Record<string, string> = {
  Dresses: 'dress',
  'Kurtas & Sets': 'kurta set',
  Sarees: 'saree',
  Tops: 'top',
  'Co-ords': 'co-ord set',
  Lehengas: 'lehenga',
}

export interface QueryRefinements {
  category: string | null
  color: string | null
  occasion: string | null
}

/**
 * Builds the shopping query from the photo analysis plus any filters that change
 * what should be searched for. Unrefined, it is exactly the analysis query.
 */
export function buildSearchQuery(analysis: StyleAnalysis, refine: QueryRefinements) {
  let words = analysis.searchQuery.trim().split(/\s+/).filter(Boolean)

  if (refine.color) {
    const colorWords = new Set<string>([
      ...COLOR_FAMILIES.map((c) => c.toLowerCase()),
      ...analysis.palette.flatMap((s) => s.name.toLowerCase().split(/\s+/)),
    ])
    words = [refine.color.toLowerCase(), ...words.filter((w) => !colorWords.has(w.toLowerCase()))]
  }

  if (refine.category && refine.category !== analysis.category) {
    const knownTerms = new Set(Object.values(CATEGORY_TERMS).flatMap((t) => t.split(' ')))
    knownTerms.add('set').add('sarees').add('dresses').add('kurta').add('kurti')
    words = [...words.filter((w) => !knownTerms.has(w.toLowerCase())), CATEGORY_TERMS[refine.category] ?? refine.category]
  }

  if (refine.occasion) words.push(`for ${refine.occasion.toLowerCase()}`)

  return words.join(' ').replace(/\s+/g, ' ').trim()
}
