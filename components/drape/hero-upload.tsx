'use client'

import { useRef, useState } from 'react'
import { ArrowRight, ImagePlus, RotateCcw } from 'lucide-react'
import { AnalyzingOverlay } from './analyzing-overlay'
import { ACCEPTED_IMAGE_TYPES } from '@/lib/matching/limits'
import { cn } from '@/lib/utils'

interface HeroUploadProps {
  previewUrl: string | null
  fileName: string | null
  isAnalyzing: boolean
  error: string | null
  onFileSelected: (file: File) => void
  onClear: () => void
  onFind: () => void
  onTrySample: () => void
}

export function HeroUpload({
  previewUrl,
  fileName,
  isAnalyzing,
  error,
  onFileSelected,
  onClear,
  onFind,
  onTrySample,
}: HeroUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  function handleFiles(files: FileList | null) {
    const file = files?.[0]
    if (file) onFileSelected(file)
  }

  return (
    <section id="home" className="mx-auto max-w-7xl px-5 pt-10 pb-20 md:px-10 md:pt-16 md:pb-28">
      <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-20">
        <div className="flex flex-1 flex-col items-center gap-7 text-center lg:items-start lg:text-left">
          <p className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both text-xs tracking-[0.3em] text-muted-foreground uppercase duration-700">
            Style discovery for India
          </p>
          <h1 className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both font-serif text-5xl leading-[1.05] text-balance delay-100 duration-700 md:text-7xl">
            Love the look. <span className="italic">Find the outfit.</span>
          </h1>
          <p className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both max-w-md text-lg leading-relaxed text-pretty text-muted-foreground delay-200 duration-700">
            Upload your inspiration. Discover similar styles from Indian fashion stores.
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both flex w-full max-w-md flex-col gap-3 delay-300 duration-700 sm:flex-row">
            <button
              type="button"
              onClick={onFind}
              disabled={!previewUrl || isAnalyzing}
              className="group flex h-14 shrink-0 items-center sm:flex-1 justify-center gap-3 rounded-full bg-primary px-8 text-base tracking-wide text-primary-foreground transition-all hover:gap-4 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isAnalyzing ? 'Finding your look…' : 'Find My Look'}
              <ArrowRight className="size-4 transition-transform" aria-hidden="true" />
            </button>
          </div>

          <p className="text-sm text-muted-foreground" aria-live="polite">
            {error ? (
              <span className="text-destructive">{error}</span>
            ) : previewUrl ? (
              <>Ready when you are.</>
            ) : (
              <>
                Add an image to begin, or{' '}
                <button
                  type="button"
                  onClick={onTrySample}
                  className="text-foreground underline decoration-silver underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  try our sample look
                </button>
                .
              </>
            )}
          </p>
        </div>

        <div className="animate-in fade-in zoom-in-95 fill-mode-both w-full max-w-sm delay-200 duration-1000 lg:max-w-md">
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setIsDragging(false)
              handleFiles(e.dataTransfer.files)
            }}
            className={cn(
              'relative aspect-[3/4] overflow-hidden rounded-t-full border border-silver bg-card p-3 transition-all duration-300',
              isDragging && 'scale-[1.02] border-foreground',
            )}
          >
            <div
              className={cn(
                'relative h-full w-full overflow-hidden rounded-t-full transition-colors',
                previewUrl ? 'bg-muted' : 'bg-blush/60',
                isDragging && 'bg-blush',
              )}
            >
              {previewUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                  <img
                    src={previewUrl}
                    alt={`Your inspiration: ${fileName ?? 'uploaded image'}`}
                    className="h-full w-full object-cover"
                  />
                  {isAnalyzing && <AnalyzingOverlay />}
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-5 px-8 text-center">
                  <div className="flex size-16 animate-drape-float items-center justify-center rounded-full border border-silver bg-background">
                    <ImagePlus className="size-6" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <p className="font-serif text-2xl">Drop your inspiration</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      A Pinterest save, an Instagram screenshot or a photo from your gallery.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="rounded-full border border-foreground bg-background px-6 py-2.5 text-sm tracking-wide transition-colors hover:bg-foreground hover:text-background"
                  >
                    Choose an image
                  </button>
                  <p className="text-xs text-muted-foreground">JPG, PNG, WebP · up to 10 MB</p>
                </div>
              )}
            </div>

            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED_IMAGE_TYPES.join(',')}
              className="sr-only"
              aria-label="Upload an inspiration image"
              onChange={(e) => {
                handleFiles(e.target.files)
                e.target.value = ''
              }}
            />
          </div>

          {previewUrl && !isAnalyzing && (
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <span className="truncate text-muted-foreground">{fileName}</span>
              <div className="flex shrink-0 items-center gap-4">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="underline decoration-silver underline-offset-4 hover:decoration-foreground"
                >
                  Replace
                </button>
                <button
                  type="button"
                  onClick={onClear}
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Clear
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
