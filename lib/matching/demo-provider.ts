import { SAMPLE_PRODUCTS } from '@/lib/catalog/sample-products'
import type { MatchResult, StyleAnalysis } from '@/lib/catalog/types'
import type { MatchProvider } from './provider'

const SAMPLE_AFFINITY: Record<string, number> = {
  'blush-organza-dress': 96,
  'blush-ruffle-saree': 91,
  'rose-linen-coord': 88,
  'pastel-lehenga': 86,
  'ivory-chikankari-set': 84,
  'champagne-slip-dress': 82,
  'ivory-crochet-dress': 80,
  'lavender-skirt-set': 78,
  'silver-tissue-saree': 75,
  'sage-anarkali': 72,
  'white-poplin-top': 70,
  'grey-vest-coord': 64,
}

const SAMPLE_ANALYSIS: Omit<StyleAnalysis, 'isIllustrative'> = {
  silhouette: 'Tiered midi, puff sleeves',
  fabric: 'Sheer organza',
  mood: 'Romantic daywear',
  palette: [
    { name: 'Blush', hex: '#E8C4CF' },
    { name: 'Ivory', hex: '#F3EEE4' },
    { name: 'Tan', hex: '#C9A27E' },
  ],
}

function hashToInt(input: string): number {
  let hash = 2166136261
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function seededRandom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const demoMatchProvider: MatchProvider = {
  id: 'demo',
  async match({ seed, source }) {
    const random = seededRandom(hashToInt(seed))
    const jitter = source === 'sample' ? 0 : 10

    const results: MatchResult[] = SAMPLE_PRODUCTS.map((product) => {
      const base = SAMPLE_AFFINITY[product.id] ?? 70
      const offset = Math.round((random() - 0.5) * 2 * jitter)
      const similarity = Math.min(97, Math.max(58, base + offset))
      return { product, similarity, matchedOn: product.matchNotes }
    }).sort((a, b) => b.similarity - a.similarity)

    return {
      mode: 'demo',
      analysis: { ...SAMPLE_ANALYSIS, isIllustrative: source !== 'sample' },
      results,
    }
  },
}
