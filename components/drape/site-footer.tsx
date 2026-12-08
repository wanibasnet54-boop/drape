import Link from 'next/link'
import { SITE } from '@/lib/site'

const FOOTER_LINKS = [
  { href: '/#discover', label: 'Discover' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/#saved', label: 'Saved' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="font-serif text-5xl italic">Drapé</p>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Love the look. Find the outfit. Made for the way India dresses.
            </p>
            <span className="w-fit rounded-full border border-silver px-3 py-1 text-xs tracking-wide text-muted-foreground">
              Public beta
            </span>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
            <nav aria-label="Footer" className="flex flex-col gap-3">
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Explore</p>
              <ul className="flex flex-col gap-2 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-muted-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex flex-col gap-3">
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Contact</p>
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="text-sm underline-offset-4 transition-colors hover:underline"
              >
                {SITE.contactEmail}
              </a>
              <p className="max-w-56 text-sm leading-relaxed text-muted-foreground">
                Feedback on the beta is very welcome.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border/60 pt-8 md:flex-row md:items-start md:justify-between md:gap-12">
          <p className="text-xs text-muted-foreground">
            {'© '}
            {year} Drapé. All rights reserved.
          </p>
          <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground md:text-right">
            Live product listings aren’t integrated yet: retailer links open an external search on that retailer’s own
            site, where prices and availability are confirmed. Saved looks are stored only on your device. Drapé is not
            affiliated with Myntra, AJIO, Amazon, Flipkart, Tata CLiQ or Nykaa Fashion.
          </p>
        </div>
      </div>
    </footer>
  )
}
