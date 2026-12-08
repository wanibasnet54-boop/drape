import { createHash } from 'node:crypto'
import { NotAnOutfitError, analyzeOutfit, isGatewayBillingError } from '@/lib/analysis/analyze-outfit'
import { recommend } from '@/lib/matching'
import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES } from '@/lib/matching/limits'

export const runtime = 'nodejs'
export const maxDuration = 60

const accepted = new Set<string>(ACCEPTED_IMAGE_TYPES)

function errorResponse(message: string, status: number, headers?: HeadersInit) {
  return Response.json({ error: message }, { status, headers })
}

function sniffImageType(bytes: Uint8Array): string | null {
  const startsWith = (sig: number[], offset = 0) => sig.every((b, i) => bytes[offset + i] === b)
  if (startsWith([0xff, 0xd8, 0xff])) return 'image/jpeg'
  if (startsWith([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'image/png'
  if (startsWith([0x47, 0x49, 0x46, 0x38])) return 'image/gif'
  if (startsWith([0x52, 0x49, 0x46, 0x46]) && startsWith([0x57, 0x45, 0x42, 0x50], 8)) return 'image/webp'
  return null
}

// Best-effort, per-instance limit so a script can't drain AI credit; serverless instances don't share it.
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 20
const recentRequests = new Map<string, number[]>()

function isRateLimited(clientKey: string) {
  const now = Date.now()
  const hits = (recentRequests.get(clientKey) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (hits.length >= RATE_MAX) {
    recentRequests.set(clientKey, hits)
    return true
  }
  hits.push(now)
  recentRequests.set(clientKey, hits)
  if (recentRequests.size > 5000) {
    for (const [key, times] of recentRequests) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) recentRequests.delete(key)
    }
  }
  return false
}

export async function POST(request: Request) {
  const clientKey = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(clientKey)) {
    return errorResponse('You’ve analysed a lot of photos in a short time. Please wait a few minutes and try again.', 429, {
      'Retry-After': '600',
    })
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return errorResponse('Expected a multipart form upload.', 400)
  }

  const file = form.get('image')
  if (!(file instanceof File)) {
    return errorResponse('Please attach an image.', 400)
  }
  if (!accepted.has(file.type)) {
    return errorResponse('Use a JPG, PNG, WebP or GIF image.', 415)
  }
  if (file.size === 0) {
    return errorResponse('That file is empty — try saving the image again.', 400)
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return errorResponse('Images must be under 10 MB.', 413)
  }

  const image = new Uint8Array(await file.arrayBuffer())
  const detectedType = sniffImageType(image)
  if (!detectedType) {
    return errorResponse('That file doesn’t look like a valid image. Use a JPG, PNG, WebP or GIF.', 415)
  }
  const fingerprint = createHash('sha256').update(image).digest('hex')

  try {
    const analysis = await analyzeOutfit({ image, mimeType: detectedType, fingerprint })
    return Response.json(await recommend(analysis))
  } catch (error) {
    if (error instanceof NotAnOutfitError) {
      return errorResponse('We couldn’t spot an outfit in that photo. Try an image where the clothing is clearly visible.', 422)
    }
    if (isGatewayBillingError(error)) {
      console.error('[drape] AI Gateway credit is not enabled for this team')
      return errorResponse(
        'Style analysis isn’t switched on yet — the site owner needs to enable AI Gateway credit in Vercel.',
        503,
      )
    }
    console.error('[drape] outfit analysis failed', error)
    return errorResponse('Style analysis is unavailable right now. Please try again in a moment.', 502)
  }
}
