// ─────────────────────────────────────────────────────────────────────────────
// plants.ts — Data access helpers and icon mapping for PlantPedia
// ─────────────────────────────────────────────────────────────────────────────
import plantsData from "@/../data/plants.json";
import { Plant } from "@/lib/types";

// Cast the JSON import to our typed array once here so all consumers get types.
const plants: Plant[] = plantsData as Plant[];

/** Returns all plants from the data file. */
export function getPlants(): Plant[] {
  return plants;
}

/**
 * Finds a plant by its slug.
 * Returns undefined if no matching entry exists.
 */
export function getPlantBySlug(slug: string): Plant | undefined {
  return plants.find((p) => p.slug === slug);
}

/**
 * Returns an inline SVG string for a plant's thumbnail fallback.
 * Icon selection is keyed off `growthType` (not `category`, which is usually
 * just "Plant" and provides no useful visual distinction).
 *
 * Supported growthType → icon mapping at launch:
 *  - "Climber"   → curling vine leaf
 *  - "Trailing"  → drooping hanging leaf
 *  - "Upright"   → tall upright plant with stem
 *  - "Succulent" → rounded rosette / succulent
 *  - (default)   → generic single leaf
 */
export function getPlantIcon(growthType: string): string {
  const normalized = growthType?.toLowerCase().trim();

  switch (normalized) {
    case "climber":
      // Curling vine with leaf — represents climbing/vining habit
      return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M20 60 C20 60 25 45 35 38 C45 31 55 35 58 28 C61 21 55 12 48 14" stroke="#1B7A43" stroke-width="2.5" stroke-linecap="round" fill="none"/>
        <path d="M48 14 C42 10 36 14 38 20 C40 26 48 24 48 14Z" fill="#1B7A43" opacity="0.8"/>
        <path d="M35 38 C29 34 23 36 24 42 C25 48 33 47 35 38Z" fill="#1B7A43" opacity="0.6"/>
        <path d="M22 58 C16 56 12 60 14 65 C16 70 23 68 22 58Z" fill="#1B7A43" opacity="0.9"/>
        <circle cx="20" cy="63" r="2" fill="#F4B400" opacity="0.7"/>
      </svg>`;

    case "trailing":
      // Drooping leaves cascading downward — represents trailing/hanging habit
      return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M40 10 L40 70" stroke="#1B7A43" stroke-width="2" stroke-linecap="round"/>
        <path d="M40 25 C40 25 28 30 24 40 C20 50 28 55 35 50 C42 45 40 35 40 25Z" fill="#1B7A43" opacity="0.8"/>
        <path d="M40 40 C40 40 52 44 56 54 C60 64 52 68 46 63 C40 58 40 50 40 40Z" fill="#1B7A43" opacity="0.6"/>
        <path d="M40 18 C40 18 30 14 27 8 C26 5 30 3 33 6 C36 9 40 15 40 18Z" fill="#F4B400" opacity="0.7"/>
      </svg>`;

    case "upright":
      // Tall erect stem with radiating leaves — represents upright habit
      return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M40 70 L40 15" stroke="#1B7A43" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M40 30 C40 30 25 25 20 15 C17 9 22 5 27 9 C32 13 40 25 40 30Z" fill="#1B7A43" opacity="0.85"/>
        <path d="M40 30 C40 30 55 25 60 15 C63 9 58 5 53 9 C48 13 40 25 40 30Z" fill="#1B7A43" opacity="0.6"/>
        <path d="M40 50 C40 50 28 46 24 38 C22 33 27 30 31 33 C35 36 40 46 40 50Z" fill="#1B7A43" opacity="0.7"/>
        <path d="M40 50 C40 50 52 46 56 38 C58 33 53 30 49 33 C45 36 40 46 40 50Z" fill="#1B7A43" opacity="0.5"/>
        <ellipse cx="40" cy="72" rx="8" ry="3" fill="#1B7A43" opacity="0.2"/>
      </svg>`;

    case "succulent":
      // Rounded rosette — represents succulent/compact rosette habit
      return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="40" cy="42" rx="8" ry="6" fill="#1B7A43"/>
        <path d="M40 36 C40 36 32 26 26 28 C20 30 21 38 28 38 C32 38 40 36 40 36Z" fill="#1B7A43" opacity="0.8"/>
        <path d="M40 36 C40 36 48 26 54 28 C60 30 59 38 52 38 C48 38 40 36 40 36Z" fill="#1B7A43" opacity="0.65"/>
        <path d="M40 48 C40 48 32 58 26 56 C20 54 21 46 28 46 C32 46 40 48 40 48Z" fill="#1B7A43" opacity="0.7"/>
        <path d="M40 48 C40 48 48 58 54 56 C60 54 59 46 52 46 C48 46 40 48 40 48Z" fill="#1B7A43" opacity="0.55"/>
        <path d="M34 33 C34 33 31 22 36 18 C39 16 43 18 42 24 C41 28 38 31 34 33Z" fill="#F4B400" opacity="0.75"/>
        <path d="M46 33 C46 33 49 22 44 18 C41 16 37 18 38 24 C39 28 42 31 46 33Z" fill="#1B7A43" opacity="0.5"/>
      </svg>`;

    default:
      // Generic single leaf — fallback for any unlisted growthType
      return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M40 65 C40 65 40 40 40 30 C40 15 20 10 15 20 C10 30 20 45 40 65Z" fill="#1B7A43" opacity="0.85"/>
        <path d="M40 65 C40 65 40 40 40 30 C40 15 60 10 65 20 C70 30 60 45 40 65Z" fill="#1B7A43" opacity="0.6"/>
        <path d="M40 65 L40 30" stroke="#F4B400" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
        <path d="M40 42 C35 38 30 36 28 38" stroke="#F4B400" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
        <path d="M40 50 C45 46 50 44 52 46" stroke="#F4B400" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
      </svg>`;
  }
}
