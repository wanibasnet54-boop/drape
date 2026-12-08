import { DrapeApp } from '@/components/drape/drape-app'
import { SAMPLE_SEED, getMatchProvider } from '@/lib/matching'

export default async function Page() {
  const sample = await getMatchProvider().match({ seed: SAMPLE_SEED, source: 'sample' })
  return <DrapeApp sample={sample} />
}
