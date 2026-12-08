import 'server-only'
import type { Listing, ShoppingResults } from '@/lib/catalog/types'
import { platformFromSource, platformFromUrl } from './platforms'

const ENDPOINT = 'https://serpapi.com/search.json'
export const MAX_QUERY_LENGTH = 120

interface SerpShoppingResult {
  position?: number
  title?: string
  product_id?: string
  link?: string
  product_link?: string
  source?: string
  price?: string
  extracted_price?: number
  thumbnail?: string
  serpapi_thumbnail?: string
}

function toListing(item: SerpShoppingResult, index: number): Listing | null {
  if (!item.title) return null
  const platformId = platformFromSource(item.source) ?? platformFromUrl(item.link)
  if (!platformId) return null

  const directUrl = platformFromUrl(item.link) === platformId ? item.link : undefined
  const url = directUrl ?? item.product_link
  if (!url) return null

  const price = typeof item.extracted_price === 'number' && item.extracted_price > 0 ? item.extracted_price : null

  return {
    id: `${platformId}:${item.product_id ?? item.position ?? index}`,
    title: item.title,
    image: item.thumbnail ?? item.serpapi_thumbnail ?? null,
    platformId,
    priceInr: price,
    priceText: item.price ?? null,
    url,
    urlKind: directUrl ? 'product' : 'offer',
  }
}

/**
 * Searches Google Shopping (India) through SerpApi and keeps only offers sold on
 * the supported platforms. Without SERPAPI_API_KEY it reports `not-configured`
 * instead of returning anything, so the UI never shows invented listings.
 */
export async function searchListings(rawQuery: string): Promise<ShoppingResults> {
  const query = rawQuery.trim().slice(0, MAX_QUERY_LENGTH)
  const apiKey = process.env.SERPAPI_API_KEY
  if (!query || !apiKey) return { status: 'not-configured', query, listings: [] }

  const params = new URLSearchParams({
    engine: 'google_shopping',
    q: query,
    gl: 'in',
    hl: 'en',
    google_domain: 'google.co.in',
    location: 'India',
    api_key: apiKey,
  })

  try {
    const res = await fetch(`${ENDPOINT}?${params}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(15_000),
    })
    if (!res.ok) throw new Error(`Shopping search responded ${res.status}`)
    const data = (await res.json()) as { shopping_results?: SerpShoppingResult[]; error?: string }
    if (data.error) throw new Error(data.error)

    const seen = new Set<string>()
    const listings = (data.shopping_results ?? [])
      .map(toListing)
      .filter((listing): listing is Listing => {
        if (!listing || seen.has(listing.id)) return false
        seen.add(listing.id)
        return true
      })

    return { status: 'live', query, listings }
  } catch (error) {
    console.error('[drape] live shopping search failed', error)
    return { status: 'error', query, listings: [] }
  }
}
