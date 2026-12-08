import { MAX_QUERY_LENGTH, searchListings } from '@/lib/shopping/search'

export const runtime = 'nodejs'

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('q')?.trim() ?? ''
  if (!query || query.length > MAX_QUERY_LENGTH) {
    return Response.json({ error: `Search text must be 1–${MAX_QUERY_LENGTH} characters.` }, { status: 400 })
  }
  return Response.json(await searchListings(query))
}
