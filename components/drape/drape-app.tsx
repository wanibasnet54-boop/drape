'use client'

import { useEffect, useRef, useState } from 'react'
import useSWRMutation from 'swr/mutation'
import { DiscoverSection } from './discover-section'
import { FavoritesProvider, useFavorites } from './favorites-provider'
import { HeroUpload } from './hero-upload'
import { HowItWorks } from './how-it-works'
import { SampleShowcase } from './sample-showcase'
import { SavedSection } from './saved-section'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'
import type { MatchResponse } from '@/lib/catalog/types'
import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES } from '@/lib/matching/limits'
import type { SavedLook } from '@/lib/saved-store'

const MIN_ANALYSIS_MS = 1200

async function requestMatch(url: string, { arg }: { arg: File }): Promise<MatchResponse> {
  const body = new FormData()
  body.append('image', arg)
  const [res] = await Promise.all([
    fetch(url, { method: 'POST', body }),
    new Promise((resolve) => setTimeout(resolve, MIN_ANALYSIS_MS)),
  ])
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error ?? 'We couldn’t read that image. Please try another.')
  return data as MatchResponse
}

export function DrapeApp({ sample }: { sample: MatchResponse }) {
  return (
    <FavoritesProvider>
      <DrapeShell sample={sample} />
    </FavoritesProvider>
  )
}

function DrapeShell({ sample }: { sample: MatchResponse }) {
  const { looks, saveLook } = useFavorites()
  const [analyzedImage, setAnalyzedImage] = useState<Blob | null>(null)
  const [currentLookId, setCurrentLookId] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [response, setResponse] = useState<MatchResponse>(sample)
  const [source, setSource] = useState<'sample' | 'upload'>('sample')
  const [runId, setRunId] = useState(0)
  const previewRef = useRef<string | null>(null)

  const { trigger, isMutating, error, reset } = useSWRMutation('/api/match', requestMatch)

  useEffect(() => () => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current)
  }, [])

  function replacePreview(next: string | null) {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current)
    previewRef.current = next
    setPreviewUrl(next)
  }

  function selectFile(next: File) {
    reset()
    if (!(ACCEPTED_IMAGE_TYPES as readonly string[]).includes(next.type)) {
      setValidationError('Please choose a JPG, PNG, WebP or GIF image.')
      return
    }
    if (next.size === 0) {
      setValidationError('That file is empty — try saving the image again.')
      return
    }
    if (next.size > MAX_UPLOAD_BYTES) {
      setValidationError('That image is over 10 MB — try a smaller one.')
      return
    }
    setValidationError(null)
    setFile(next)
    replacePreview(URL.createObjectURL(next))
  }

  function clear() {
    reset()
    setValidationError(null)
    setFile(null)
    replacePreview(null)
  }

  async function trySample() {
    const res = await fetch('/images/inspiration-sample.png')
    const blob = await res.blob()
    selectFile(new File([blob], 'sample-inspiration.png', { type: blob.type || 'image/png' }))
  }

  async function findLook() {
    if (!file) return
    try {
      const result = await trigger(file)
      setResponse(result)
      setSource('upload')
      setAnalyzedImage(file)
      setCurrentLookId(null)
      setRunId((n) => n + 1)
      document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch {
      // surfaced through `error`
    }
  }

  async function saveCurrentLook() {
    if (!analyzedImage) return
    setCurrentLookId(await saveLook(analyzedImage, response))
  }

  function openLook(look: SavedLook) {
    reset()
    setValidationError(null)
    setFile(new File([look.image], 'saved-inspiration', { type: look.image.type }))
    replacePreview(URL.createObjectURL(look.image))
    setResponse(look.response)
    setSource('upload')
    setAnalyzedImage(look.image)
    setCurrentLookId(look.id)
    setRunId((n) => n + 1)
    requestAnimationFrame(() =>
      document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    )
  }

  const lookSaved = currentLookId !== null && looks.some((l) => l.id === currentLookId)

  return (
    <>
      <SiteHeader />
      <main>
        <HeroUpload
          previewUrl={previewUrl}
          fileName={file?.name ?? null}
          isAnalyzing={isMutating}
          error={validationError ?? error?.message ?? null}
          onFileSelected={selectFile}
          onClear={clear}
          onFind={findLook}
          onTrySample={trySample}
        />
        <SampleShowcase sample={sample} />
        <DiscoverSection
          key={`${source}-${runId}`}
          response={response}
          source={source}
          previewUrl={previewUrl}
          onSaveLook={source === 'upload' && analyzedImage ? saveCurrentLook : undefined}
          lookSaved={lookSaved}
        />
        <HowItWorks />
        <SavedSection onOpenLook={openLook} />
      </main>
      <SiteFooter />
    </>
  )
}
