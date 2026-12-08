'use client'

import { useMemo, useState } from 'react'
import useSWR from 'swr'
import { Info, Loader2 } from 'lucide-react'
import { AnalysisPanel } from './analysis-panel'
import { FiltersBar } from './filters-bar'
import { ListingCard } from './listing-card'
import { PlatformSearches } from './platform-searches'
import type { MatchResponse, ShoppingResults } from '@/lib/catalog/types'
import { DEFAULT_FILTERS, applyListingFilters, includesPlatform, queryRefinements, type Filters } from '@/lib/filters'
import { PLATFORM_IDS, type PlatformId } from '@/lib/shopping/platforms'
import { buildSearchQuery } from '@/lib/shopping/query'

interface DiscoverSectionProps {
  response: MatchResponse
  source: 'sample' | 'upload'
  previewUrl: string | null
  onSaveLook?: () => void
  lookSaved?: boolean
}

async function fetchShopping(url: string): Promise<ShoppingResults> {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Search failed')
  return res.json()
}

export function DiscoverSection({ response, source, previewUrl, onSaveLook, lookSaved }: DiscoverSectionProps) {
  const { analysis } = response
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)

  const query = useMemo(() => buildSearchQuery(analysis, queryRefinements(filters)), [analysis, filters])
  const refined = query !== response.shopping.query
  const searchable = response.shopping.status !== 'not-configured'

  const { data, isLoading, error } = useSWR(
    refined && searchable ? `/api/search?q=${encodeURIComponent(query)}` : null,
    fetchShopping,
    { keepPreviousData: true, revalidateOnFocus: false },
  )

  const shopping: ShoppingResults = refined
    ? (data ?? { status: searchable ? (error ? 'error' : 'live') : 'not-configured', query, listings: [] })
    : response.shopping
  const live = shopping.status === 'live'

  const visible = useMemo(() => applyListingFilters(shopping.listings, filters), [shopping.listings, filters])
  const platformCounts = useMemo(() => {
    if (!live) return null
    const counts: Partial<Record<PlatformId, number>> = {}
    for (const l of shopping.listings) counts[l.platformId] = (counts[l.platformId] ?? 0) + 1
    return counts
  }, [live, shopping.listings])

  const selectedPlatforms = PLATFORM_IDS.filter((id) => includesPlatform(filters, id))
  const thumb = source === 'upload' && previewUrl ? previewUrl : '/images/inspiration-sample.png'

  return (
    <section id="discover" aria-labelledby="discover-title" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full border border-silver p-1">
              {/* eslint-disable-next-line @next/next/no-img-element -- may be a local blob preview */}
              <img src={thumb} alt="" className="h-full w-full rounded-t-full object-cover" />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
                {source === 'upload' ? 'Matched to your upload' : 'Matched to the sample look'}
              </p>
              <h2 id="discover-title" className="font-serif text-4xl leading-tight md:text-5xl">
                Discover
              </h2>
            </div>
          </div>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {live ? `${visible.length} live ${visible.length === 1 ? 'listing' : 'listings'}` : 'Live listings unavailable'}
          </p>
        </div>

        <AnalysisPanel
          analysis={analysis}
          query={query}
          status={shopping.status}
          onSave={onSaveLook}
          saved={lookSaved}
        />

        <FiltersBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters({ ...DEFAULT_FILTERS, sort: filters.sort })}
          platformCounts={platformCounts}
          priceFiltersEnabled={live}
        />

        {!live && (
          <div className="flex items-start gap-3 rounded-lg border border-silver/70 bg-blush/40 px-4 py-3 text-sm leading-relaxed">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>
              <strong className="font-medium">Live listings unavailable.</strong>{' '}
              {shopping.status === 'error'
                ? 'The product search service didn’t respond, so no listings are shown. '
                : 'Drapé isn’t connected to a product search service yet, so we don’t show product names, images or prices. '}
              Each link below opens a real search on that platform for the look{' '}
              {analysis.source === 'vision' ? 'we read from your photo' : 'in this example'}.
            </p>
          </div>
        )}

        {live && (
          <div className="relative flex flex-col gap-10">
            {isLoading && (
              <p className="flex items-center gap-2 text-sm text-muted-foreground" role="status">
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Searching for {query}…
              </p>
            )}
            {visible.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
                {visible.map((listing, i) => (
                  <div
                    key={listing.id}
                    className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700"
                    style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                  >
                    <ListingCard listing={listing} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-silver py-16 text-center">
                <p className="font-serif text-2xl">No live listings for these filters</p>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {filters.budget !== 'all'
                    ? 'Listings without a reported price are hidden while a budget is set. Try a wider budget, or search the platforms directly below.'
                    : 'None of the selected platforms returned this look. Try another platform, or search them directly below.'}
                </p>
                <button
                  type="button"
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="rounded-full border border-foreground px-6 py-2.5 text-sm hover:bg-foreground hover:text-background"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <h3 className="font-serif text-2xl md:text-3xl">{live ? 'Search each platform' : 'Shop this look on'}</h3>
            <p className="text-sm text-muted-foreground">
              Opens the platform’s own search results. Prices and availability are shown there.
            </p>
          </div>
          {selectedPlatforms.length > 0 && <PlatformSearches query={query} platformIds={selectedPlatforms} />}
        </div>
      </div>
    </section>
  )
}
