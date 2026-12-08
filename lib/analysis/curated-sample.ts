import type { StyleAnalysis } from '@/lib/catalog/types'

/** Hand-written description of /images/inspiration-sample.png, used for the static showcase. */
export const CURATED_SAMPLE_ANALYSIS: StyleAnalysis = {
  source: 'curated',
  garment: 'Tiered organza peplum & skirt set',
  category: 'Co-ords',
  silhouette: 'Tiered midi',
  neckline: 'Scoop neck',
  sleeves: 'Elbow-length puff sleeves',
  fabric: 'Sheer organza',
  pattern: 'Tonal floral embroidery',
  style: 'Romantic daywear',
  occasions: ['Everyday', 'Party'],
  palette: [
    { name: 'Blush', hex: '#E8C4CF' },
    { name: 'Dusty rose', hex: '#D9AEB6' },
    { name: 'Tan', hex: '#C9A27E' },
  ],
  details: ['Peplum top', 'Two-tier skirt', 'Puff sleeves'],
  searchQuery: 'blush organza tiered skirt set',
  traits: {
    colors: ['Pink'],
    silhouette: ['tiered', 'midi', 'puff-sleeve'],
    fabric: ['organza'],
    pattern: ['embroidered', 'floral'],
    style: ['romantic', 'contemporary'],
  },
}
