import { createHash } from 'node:crypto'
import { NotAnOutfitError, analyzeOutfit, isGatewayBillingError } from '@/lib/analysis/analyze-outfit'
import { recommend } from '@/lib/matching'
import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES } from '@/lib/matching/limits'

export const runtime = 'nodejs'
export const maxDuration = 60

const accepted = new Set<string>(ACCEPTED_IMAGE_TYPES)

function errorResponse(message: string, status: number) {
  return Response.json({ error: message }, { status })
}

export async function POST(request: Request) {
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
  const fingerprint = createHash('sha256').update(image).digest('hex')

  try {
    const analysis = await analyzeOutfit({ image, mimeType: file.type, fingerprint })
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
