'use client'

import { ChevronDown } from 'lucide-react'
import { ALL, BUDGETS, SORTS, type Filters, hasActiveFilters } from '@/lib/filters'
import { cn } from '@/lib/utils'

interface FilterOptions {
  categories: string[]
  colors: string[]
  occasions: string[]
  brands: string[]
}

interface FiltersBarProps {
  filters: Filters
  options: FilterOptions
  onChange: (next: Filters) => void
  onReset: () => void
}

function FilterSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  children: React.ReactNode
}) {
  return (
    <label className="relative flex shrink-0 flex-col">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 cursor-pointer appearance-none rounded-full border border-silver bg-card py-0 pr-10 pl-5 text-sm transition-colors hover:border-foreground focus-visible:border-foreground focus-visible:outline-none"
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

export function FiltersBar({ filters, options, onChange, onReset }: FiltersBarProps) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) => onChange({ ...filters, [key]: value })

  return (
    <div className="flex flex-col gap-5">
      <div role="group" aria-label="Category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {[ALL, ...options.categories].map((category) => {
          const active = filters.category === category
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => set('category', category)}
              className={cn(
                'h-10 shrink-0 rounded-full px-5 text-sm transition-colors',
                active ? 'bg-primary text-primary-foreground' : 'bg-blush/50 hover:bg-blush',
              )}
            >
              {category === ALL ? 'All categories' : category}
            </button>
          )
        })}
      </div>

      <div className="-mx-5 flex items-center gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        <FilterSelect label="Budget" value={filters.budget} onChange={(v) => set('budget', v as Filters['budget'])}>
          {BUDGETS.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect label="Colour" value={filters.color} onChange={(v) => set('color', v)}>
          <option value={ALL}>Any colour</option>
          {options.colors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect label="Occasion" value={filters.occasion} onChange={(v) => set('occasion', v)}>
          <option value={ALL}>Any occasion</option>
          {options.occasions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect label="Brand" value={filters.brand} onChange={(v) => set('brand', v)}>
          <option value={ALL}>All brands</option>
          {options.brands.map((b) => (
            <option key={b} value={b}>
              {b}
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
          <FilterSelect label="Sort by" value={filters.sort} onChange={(v) => set('sort', v as Filters['sort'])}>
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
