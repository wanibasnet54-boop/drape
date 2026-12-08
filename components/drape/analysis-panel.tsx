import { Heart } from 'lucide-react'
import type { ShoppingStatus, StyleAnalysis } from '@/lib/catalog/types'
import { cn } from '@/lib/utils'

interface AnalysisPanelProps {
  analysis: StyleAnalysis
  query: string
  status: ShoppingStatus
  /** When provided, shows a button that saves this photo and analysis on the device. */
  onSave?: () => void
  saved?: boolean
}

function ColourSwatch({ hex }: { hex: string }) {
  return (
    <span
      aria-hidden="true"
      className="size-5 shrink-0 rounded-full border border-silver"
      style={{ backgroundColor: hex }}
    />
  )
}

export function AnalysisPanel({ analysis, query, status, onSave, saved = false }: AnalysisPanelProps) {
  const rows = [
    { label: 'Outfit type', value: analysis.category ?? 'Other' },
    { label: 'Silhouette', value: analysis.silhouette },
    { label: 'Neckline', value: analysis.neckline },
    { label: 'Sleeves', value: analysis.sleeves },
    { label: 'Fabric', value: analysis.fabric },
    { label: 'Pattern', value: analysis.pattern },
    { label: 'Style', value: analysis.style },
    { label: 'Occasion', value: analysis.occasions.join(', ') || 'Versatile' },
  ]
  const live = status === 'live'
  const [mainColour, ...secondaryColours] = analysis.palette
  const keywords = analysis.keywords ?? []

  return (
    <div className="flex flex-col gap-8 rounded-lg border border-silver/70 bg-card p-6 md:p-8 lg:flex-row lg:gap-12">
      <div className="flex flex-col gap-6 lg:w-3/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
              {analysis.source === 'vision' ? 'What we saw in your photo' : 'Example analysis'}
            </p>
            <p className="font-serif text-2xl leading-snug text-pretty md:text-3xl">{analysis.garment}</p>
          </div>
          {onSave && (
            <button
              type="button"
              onClick={onSave}
              aria-pressed={saved}
              className={cn(
                'flex shrink-0 items-center gap-2 self-start rounded-full border px-4 py-2 text-sm transition-colors',
                saved
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-foreground hover:bg-foreground hover:text-background',
              )}
            >
              <Heart className={cn('size-4', saved && 'fill-current')} aria-hidden="true" />
              {saved ? 'Saved' : 'Save look'}
            </button>
          )}
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm md:grid-cols-3">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col gap-1">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{row.label}</dt>
              <dd className="leading-relaxed">{row.value}</dd>
            </div>
          ))}
          {mainColour && (
            <div className="flex flex-col gap-2">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Main colour</dt>
              <dd className="flex items-center gap-2 leading-relaxed">
                <ColourSwatch hex={mainColour.hex} />
                {mainColour.name}
              </dd>
            </div>
          )}
          {secondaryColours.length > 0 && (
            <div className="flex flex-col gap-2">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Secondary colours</dt>
              <dd className="flex flex-col gap-1.5">
                {secondaryColours.map((swatch) => (
                  <span key={`${swatch.name}-${swatch.hex}`} className="flex items-center gap-2 leading-relaxed">
                    <ColourSwatch hex={swatch.hex} />
                    {swatch.name}
                  </span>
                ))}
              </dd>
            </div>
          )}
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

      <div className="flex flex-col gap-5 border-t border-border pt-6 lg:w-2/5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
        <div className="flex flex-col gap-2">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Searching for</p>
          <p className="font-serif text-xl leading-snug text-pretty md:text-2xl">
            {'“'}
            {query}
            {'”'}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Built from the analysis. Category, colour and occasion filters refine it.
          </p>
        </div>
        {keywords.length > 0 && (
          <div className="flex flex-col gap-2">
            <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Shopping keywords</p>
            <ul className="flex flex-wrap gap-2" aria-label="Shopping keywords">
              {keywords.map((keyword) => (
                <li key={keyword} className="rounded-full border border-silver px-3 py-1 text-xs">
                  {keyword}
                </li>
              ))}
            </ul>
          </div>
        )}
        <p
          className={cn(
            'flex items-center gap-2 self-start rounded-full px-3 py-1 text-xs tracking-wide',
            live ? 'bg-blush' : 'border border-silver text-muted-foreground',
          )}
        >
          <span className={cn('size-1.5 rounded-full', live ? 'bg-foreground' : 'bg-silver')} aria-hidden="true" />
          {live ? 'Live listings' : 'Live listings unavailable'}
        </p>
      </div>
    </div>
  )
}
