'use client'

import { useEffect, useState } from 'react'

const STAGES = [
  'Reading the silhouette',
  'Mapping the palette',
  'Sensing fabric & drape',
  'Searching Indian stores',
]

export function AnalyzingOverlay() {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setStage((s) => Math.min(s + 1, STAGES.length - 1))
    }, 600)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="absolute inset-0 flex items-end justify-center bg-foreground/25">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 h-px animate-drape-scan bg-ivory shadow-[0_0_24px_6px_rgba(248,245,240,0.7)]"
      />
      <div
        role="status"
        aria-live="polite"
        className="mb-6 rounded-full bg-background/95 px-5 py-2.5 text-sm tracking-wide shadow-sm"
      >
        {STAGES[stage]}…
      </div>
    </div>
  )
}
