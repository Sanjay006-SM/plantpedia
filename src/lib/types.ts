// ─────────────────────────────────────────────────────────────────────────────
// types.ts — Canonical Plant data model for PlantPedia
// All components and utilities import from here. Do not use `any` or inline types.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Attribution credit for a Sketchfab 3D model.
 * Required by Sketchfab embed terms — always render the credit line.
 */
export interface ModelCredit {
  /** Display title of the 3D model on Sketchfab */
  title: string;
  /** Display name of the model's author */
  authorName: string;
  /** URL to the author's Sketchfab profile */
  authorUrl: string;
  /** URL to the specific model page on Sketchfab */
  modelUrl: string;
}

/**
 * A single plant entry from data/plants.json.
 *
 * To add a new plant: append an object matching this interface to plants.json.
 * No component code changes are needed.
 */
export interface Plant {
  /** URL-safe identifier, used in route /plants/[slug] */
  slug: string;
  /** Common or cultivar name displayed prominently */
  commonName: string;
  /** Broad category label (e.g. "Plant", "Aroid", "Succulent") */
  category: string;
  /** Botanical genus */
  genus: string;
  /** Geographic origin of the species */
  nativeRegion: string;
  /** Person or entity the plant is named after (if applicable) */
  namedAfter: string;
  /**
   * Growth habit — drives the thumbnail icon fallback.
   * Supported at launch: "Climber" | "Trailing" | "Upright" | "Succulent"
   * Any other value falls back to a generic leaf icon.
   */
  growthType: string;
  /** Full botanical description shown in the PlantInfoPanel */
  description: string;
  /** Human-readable label for the source citation (e.g. "Wikipedia") */
  sourceLabel: string;
  /** URL for the source citation */
  sourceUrl: string;
  /**
   * Optional: path or URL to a curated thumbnail image.
   * When absent or empty string, PlantCard falls back to a growthType SVG icon.
   */
  thumbnailUrl?: string;
  /** Sketchfab embed URL used as the iframe `src` in ModelViewer */
  sketchfabEmbedUrl: string;
  /** Required Sketchfab attribution — must remain visible per embed terms */
  modelCredit: ModelCredit;
}
