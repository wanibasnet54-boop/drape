import type { StoreId, StoreInfo, StoreSearchLink } from './types'

function slugify(query: string) {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const STORES: Record<StoreId, StoreInfo> = {
  myntra: {
    id: 'myntra',
    name: 'Myntra',
    integration: 'planned',
    searchUrl: (q) => `https://www.myntra.com/${slugify(q)}?rawQuery=${encodeURIComponent(q)}`,
  },
  ajio: {
    id: 'ajio',
    name: 'Ajio',
    integration: 'planned',
    searchUrl: (q) => `https://www.ajio.com/search/?text=${encodeURIComponent(q)}`,
  },
  'nykaa-fashion': {
    id: 'nykaa-fashion',
    name: 'Nykaa Fashion',
    integration: 'planned',
    searchUrl: (q) => `https://www.nykaafashion.com/catalogsearch/result/?q=${encodeURIComponent(q)}`,
  },
  'tata-cliq': {
    id: 'tata-cliq',
    name: 'Tata CLiQ',
    integration: 'planned',
    searchUrl: (q) => `https://www.tatacliq.com/search/?searchCategory=all&text=${encodeURIComponent(q)}`,
  },
}

export const STORE_LIST = Object.values(STORES)

export function buildStoreSearches(query: string): StoreSearchLink[] {
  const trimmed = query.trim().slice(0, 120)
  if (!trimmed) return []
  return STORE_LIST.map((store) => ({
    storeId: store.id,
    storeName: store.name,
    url: store.searchUrl(trimmed),
  }))
}
