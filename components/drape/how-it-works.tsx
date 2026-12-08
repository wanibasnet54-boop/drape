import { ImageUp, ScanSearch, ShoppingBag, Sparkles } from 'lucide-react'
import { STORE_LIST } from '@/lib/catalog/stores'

const STEPS = [
  {
    icon: ImageUp,
    title: 'Upload a photo',
    body: 'Any outfit that caught your eye — from Pinterest, Instagram or your own camera roll.',
  },
  {
    icon: ScanSearch,
    title: 'Analyze the style',
    body: 'We read silhouette, colour, fabric and detailing to understand what makes the look.',
  },
  {
    icon: Sparkles,
    title: 'Discover similar Indian fashion',
    body: 'Close matches surface across Indian retailers, ranked by how alike they truly are.',
  },
  {
    icon: ShoppingBag,
    title: 'Shop the look',
    body: 'Filter by budget and occasion, save favourites, and head straight to the store.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-blush/45">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 py-20 md:px-10 md:py-28">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">How it works</p>
          <h2 id="how-title" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
            From a saved pin to your wardrobe, <span className="italic">in four quiet steps.</span>
          </h2>
        </div>

        <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-5 border-t border-foreground/25 pt-6">
              <div className="flex items-center justify-between">
                <step.icon className="size-6" aria-hidden="true" />
                <span className="font-serif text-sm italic text-muted-foreground">Step {i + 1}</span>
              </div>
              <h3 className="font-serif text-2xl leading-snug">{step.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-4 border-t border-foreground/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground">Store integrations in development</p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {STORE_LIST.map((store) => (
              <li key={store.id} className="font-serif text-xl">
                {store.name}
              </li>
            ))}
            <li className="text-sm text-muted-foreground">& more</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
