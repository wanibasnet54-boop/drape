import { formatTrait } from '@/lib/analysis/vocabulary'
import type { MatchResult, Product, StyleAnalysis } from '@/lib/catalog/types'

const WEIGHTS = {
  category: 3,
  color: 2,
  silhouette: 1.5,
  fabric: 1.5,
  pattern: 1,
  style: 1,
  occasion: 0.75,
} as const

function overlap<T>(a: readonly T[], b: readonly T[]) {
  const set = new Set(b)
  return a.filter((value) => set.has(value))
}

/**
 * Ranks products by explicit trait overlap with an analysed outfit.
 * The score only orders results; shared traits explain why each one appears.
 */
export function rankByTraits(products: Product[], analysis: StyleAnalysis): MatchResult[] {
  const { traits } = analysis
  const colorFamilies = traits.colors

  return products
    .map((product) => {
      const shared: string[] = []
      let relevance = 0

      if (analysis.category && product.category === analysis.category) {
        relevance += WEIGHTS.category
        shared.push(product.category)
      }

      const colors = overlap(product.traits.colors, colorFamilies)
      relevance += colors.length * WEIGHTS.color
      shared.push(...colors)

      const silhouette = overlap(product.traits.silhouette, traits.silhouette)
      relevance += silhouette.length * WEIGHTS.silhouette
      shared.push(...silhouette.map(formatTrait))

      const fabric = overlap(product.traits.fabric, traits.fabric)
      relevance += fabric.length * WEIGHTS.fabric
      shared.push(...fabric.map(formatTrait))

      const pattern = overlap(product.traits.pattern, traits.pattern)
      relevance += pattern.length * WEIGHTS.pattern
      shared.push(...pattern.map(formatTrait))

      const style = overlap(product.traits.style, traits.style)
      relevance += style.length * WEIGHTS.style
      shared.push(...style.map(formatTrait))

      const occasions = overlap(product.occasions, analysis.occasions)
      relevance += occasions.length * WEIGHTS.occasion
      shared.push(...occasions)

      return { product, relevance, sharedTraits: shared }
    })
    .filter((result) => result.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance || a.product.priceInr - b.product.priceInr)
}
