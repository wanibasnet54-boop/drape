/**
 * Controlled vocabulary shared by the vision analysis and the product catalogue,
 * so recommendations are ranked by explicit, explainable trait overlap.
 */

export const CATEGORIES = ['Dresses', 'Kurtas & Sets', 'Sarees', 'Tops', 'Co-ords', 'Lehengas'] as const

export const OCCASIONS = ['Everyday', 'Office', 'Festive', 'Wedding', 'Vacation', 'Party'] as const

export const COLOR_FAMILIES = [
  'Pink',
  'Red',
  'Orange',
  'Yellow',
  'Green',
  'Blue',
  'Lavender',
  'Purple',
  'Brown',
  'Beige',
  'Ivory',
  'White',
  'Grey',
  'Black',
  'Gold',
  'Silver',
] as const

export const SILHOUETTE_TRAITS = [
  'tiered',
  'a-line',
  'fit-and-flare',
  'flared',
  'straight',
  'relaxed',
  'bodycon',
  'slip',
  'wrap',
  'draped',
  'pleated',
  'ruffled',
  'structured',
  'cropped',
  'puff-sleeve',
  'sleeveless',
  'mini',
  'midi',
  'maxi',
] as const

export const FABRIC_TRAITS = [
  'organza',
  'chiffon',
  'georgette',
  'cotton',
  'linen',
  'silk',
  'satin',
  'tissue',
  'net',
  'crochet',
  'knit',
  'crepe',
  'poplin',
  'velvet',
  'denim',
  'chanderi',
  'suiting',
] as const

export const PATTERN_TRAITS = [
  'solid',
  'embroidered',
  'chikankari',
  'mirror-work',
  'sequinned',
  'floral',
  'printed',
  'block-print',
  'striped',
  'checked',
  'lace',
  'textured',
  'metallic',
] as const

export const STYLE_TRAITS = [
  'romantic',
  'minimal',
  'ethnic',
  'indo-western',
  'contemporary',
  'casual',
  'tailored',
  'bohemian',
  'glam',
  'bridal',
  'resort',
] as const

export type ColorFamily = (typeof COLOR_FAMILIES)[number]
export type SilhouetteTrait = (typeof SILHOUETTE_TRAITS)[number]
export type FabricTrait = (typeof FABRIC_TRAITS)[number]
export type PatternTrait = (typeof PATTERN_TRAITS)[number]
export type StyleTrait = (typeof STYLE_TRAITS)[number]

export interface TraitSet {
  colors: ColorFamily[]
  silhouette: SilhouetteTrait[]
  fabric: FabricTrait[]
  pattern: PatternTrait[]
  style: StyleTrait[]
}

export function formatTrait(trait: string) {
  const label = trait.replace(/-/g, ' ')
  return label.charAt(0).toUpperCase() + label.slice(1)
}
