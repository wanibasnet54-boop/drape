import { SAMPLE_PRODUCTS } from '@/lib/catalog/sample-products'
import type { ProductSearchProvider } from './provider'
import { rankByTraits } from './rank'

export const demoSearchProvider: ProductSearchProvider = {
  id: 'demo-catalogue',
  mode: 'demo',
  async search(analysis) {
    return rankByTraits(SAMPLE_PRODUCTS, analysis)
  },
}
