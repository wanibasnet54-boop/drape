'use client'

import { useState } from 'react'
import { Heart, Menu, X } from 'lucide-react'
import { useFavorites } from './favorites-provider'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '#home', label: 'Home' },
  { href: '#discover', label: 'Discover' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#saved', label: 'Saved' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { savedCount } = useFavorites()

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#home" className="font-serif text-3xl italic tracking-tight md:text-4xl" aria-label="Drapé home">
          Drapé
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-10 text-sm tracking-wide">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 text-muted-foreground transition-colors hover:text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#saved"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-full border border-silver px-4 py-2 text-sm transition-colors hover:bg-blush"
          >
            <Heart className={cn('size-4', savedCount > 0 && 'fill-foreground')} aria-hidden="true" />
            <span className="tabular-nums" data-testid="header-saved-count">
              {savedCount}
            </span>
            <span className="sr-only">{savedCount === 1 ? 'saved item' : 'saved items'}</span>
          </a>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border/60 md:hidden">
          <ul className="flex flex-col px-5 py-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-2xl"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
