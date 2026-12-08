import type { MatchResult } from '@/lib/catalog/types'

export type BudgetKey = 'all' | 'under-2000' | '2000-4000' | '4000-8000' | '8000-plus'
export type SortKey = 'match' | 'price-asc' | 'price-desc'

export const BUDGETS: { value: BudgetKey; label: string; min: number; max: number }[] = [
  { value: 'all', label: 'Any budget', min: 0, max: Infinity },
  { value: 'under-2000', label: 'Under ₹2,000', min: 0, max: 1999 },
  { value: '2000-4000', label: '₹2,000 – ₹4,000', min: 2000, max: 4000 },
  { value: '4000-8000', label: '₹4,000 – ₹8,000', min: 4001, max: 8000 },
  { value: '8000-plus', label: '₹8,000+', min: 8001, max: Infinity },
]

export const SORTS: { value: SortKey; label: string }[] = [
  { value: 'match', label: 'Most shared traits' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export interface Filters {
  budget: BudgetKey
  category: string
  color: string
  occasion: string
  brand: string
  sort: SortKey
}

export const ALL = 'all'

export const DEFAULT_FILTERS: Filters = {
  budget: 'all',
  category: ALL,
  color: ALL,
  occasion: ALL,
  brand: ALL,
  sort: 'match',
}

export function hasActiveFilters(filters: Filters) {
  return (
    filters.budget !== 'all' ||
    filters.category !== ALL ||
    filters.color !== ALL ||
    filters.occasion !== ALL ||
    filters.brand !== ALL
  )
}

export function applyFilters(results: MatchResult[], filters: Filters): MatchResult[] {
  const budget = BUDGETS.find((b) => b.value === filters.budget) ?? BUDGETS[0]

  const filtered = results.filter(({ product }) => {
    if (product.priceInr < budget.min || product.priceInr > budget.max) return false
    if (filters.category !== ALL && product.category !== filters.category) return false
    if (filters.color !== ALL && product.color !== filters.color) return false
    if (filters.occasion !== ALL && !product.occasions.includes(filters.occasion as never)) return false
    if (filters.brand !== ALL && product.brand !== filters.brand) return false
    return true
  })

  const sorted = [...filtered]
  if (filters.sort === 'price-asc') sorted.sort((a, b) => a.product.priceInr - b.product.priceInr)
  else if (filters.sort === 'price-desc') sorted.sort((a, b) => b.product.priceInr - a.product.priceInr)
  else sorted.sort((a, b) => b.relevance - a.relevance)
  return sorted
}

function unique(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b))
}

export function getFilterOptions(results: MatchResult[]) {
  const products = results.map((r) => r.product)
  return {
    categories: unique(products.map((p) => p.category)),
    colors: unique(products.map((p) => p.color)),
    occasions: unique(products.flatMap((p) => p.occasions)),
    brands: unique(products.map((p) => p.brand)),
  }
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatInr(value: number) {
  return inr.format(value)
}
