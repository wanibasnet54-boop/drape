import { ArrowUpRight } from 'lucide-react'
import { PLATFORMS, type PlatformId } from '@/lib/shopping/platforms'

interface PlatformSearchesProps {
  query: string
  platformIds: PlatformId[]
}

export function PlatformSearches({ query, platformIds }: PlatformSearchesProps) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {platformIds.map((id) => {
        const platform = PLATFORMS[id]
        return (
          <li key={id}>
            <a
              href={platform.searchUrl(query)}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group flex h-full items-center justify-between gap-4 rounded-t-[3rem] rounded-b-lg border border-silver bg-card px-6 pt-6 pb-5 transition-colors hover:border-foreground"
            >
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="font-serif text-2xl leading-tight">{platform.name}</span>
                <span className="truncate text-sm text-muted-foreground">
                  {'Search “'}
                  {query}
                  {'”'}
                </span>
              </span>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush transition-transform group-hover:scale-110">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
              <span className="sr-only">(opens {platform.name} search in a new tab)</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
