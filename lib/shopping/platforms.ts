export const PLATFORM_IDS = ['myntra', 'ajio', 'amazon-fashion', 'flipkart', 'tata-cliq', 'nykaa-fashion'] as const

export type PlatformId = (typeof PLATFORM_IDS)[number]

export interface Platform {
  id: PlatformId
  name: string
  /** Hostnames whose product URLs belong to this platform. */
  hosts: string[]
  /** Normalised merchant names as reported by shopping search results. */
  sourceAliases: string[]
  /** Builds a link to the platform's own public search results page. */
  searchUrl: (query: string) => string
}

function slugify(query: string) {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const q = encodeURIComponent

export const PLATFORMS: Record<PlatformId, Platform> = {
  myntra: {
    id: 'myntra',
    name: 'Myntra',
    hosts: ['myntra.com'],
    sourceAliases: ['myntra'],
    searchUrl: (query) => `https://www.myntra.com/${slugify(query)}?rawQuery=${q(query)}`,
  },
  ajio: {
    id: 'ajio',
    name: 'AJIO',
    hosts: ['ajio.com'],
    sourceAliases: ['ajio', 'ajiocom'],
    searchUrl: (query) => `https://www.ajio.com/search/?text=${q(query)}`,
  },
  'amazon-fashion': {
    id: 'amazon-fashion',
    name: 'Amazon Fashion',
    hosts: ['amazon.in'],
    sourceAliases: ['amazonin', 'amazon', 'amazonfashion', 'amazonindia'],
    searchUrl: (query) => `https://www.amazon.in/s?k=${q(query)}&i=apparel`,
  },
  flipkart: {
    id: 'flipkart',
    name: 'Flipkart',
    hosts: ['flipkart.com'],
    sourceAliases: ['flipkart', 'flipkartcom'],
    searchUrl: (query) => `https://www.flipkart.com/search?q=${q(query)}`,
  },
  'tata-cliq': {
    id: 'tata-cliq',
    name: 'Tata CLiQ',
    hosts: ['tatacliq.com', 'luxury.tatacliq.com'],
    sourceAliases: ['tatacliq', 'tatacliqfashion', 'tatacliqluxury', 'tatacliqcom'],
    searchUrl: (query) => `https://www.tatacliq.com/search/?searchCategory=all&text=${q(query)}`,
  },
  'nykaa-fashion': {
    id: 'nykaa-fashion',
    name: 'Nykaa Fashion',
    hosts: ['nykaafashion.com'],
    sourceAliases: ['nykaafashion', 'nykaafashioncom'],
    searchUrl: (query) => `https://www.nykaafashion.com/catalogsearch/result/?q=${q(query)}`,
  },
}

export const PLATFORM_LIST = PLATFORM_IDS.map((id) => PLATFORMS[id])

function normalise(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '')
}

export function platformFromSource(source: string | undefined): PlatformId | null {
  if (!source) return null
  const key = normalise(source)
  return PLATFORM_LIST.find((p) => p.sourceAliases.includes(key))?.id ?? null
}

export function platformFromUrl(url: string | undefined): PlatformId | null {
  if (!url) return null
  try {
    const host = new URL(url).hostname.replace(/^www\./, '')
    return PLATFORM_LIST.find((p) => p.hosts.some((h) => host === h || host.endsWith(`.${h}`)))?.id ?? null
  } catch {
    return null
  }
}

export function isPlatformId(value: string): value is PlatformId {
  return (PLATFORM_IDS as readonly string[]).includes(value)
}
