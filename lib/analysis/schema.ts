import { z } from 'zod'
import {
  CATEGORIES,
  COLOR_FAMILIES,
  FABRIC_TRAITS,
  OCCASIONS,
  PATTERN_TRAITS,
  SILHOUETTE_TRAITS,
  STYLE_TRAITS,
} from './vocabulary'

export const outfitAnalysisSchema = z.object({
  isOutfit: z
    .boolean()
    .describe('True only if the image clearly shows a wearable outfit or garment.'),
  garment: z.string().describe('Short garment name, e.g. "Tiered organza midi dress". Empty if not an outfit.'),
  category: z
    .enum(CATEGORIES)
    .nullable()
    .describe('Closest category for the main garment, or null if none fits.'),
  silhouette: z.string().describe('One short phrase describing cut and length.'),
  neckline: z.string().describe('Short neckline description, e.g. "Square neck". "Not visible" if hidden.'),
  sleeves: z.string().describe('Short sleeve description, e.g. "Elbow-length puff sleeves" or "Sleeveless".'),
  silhouetteTraits: z.array(z.enum(SILHOUETTE_TRAITS)).max(5),
  fabric: z.string().describe('One short phrase for the most likely fabric and its finish.'),
  fabricTraits: z.array(z.enum(FABRIC_TRAITS)).max(3),
  pattern: z.string().describe('One short phrase for surface pattern or embellishment, or "Solid".'),
  patternTraits: z.array(z.enum(PATTERN_TRAITS)).max(3),
  style: z.string().describe('One short phrase for the overall aesthetic.'),
  styleTraits: z.array(z.enum(STYLE_TRAITS)).max(3),
  occasions: z.array(z.enum(OCCASIONS)).min(0).max(3),
  palette: z
    .array(
      z.object({
        name: z.string().describe('Human colour name, e.g. "Dusty blush".'),
        hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
        family: z.enum(COLOR_FAMILIES),
      }),
    )
    .max(4)
    .describe(
      'Colours of the outfit itself (not the background or skin). First item is the main colour; then up to 3 secondary colours from trims, embroidery, prints, linings or dupattas. Include secondary colours whenever they are visible.',
    ),
  details: z.array(z.string()).max(4).describe('Distinctive design details, each a few words.'),
  searchQuery: z
    .string()
    .describe('A concise shopping search query (4-7 words) an Indian shopper would type to find this outfit.'),
  keywords: z
    .array(z.string())
    .max(8)
    .describe('3-8 short shopping keywords (1-3 words each) for this outfit, e.g. "organza", "tiered midi", "puff sleeves".'),
})

export type OutfitAnalysisOutput = z.infer<typeof outfitAnalysisSchema>
