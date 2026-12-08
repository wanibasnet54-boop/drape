'use client'

import { Check, ChevronDown } from 'lucide-react'
import { CATEGORIES, COLOR_FAMILIES, OCCASIONS } from '@/lib/analysis/vocabulary'
import { ALL, BUDGETS, SORTS, type Filters, hasActiveFilters } from '@/lib/filters'
import { PLATFORM_LIST, type PlatformId } from '@/lib/shopping/platforms'
import { cn } from '@/lib/utils'

interface FiltersBarProps {
  filters: Filters
  onChange: (next: Filters) => void
  onReset: () => void
  /** Listing counts per platform when live listings exist. */
  platformCounts: Partial<Record<PlatformId, number>> | null
  /** Budget and sort need real prices, so they are disabled without live listings. */
  priceFiltersEnabled: boolean
}

function FilterSelect({
  label,
  value,
  onChange,
  disabled,
  children,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="relative flex shrink-0 flex-col">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 cursor-pointer appearance-none rounded-full border border-silver bg-card py-0 pr-10 pl-5 text-sm transition-colors hover:border-foreground focus-visible:border-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-silver"
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </label>
  )
}

const chip = 'flex h-10 shrink-0 items-center gap-1.5 rounded-full px-5 text-sm transition-colors'

export function FiltersBar({ filters, onChange, onReset, platformCounts, priceFiltersEnabled }: FiltersBarProps) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange({ ...filters, [key]: value })

  function togglePlatform(id: PlatformId) {
    const next = filters.platforms.includes(id)
      ? filters.platforms.filter((p) => p !== id)
      : [...filters.platforms, id]
    set('platforms', next.length === PLATFORM_LIST.length ? [] : next)
  }

  const allPlatforms = filters.platforms.length === 0

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <p id="platforms-label" className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Shopping platforms
        </p>
        <div
          role="group"
          aria-labelledby="platforms-label"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0"
        >
          <button
            type="button"
            aria-pressed={allPlatforms}
            onClick={() => set('platforms', [])}
            className={cn(chip, allPlatforms ? 'bg-primary text-primary-foreground' : 'border border-silver bg-card hover:border-foreground')}
          >
            All platforms
          </button>
          {PLATFORM_LIST.map((platform) => {
            const active = filters.platforms.includes(platform.id)
            const count = platformCounts?.[platform.id]
            return (
              <button
                key={platform.id}
                type="button"
                aria-pressed={active}
                onClick={() => togglePlatform(platform.id)}
                className={cn(chip, active ? 'bg-primary text-primary-foreground' : 'border border-silver bg-card hover:border-foreground')}
              >
                {active && <Check className="size-3.5" aria-hidden="true" />}
                {platform.name}
                {platformCounts && (
                  <span className={cn('text-xs', active ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
                    {count ?? 0}
                    <span className="sr-only"> listings</span>
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div role="group" aria-label="Category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {[ALL, ...CATEGORIES].map((category) => {
          const active = filters.category === category
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => set('category', category)}
              className={cn(chip, active ? 'bg-primary text-primary-foreground' : 'bg-blush/50 hover:bg-blush')}
            >
              {category === ALL ? 'All categories' : category}
            </button>
          )
        })}
      </div>

      <div className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        <FilterSelect
          label="Budget"
          value={filters.budget}
          disabled={!priceFiltersEnabled}
          onChange={(v) => set('budget', v as Filters['budget'])}
        >
          {BUDGETS.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect label="Colour" value={filters.color} onChange={(v) => set('color', v)}>
          <option value={ALL}>Any colour</option>
          {COLOR_FAMILIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect label="Occasion" value={filters.occasion} onChange={(v) => set('occasion', v)}>
          <option value={ALL}>Any occasion</option>
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </FilterSelect>

        <div className="ml-auto flex shrink-0 items-center gap-4 pl-2">
          {hasActiveFilters(filters) && (
            <button
              type="button"
              onClick={onReset}
              className="text-sm underline decoration-silver underline-offset-4 hover:decoration-foreground"
            >
              Clear filters
            </button>
          )}
          <FilterSelect
            label="Sort by"
            value={filters.sort}
            disabled={!priceFiltersEnabled}
            onChange={(v) => set('sort', v as Filters['sort'])}
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </FilterSelect>
        </div>
      </div>
    </div>
  )
}
