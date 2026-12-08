import { DrapeApp } from '@/components/drape/drape-app'
import { CURATED_SAMPLE_ANALYSIS } from '@/lib/analysis/curated-sample'
import { recommend } from '@/lib/matching'

export default async function Page() {
  const sample = await recommend(CURATED_SAMPLE_ANALYSIS)
  return <DrapeApp sample={sample} />
}
