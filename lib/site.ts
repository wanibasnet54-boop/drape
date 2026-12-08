const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'drape-eosin.vercel.app'

export const SITE = {
  name: 'Drapé',
  tagline: 'Love the look. Find the outfit.',
  description:
    'Upload an outfit inspiration from Pinterest, Instagram or your camera roll. Drapé reads the style and opens matching searches on Indian fashion stores.',
  url: `https://${productionHost}`,
  contactEmail: 'hello@drape.example',
  policiesUpdated: '8 December 2026',
} as const
