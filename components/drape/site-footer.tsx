export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-10">
        <div className="flex flex-col gap-3">
          <p className="font-serif text-5xl italic">Drapé</p>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Love the look. Find the outfit. Made for the way India dresses.
          </p>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
          Drapé never invents listings. Product names, images and prices appear only from live search results, and
          prices and availability are confirmed on each platform. Drapé is not affiliated with Myntra, AJIO, Amazon,
          Flipkart, Tata CLiQ or Nykaa Fashion.
        </p>
      </div>
    </footer>
  )
}
