'use client'

import { Heart } from 'lucide-react'
import { useFavorites } from './favorites-provider'
import { ListingCard } from './listing-card'

export function SavedSection() {
  const { saved } = useFavorites()

  return (
    <section id="saved" aria-labelledby="saved-title" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Your edit</p>
            <h2 id="saved-title" className="font-serif text-4xl leading-tight md:text-5xl">
              Saved
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">Kept for this visit — accounts arrive soon.</p>
        </div>

        {saved.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
            {saved.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-t-[12rem] rounded-b-lg border border-silver bg-card px-6 py-20 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-blush">
              <Heart className="size-5" aria-hidden="true" />
            </div>
            <p className="font-serif text-2xl">Nothing saved yet</p>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Tap the heart on any live listing you love and it will wait for you here.
            </p>
            <a
              href="#discover"
              className="mt-2 rounded-full bg-primary px-6 py-2.5 text-sm text-primary-foreground transition-shadow hover:shadow-lg"
            >
              Browse matches
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
