import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SITE } from '@/lib/site'
import { SiteFooter } from './site-footer'

export function LegalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
          <Link href="/" className="font-serif text-3xl italic tracking-tight md:text-4xl" aria-label="Drapé home">
            Drapé
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-full border border-silver px-4 py-2 text-sm transition-colors hover:bg-blush"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Drapé
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-16 md:px-10 md:py-24">
        <div className="flex flex-col gap-4 border-b border-border/60 pb-10">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">{eyebrow}</p>
          <h1 className="font-serif text-5xl leading-tight text-balance md:text-6xl">{title}</h1>
          <p className="text-base leading-relaxed text-pretty text-muted-foreground">{intro}</p>
          <p className="text-sm text-muted-foreground">Last updated {SITE.policiesUpdated}</p>
        </div>
        <div className="flex flex-col gap-10 pt-10">{children}</div>
      </main>

      <SiteFooter />
    </div>
  )
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-serif text-2xl leading-snug md:text-3xl">{title}</h2>
      <div className="flex flex-col gap-3 text-base leading-relaxed text-pretty text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  )
}
