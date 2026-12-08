import type { Listing } from '@/lib/catalog/types'
import type { PlatformId } from '@/lib/shopping/platforms'

export type BudgetKey = 'all' | 'under-2000' | '2000-4000' | '4000-8000' | '8000-plus'
export type SortKey = 'relevance' | 'price-asc' | 'price-desc'

export const BUDGETS: { value: BudgetKey; label: string; min: number; max: number }[] = [
  { value: 'all', label: 'Any budget', min: 0, max: Infinity },
  { value: 'under-2000', label: 'Under ₹2,000', min: 0, max: 1999 },
  { value: '2000-4000', label: '₹2,000 – ₹4,000', min: 2000, max: 4000 },
  { value: '4000-8000', label: '₹4,000 – ₹8,000', min: 4001, max: 8000 },
  { value: '8000-plus', label: '₹8,000+', min: 8001, max: Infinity },
]

export const SORTS: { value: SortKey; label: string }[] = [
  { value: 'relevance', label: 'Most relevant' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export interface Filters {
  /** Empty means every platform. */
  platforms: PlatformId[]
  budget: BudgetKey
  category: string
  color: string
  occasion: string
  sort: SortKey
}

export const ALL = 'all'

export const DEFAULT_FILTERS: Filters = {
  platforms: [],
  budget: 'all',
  category: ALL,
  color: ALL,
  occasion: ALL,
  sort: 'relevance',
}

export function hasActiveFilters(filters: Filters) {
  return (
    filters.platforms.length > 0 ||
    filters.budget !== 'all' ||
    filters.category !== ALL ||
    filters.color !== ALL ||
    filters.occasion !== ALL
  )
}

export function queryRefinements(filters: Filters) {
  return {
    category: filters.category === ALL ? null : filters.category,
    color: filters.color === ALL ? null : filters.color,
    occasion: filters.occasion === ALL ? null : filters.occasion,
  }
}

export function includesPlatform(filters: Filters, id: PlatformId) {
  return filters.platforms.length === 0 || filters.platforms.includes(id)
}

/** Platform and budget filter real listings; listings without a reported price are excluded once a budget is set. */
export function applyListingFilters(listings: Listing[], filters: Filters): Listing[] {
  const budget = BUDGETS.find((b) => b.value === filters.budget) ?? BUDGETS[0]

  const filtered = listings.filter((listing) => {
    if (!includesPlatform(filters, listing.platformId)) return false
    if (filters.budget !== 'all') {
      if (listing.priceInr === null) return false
      if (listing.priceInr < budget.min || listing.priceInr > budget.max) return false
    }
    return true
  })

  if (filters.sort === 'relevance') return filtered
  const direction = filters.sort === 'price-asc' ? 1 : -1
  return [...filtered].sort((a, b) => {
    if (a.priceInr === null) return 1
    if (b.priceInr === null) return -1
    return (a.priceInr - b.priceInr) * direction
  })
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatInr(value: number) {
  return inr.format(value)
}
