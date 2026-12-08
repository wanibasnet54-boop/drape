'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Heart } from 'lucide-react'
import { useFavorites } from './favorites-provider'
import { STORES } from '@/lib/catalog/stores'
import type { MatchResult } from '@/lib/catalog/types'
import { formatInr } from '@/lib/filters'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  result: MatchResult
  priority?: boolean
}

export function ProductCard({ result, priority }: ProductCardProps) {
  const { product, sharedTraits } = result
  const { isSaved, toggle } = useFavorites()
  const [showNote, setShowNote] = useState(false)
  const noteId = useId()
  const saved = isSaved(product.id)
  const store = STORES[product.storeId]

  return (
    <article className="group flex flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-lg bg-muted">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={`${product.name} by ${product.brand}`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.isSample && (
          <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs tracking-wide backdrop-blur">
            Demo listing
          </span>
        )}
        <button
          type="button"
          onClick={() => toggle(result)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className={cn(
            'absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full border border-silver backdrop-blur transition-all hover:scale-110',
            saved ? 'bg-blush' : 'bg-background/90',
          )}
        >
          <Heart className={cn('size-4 transition-all', saved && 'fill-foreground')} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-1.5 px-1">
        <div className="flex items-center justify-between gap-2 text-xs tracking-[0.15em] text-muted-foreground uppercase">
          <span>{store.name}</span>
          {product.isSample && (
            <span className="rounded-full border border-silver px-2 py-0.5 text-[10px] tracking-widest">Sample</span>
          )}
        </div>
        <h3 className="font-serif text-lg leading-snug text-pretty">{product.name}</h3>
        <p className="text-sm text-muted-foreground">
          {product.brand}
          {product.isSample && <span className="sr-only"> (fictional brand)</span>}
        </p>
        {sharedTraits.length > 0 && (
          <p className="text-xs leading-relaxed text-muted-foreground">
            <span className="text-foreground">Shares:</span> {sharedTraits.slice(0, 4).join(' · ')}
          </p>
        )}
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-base">
            {formatInr(product.priceInr)}
            {product.isSample && <span className="ml-1 text-xs text-muted-foreground">sample price</span>}
          </p>
          {product.productUrl ? (
            <a
              href={product.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm underline decoration-silver underline-offset-4 hover:decoration-foreground"
            >
              Shop Now
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setShowNote((v) => !v)}
              aria-expanded={showNote}
              aria-controls={noteId}
              className="flex items-center gap-1 text-sm underline decoration-silver underline-offset-4 hover:decoration-foreground"
            >
              Shop Now
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        {showNote && (
          <p id={noteId} className="rounded-md bg-blush/60 px-3 py-2 text-xs leading-relaxed">
            This is a demo listing and can’t be bought. Real {store.name} product links will appear once the store integration is live.
          </p>
        )}
      </div>
    </article>
  )
}
