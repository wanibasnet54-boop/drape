'use client'

import { ArrowUpRight, Heart, ImageOff } from 'lucide-react'
import { useFavorites } from './favorites-provider'
import type { Listing } from '@/lib/catalog/types'
import { formatInr } from '@/lib/filters'
import { PLATFORMS } from '@/lib/shopping/platforms'
import { cn } from '@/lib/utils'

export function ListingCard({ listing }: { listing: Listing }) {
  const { isSaved, toggle } = useFavorites()
  const saved = isSaved(listing.id)
  const platform = PLATFORMS[listing.platformId]

  return (
    <article className="group flex flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-lg bg-muted">
        {listing.image ? (
          // eslint-disable-next-line @next/next/no-img-element -- remote thumbnails come from arbitrary shopping CDNs
          <img
            src={listing.image}
            alt={listing.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageOff className="size-6" aria-hidden="true" />
            <span className="text-xs">No image provided</span>
          </div>
        )}
        <button
          type="button"
          onClick={() => toggle(listing)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${listing.title} from saved` : `Save ${listing.title}`}
          className={cn(
            'absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full border border-silver backdrop-blur transition-all hover:scale-110',
            saved ? 'bg-blush' : 'bg-background/90',
          )}
        >
          <Heart className={cn('size-4 transition-all', saved && 'fill-foreground')} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col gap-1.5 px-1">
        <p className="text-xs tracking-[0.15em] text-muted-foreground uppercase">{platform.name}</p>
        <h3 className="line-clamp-2 font-serif text-lg leading-snug text-pretty">{listing.title}</h3>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-base">
            {listing.priceInr !== null ? (
              formatInr(listing.priceInr)
            ) : (
              <span className="text-sm text-muted-foreground">Price not listed</span>
            )}
          </p>
          <a
            href={listing.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="flex shrink-0 items-center gap-1 text-sm underline decoration-silver underline-offset-4 hover:decoration-foreground"
          >
            {listing.urlKind === 'product' ? 'Shop Now' : 'View offer'}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">on {platform.name} (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  )
}
