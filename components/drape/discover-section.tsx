'use client'

import { useMemo, useState } from 'react'
import { Info } from 'lucide-react'
import { AnalysisPanel } from './analysis-panel'
import { FiltersBar } from './filters-bar'
import { ProductCard } from './product-card'
import type { MatchResponse } from '@/lib/catalog/types'
import { DEFAULT_FILTERS, applyFilters, getFilterOptions, type Filters } from '@/lib/filters'

interface DiscoverSectionProps {
  response: MatchResponse
  source: 'sample' | 'upload'
  previewUrl: string | null
}

export function DiscoverSection({ response, source, previewUrl }: DiscoverSectionProps) {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const options = useMemo(() => getFilterOptions(response.results), [response.results])
  const visible = useMemo(() => applyFilters(response.results, filters), [response.results, filters])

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
            {visible.length} of {response.results.length} {response.mode === 'demo' ? 'sample looks' : 'looks'}
          </p>
        </div>

        <AnalysisPanel analysis={response.analysis} storeSearches={response.storeSearches} />

        {response.mode === 'demo' && (
          <div className="flex items-start gap-3 rounded-lg border border-silver/70 bg-blush/40 px-4 py-3 text-sm leading-relaxed">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>
              <strong className="font-medium">Demonstration catalogue.</strong>{' '}
              {response.analysis.source === 'vision'
                ? 'The style analysis above is real, read from your photo. '
                : 'The analysis above is a hand-written example. '}
              The products below are sample listings with illustrative prices. They are ranked by the traits they share with the look, and none can be bought yet. For real listings, use the store searches above.
            </p>
          </div>
        )}

        <FiltersBar
          filters={filters}
          options={options}
          onChange={setFilters}
          onReset={() => setFilters({ ...DEFAULT_FILTERS, sort: filters.sort })}
        />

        {visible.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
            {visible.map((result, i) => (
              <div
                key={result.product.id}
                className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700"
                style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
              >
                <ProductCard result={result} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-silver py-20 text-center">
            <p className="font-serif text-2xl">
              {response.results.length === 0 ? 'Nothing similar in our sample catalogue' : 'No looks match those filters'}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {response.results.length === 0
                ? 'This look doesn’t share enough traits with our demo pieces. Try the store searches above for real listings.'
                : 'Try widening your budget or choosing a different occasion.'}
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
    </section>
  )
}
