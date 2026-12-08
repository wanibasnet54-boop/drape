import { ArrowUpRight } from 'lucide-react'
import type { StoreSearchLink, StyleAnalysis } from '@/lib/catalog/types'

interface AnalysisPanelProps {
  analysis: StyleAnalysis
  storeSearches: StoreSearchLink[]
}

export function AnalysisPanel({ analysis, storeSearches }: AnalysisPanelProps) {
  const rows = [
    { label: 'Silhouette', value: analysis.silhouette },
    { label: 'Fabric', value: analysis.fabric },
    { label: 'Pattern', value: analysis.pattern },
    { label: 'Style', value: analysis.style },
    { label: 'Occasion', value: analysis.occasions.join(', ') || 'Versatile' },
  ]

  return (
    <div className="flex flex-col gap-8 rounded-lg border border-silver/70 bg-card p-6 md:p-8 lg:flex-row lg:gap-12">
      <div className="flex flex-col gap-6 lg:w-3/5">
        <div className="flex flex-col gap-2">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
            {analysis.source === 'vision' ? 'What we saw in your photo' : 'Example analysis'}
          </p>
          <p className="font-serif text-2xl leading-snug text-pretty md:text-3xl">{analysis.garment}</p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm md:grid-cols-3">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col gap-1">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{row.label}</dt>
              <dd className="leading-relaxed">{row.value}</dd>
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Palette</dt>
            <dd className="flex flex-wrap items-center gap-1.5">
              {analysis.palette.map((swatch) => (
                <span
                  key={`${swatch.name}-${swatch.hex}`}
                  title={swatch.name}
                  className="size-6 rounded-full border border-silver"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span className="sr-only">{swatch.name}</span>
                </span>
              ))}
            </dd>
          </div>
        </dl>

        {analysis.details.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Design details">
            {analysis.details.map((detail) => (
              <li key={detail} className="rounded-full bg-blush/60 px-3 py-1 text-xs">
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>

      {storeSearches.length > 0 && (
        <div className="flex flex-col gap-4 border-t border-border pt-6 lg:w-2/5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
          <div className="flex flex-col gap-1">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Search real stores</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {'Open live results for “'}
              <span className="text-foreground">{analysis.searchQuery}</span>
              {'” on each retailer’s own site.'}
            </p>
          </div>
          <ul className="flex flex-col">
            {storeSearches.map((link) => (
              <li key={link.storeId} className="border-b border-border/70 last:border-b-0">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 py-3 text-sm hover:underline hover:underline-offset-4"
                >
                  {link.storeName}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
