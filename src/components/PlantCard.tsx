import Link from "next/link";
import { Plant } from "@/lib/types";
import { getPlantIcon } from "@/lib/plants";

interface PlantCardProps {
  plant: Plant;
}

/**
 * PlantCard — renders a single plant in the catalog grid.
 *
 * Thumbnail strategy (Gap #3):
 *  - If plant.thumbnailUrl is present → render as <img>
 *  - If absent/empty → render a growthType-keyed SVG icon (see getPlantIcon())
 *    The icon is purely decorative; alt text on the wrapper covers accessibility.
 */
export default function PlantCard({ plant }: PlantCardProps) {
  const hasThumbnail = plant.thumbnailUrl && plant.thumbnailUrl.trim() !== "";

  return (
    <Link
      href={`/plants/${plant.slug}`}
      className="group block card hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-[14px]"
      aria-label={`View ${plant.commonName} — ${plant.growthType}`}
    >
      {/* Thumbnail area */}
      <div
        className="relative w-full aspect-[4/3] rounded-t-[14px] overflow-hidden bg-[#F5F5F5] flex items-center justify-center"
        aria-hidden="true"
      >
        {hasThumbnail ? (
          <img
            src={plant.thumbnailUrl}
            alt={plant.commonName}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          /* SVG icon fallback — keyed off growthType */
          <div
            className="w-20 h-20 transition-transform duration-300 group-hover:scale-110"
            dangerouslySetInnerHTML={{ __html: getPlantIcon(plant.growthType) }}
            aria-label={`Illustration placeholder for ${plant.commonName}`}
            role="img"
          />
        )}

        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-[#F4B400] text-[#1A1A1A] text-xs font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
          {plant.category}
        </span>
      </div>

      {/* Card body */}
      <div className="p-4">
        <h2 className="text-base font-bold text-[#1A1A1A] group-hover:text-[#1B7A43] transition-colors duration-200 leading-snug">
          {plant.commonName}
        </h2>
        <p className="text-xs text-[#6B6B6B] mt-0.5 font-medium italic">
          {plant.genus}
        </p>

        {/* Quick meta */}
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <span className="text-xs bg-[#F5F5F5] text-[#6B6B6B] px-2 py-0.5 rounded-full border border-[#E8E8E8]">
            {plant.growthType}
          </span>
          <span className="text-xs bg-[#F5F5F5] text-[#6B6B6B] px-2 py-0.5 rounded-full border border-[#E8E8E8] truncate max-w-[120px]">
            {plant.nativeRegion.split("(")[0].trim()}
          </span>
        </div>

        {/* Explore CTA */}
        <p className="mt-3 text-xs font-semibold text-[#1B7A43] flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
          Explore in 3D
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 6h8M7 3l3 3-3 3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>
      </div>
    </Link>
  );
}
