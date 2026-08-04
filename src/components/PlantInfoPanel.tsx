import { Plant } from "@/lib/types";

interface PlantInfoPanelProps {
  plant: Plant;
}

/** Quick facts displayed in the key-value grid */
const QUICK_FACT_KEYS: { label: string; key: keyof Plant }[] = [
  { label: "Genus", key: "genus" },
  { label: "Native Region", key: "nativeRegion" },
  { label: "Named After", key: "namedAfter" },
  { label: "Growth Type", key: "growthType" },
  { label: "Category", key: "category" },
];

/**
 * PlantInfoPanel — right-column botanical info on the detail page.
 * Shows: name, genus, category badge, description, quick facts, and citation.
 */
export default function PlantInfoPanel({ plant }: PlantInfoPanelProps) {
  return (
    <aside
      className="card p-6 flex flex-col gap-6"
      aria-label={`Botanical information for ${plant.commonName}`}
    >
      {/* Plant name */}
      <header>
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-[#1A1A1A] leading-tight">
              {plant.commonName}
            </h1>
            <p className="text-sm text-[#6B6B6B] italic mt-0.5">
              {plant.genus}
            </p>
          </div>
          {/* Category badge */}
          <span className="mt-1 inline-flex items-center gap-1.5 bg-[#F4B400] text-[#1A1A1A] text-xs font-bold px-3 py-1 rounded-full flex-shrink-0">
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="5" cy="5" r="4" fill="#1A1A1A" opacity="0.2" />
              <path
                d="M5 8C5 8 5 5.5 5 4C5 2 3 1.5 2.5 3C2 4.5 3.5 6.5 5 8Z"
                fill="#1A1A1A"
                opacity="0.7"
              />
              <path
                d="M5 8C5 8 5 5.5 5 4C5 2 7 1.5 7.5 3C8 4.5 6.5 6.5 5 8Z"
                fill="#1A1A1A"
                opacity="0.4"
              />
            </svg>
            {plant.category}
          </span>
        </div>
      </header>

      {/* Divider */}
      <hr className="border-[#E8E8E8]" />

      {/* Description */}
      <section aria-labelledby="desc-heading">
        <h2
          id="desc-heading"
          className="text-xs font-semibold uppercase tracking-widest text-[#1B7A43] mb-2"
        >
          About this plant
        </h2>
        <p className="text-sm text-[#1A1A1A] leading-relaxed">
          {plant.description}
        </p>
      </section>

      {/* Quick facts */}
      <section aria-labelledby="facts-heading">
        <h2
          id="facts-heading"
          className="text-xs font-semibold uppercase tracking-widest text-[#1B7A43] mb-3"
        >
          Quick Facts
        </h2>
        <dl className="grid grid-cols-1 gap-3">
          {QUICK_FACT_KEYS.map(({ label, key }) => {
            const value = plant[key] as string;
            if (!value || value === "N/A") return null;
            return (
              <div
                key={key}
                className="flex items-start gap-3 bg-[#F5F5F5] rounded-[10px] px-4 py-3"
              >
                <dt className="text-xs font-semibold text-[#6B6B6B] w-24 flex-shrink-0 pt-0.5">
                  {label}
                </dt>
                <dd className="text-sm text-[#1A1A1A] font-medium leading-snug">
                  {key === "growthType" ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#1B7A43] flex-shrink-0" aria-hidden="true" />
                      {value}
                    </span>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      {/* Source citation */}
      <footer className="mt-auto pt-4 border-t border-[#E8E8E8]">
        <p className="text-xs text-[#A0A0A0]">Source</p>
        <a
          href={plant.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-1 text-sm font-semibold text-[#1B7A43] hover:text-[#0F6B34] hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A43] rounded-sm"
          aria-label={`Read more about ${plant.commonName} on ${plant.sourceLabel} (opens in new tab)`}
        >
          {plant.sourceLabel}
          <svg
            width="11"
            height="11"
            viewBox="0 0 11 11"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1.5 9.5L9.5 1.5M9.5 1.5H4M9.5 1.5V7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </footer>
    </aside>
  );
}
