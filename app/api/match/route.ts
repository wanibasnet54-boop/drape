import { createHash } from 'node:crypto'
import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES, getMatchProvider } from '@/lib/matching'

export const runtime = 'nodejs'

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
    return errorResponse('Use a JPG, PNG, WebP, AVIF or GIF image.', 415)
  }
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    return errorResponse('Images must be under 10 MB.', 413)
  }

  const image = new Uint8Array(await file.arrayBuffer())
  const seed = createHash('sha256').update(image).digest('hex')

  const response = await getMatchProvider().match({
    seed,
    source: 'upload',
    image,
    mimeType: file.type,
  })

  return Response.json(response)
}
