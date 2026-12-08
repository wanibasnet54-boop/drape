'use client'

import { useEffect, useMemo } from 'react'
import { ArrowRight, Trash2 } from 'lucide-react'
import type { SavedLook } from '@/lib/saved-store'

interface SavedLookCardProps {
  look: SavedLook
  onOpen: (look: SavedLook) => void
  onRemove: (id: string) => void
}

const dateFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' })

export function SavedLookCard({ look, onOpen, onRemove }: SavedLookCardProps) {
  const imageUrl = useMemo(() => URL.createObjectURL(look.image), [look.image])
  useEffect(() => () => URL.revokeObjectURL(imageUrl), [imageUrl])

  const { analysis } = look.response

  return (
    <article className="group flex flex-col gap-4">
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-silver bg-card p-1.5">
        {/* eslint-disable-next-line @next/next/no-img-element -- local blob from this device */}
        <img
          src={imageUrl}
          alt={`Saved inspiration: ${analysis.garment}`}
          className="h-full w-full rounded-t-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <button
          type="button"
          onClick={() => onRemove(look.id)}
          className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          aria-label={`Remove ${analysis.garment} from saved`}
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
          {analysis.category ?? 'Look'} · {dateFormat.format(look.savedAt)}
        </p>
        <h3 className="font-serif text-lg leading-snug text-pretty">{analysis.garment}</h3>
        <div className="flex items-center gap-1" aria-label="Detected colours">
          {analysis.palette.map((swatch) => (
            <span
              key={`${swatch.name}-${swatch.hex}`}
              title={swatch.name}
              className="size-4 rounded-full border border-silver"
              style={{ backgroundColor: swatch.hex }}
            >
              <span className="sr-only">{swatch.name}</span>
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onOpen(look)}
          className="mt-1 flex items-center gap-1.5 self-start border-b border-foreground pb-0.5 text-sm transition-colors hover:text-muted-foreground"
        >
          Shop this look
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
