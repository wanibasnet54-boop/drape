'use client'

import { Heart, Loader2 } from 'lucide-react'
import { useFavorites } from './favorites-provider'
import { ListingCard } from './listing-card'
import { SavedLookCard } from './saved-look-card'
import type { SavedLook } from '@/lib/saved-store'

export function SavedSection({ onOpenLook }: { onOpenLook: (look: SavedLook) => void }) {
  const { ready, storageError, saved, savedCount, looks, removeLook } = useFavorites()
  const empty = looks.length === 0 && saved.length === 0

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
          <p className="text-sm text-muted-foreground" role={storageError ? 'alert' : undefined}>
            {storageError ?? (
              <>
                {ready && savedCount > 0 && (
                  <span className="tabular-nums" data-testid="section-saved-count">
                    {savedCount} saved ·{' '}
                  </span>
                )}
                Stored only in this browser on this device.
              </>
            )}
          </p>
        </div>

        {!ready ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground" role="status">
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Loading your saved looks…
          </p>
        ) : empty ? (
          <div className="flex flex-col items-center gap-4 rounded-t-[12rem] rounded-b-lg border border-silver bg-card px-6 py-20 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-blush">
              <Heart className="size-5" aria-hidden="true" />
            </div>
            <p className="font-serif text-2xl">Nothing saved yet</p>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Analyse an inspiration photo and tap “Save look” to keep it, along with what we read from it.
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              Saved looks stay in this browser on this device. They aren’t uploaded, so clearing site data removes them.
            </p>
            <a
              href="#home"
              className="mt-2 rounded-full bg-primary px-6 py-2.5 text-sm text-primary-foreground transition-shadow hover:shadow-lg"
            >
              Upload a photo
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-16">
            {looks.length > 0 && (
              <div className="flex flex-col gap-6">
                <h3 className="font-serif text-2xl">Inspiration</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
                  {looks.map((look) => (
                    <SavedLookCard key={look.id} look={look} onOpen={onOpenLook} onRemove={removeLook} />
                  ))}
                </div>
              </div>
            )}
            {saved.length > 0 && (
              <div className="flex flex-col gap-6">
                <h3 className="font-serif text-2xl">Listings</h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
                  {saved.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
