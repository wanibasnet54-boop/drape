'use client'

import Image from 'next/image'
import { ListingCard } from './listing-card'
import { PlatformSearches } from './platform-searches'
import type { MatchResponse } from '@/lib/catalog/types'
import { PLATFORM_IDS } from '@/lib/shopping/platforms'

export function SampleShowcase({ sample }: { sample: MatchResponse }) {
  const { analysis, shopping } = sample
  const live = shopping.status === 'live' && shopping.listings.length > 0
  const top = shopping.listings.slice(0, 3)

  return (
    <section aria-labelledby="showcase-title" className="border-y border-border/60 bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-10 md:py-28 lg:flex-row lg:gap-16">
        <div className="flex flex-col gap-8 lg:w-2/5">
          <div className="flex flex-col gap-4">
            <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Example</p>
            <h2 id="showcase-title" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
              One street-style save, <span className="italic">decoded.</span>
            </h2>
          </div>

          <figure className="flex flex-col gap-5">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-t-full border border-silver p-2 lg:mx-0">
              <div className="relative h-full w-full overflow-hidden rounded-t-full">
                <Image
                  src="/images/inspiration-sample.png"
                  alt="Sample inspiration: a woman in a blush tiered organza midi dress walking down a Jaipur lane"
                  fill
                  sizes="(min-width: 1024px) 20rem, 80vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="text-sm text-muted-foreground">Sample inspiration image</figcaption>
          </figure>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 text-sm">
            <div className="flex flex-col gap-1">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Silhouette</dt>
              <dd>{analysis.silhouette}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Fabric</dt>
              <dd>{analysis.fabric}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Style</dt>
              <dd>{analysis.style}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Pattern</dt>
              <dd>{analysis.pattern}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Occasion</dt>
              <dd>{analysis.occasions.join(', ')}</dd>
            </div>
            <div className="flex flex-col gap-2">
              <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">Palette</dt>
              <dd className="flex items-center gap-1.5">
                {analysis.palette.map((swatch) => (
                  <span
                    key={swatch.name}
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
        </div>

        <div className="flex flex-col gap-8 lg:w-3/5 lg:pt-28">
          <p className="max-w-md leading-relaxed text-muted-foreground">
            Upload a photo and Drapé reads its outfit type, silhouette, fabric, pattern, colour and occasion, then searches
            Indian shopping platforms for it. This example uses a hand-written analysis of the image.
          </p>
          {live ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
              {top.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <p className="self-start rounded-full border border-silver px-3 py-1 text-xs tracking-wide text-muted-foreground">
                Live listings unavailable
              </p>
              <PlatformSearches query={shopping.query} platformIds={[...PLATFORM_IDS]} />
            </div>
          )}
          <a
            href="#discover"
            className="self-start text-sm tracking-wide underline decoration-silver underline-offset-8 hover:decoration-foreground"
          >
            {live ? `See all ${shopping.listings.length} live listings` : 'Filter by platform in Discover'}
          </a>
        </div>
      </div>
    </section>
  )
}
