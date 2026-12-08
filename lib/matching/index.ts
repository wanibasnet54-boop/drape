import { demoMatchProvider } from './demo-provider'
import type { MatchProvider } from './provider'

export const SAMPLE_SEED = 'drape-sample-inspiration'

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024

export const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
] as const

export function getMatchProvider(): MatchProvider {
  return demoMatchProvider
}

export type { MatchInput, MatchProvider } from './provider'
