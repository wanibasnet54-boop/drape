import type { MatchResponse } from '@/lib/catalog/types'

export interface MatchInput {
  /** Stable fingerprint of the inspiration image (e.g. a SHA-256 digest). */
  seed: string
  source: 'sample' | 'upload'
  /** Raw image bytes, available to providers that perform real visual matching. */
  image?: Uint8Array
  mimeType?: string
}

/**
 * Contract for anything that turns an inspiration image into ranked products.
 * Swap the demo implementation for a vision-embedding provider and
 * retailer catalogue adapters (Myntra, Ajio, Nykaa Fashion, Tata CLiQ…)
 * without touching the UI.
 */
export interface MatchProvider {
  id: string
  match(input: MatchInput): Promise<MatchResponse>
}
