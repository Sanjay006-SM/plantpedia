"use client";

import { useState, useMemo } from "react";
import PlantCard from "@/components/PlantCard";
import { getPlants } from "@/lib/plants";
import { Plant } from "@/lib/types";

// ── "Coming Soon" placeholder card data ──────────────────────────────────────
// These are clearly-labeled stubs for catalog visual fullness.
// They are NOT entries in plants.json and have no Sketchfab embed URLs.
// Remove or replace these once real, verified plant entries are added.
const PLACEHOLDER_CARDS = [
  {
    id: "cs-1",
    name: "More plants coming soon",
    hint: "Drop a new entry into data/plants.json to add it here.",
  },
  {
    id: "cs-2",
    name: "More plants coming soon",
    hint: "Drop a new entry into data/plants.json to add it here.",
  },
];

// ── Growth type filter options ─────────────────────────────────────────────
const ALL_FILTER = "All";

function getUniqueGrowthTypes(plants: Plant[]): string[] {
  const types = plants.map((p) => p.growthType).filter(Boolean);
  return [ALL_FILTER, ...Array.from(new Set(types))];
}

/**
 * CatalogPage — search bar + filter row + responsive plant grid.
 *
 * Search filters by commonName, genus, and growthType (case-insensitive).
 * Placeholder "Coming Soon" cards fill the grid while the catalog is small.
 */
export default function CatalogPage() {
  const allPlants = getPlants();
  const growthTypes = getUniqueGrowthTypes(allPlants);

  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState(ALL_FILTER);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return allPlants.filter((p) => {
      const matchesSearch =
        !q ||
        p.commonName.toLowerCase().includes(q) ||
        p.genus.toLowerCase().includes(q) ||
        p.growthType.toLowerCase().includes(q);
      const matchesFilter =
        activeFilter === ALL_FILTER || p.growthType === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [query, activeFilter, allPlants]);

  const showPlaceholders =
    filtered.length === allPlants.length && query.trim() === "" && activeFilter === ALL_FILTER;

  const hasResults = filtered.length > 0;

  return (
    <div className="bg-white min-h-screen">
      {/* Page header */}
      <div className="bg-[#FDF3F0] border-b border-[#E8E8E8] px-6 py-10">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-[#1A1A1A] mb-1">
            Plant Catalog
          </h1>
          <p className="text-sm text-[#6B6B6B]">
            Explore botanical species with interactive 3D models.
          </p>

          {/* Search bar */}
          <div className="mt-6 relative max-w-lg">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A0A0]"
              aria-hidden="true"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="7"
                  cy="7"
                  r="5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M11 11l3 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <input
              id="plant-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, genus, or growth type…"
              aria-label="Search plants by name, genus, or growth type"
              className="w-full bg-white rounded-full pl-10 pr-4 py-3 text-sm text-[#1A1A1A] placeholder:text-[#A0A0A0] border border-[#E8E8E8] shadow-sm focus:border-[#1B7A43] focus:outline-none focus:ring-2 focus:ring-[#1B7A43] focus:ring-offset-1 transition-all"
            />
          </div>

          {/* Filter chips */}
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by growth type"
          >
            {growthTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveFilter(type)}
                aria-pressed={activeFilter === type}
                className={`text-xs font-semibold px-4 py-1.5 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A43]
                  ${
                    activeFilter === type
                      ? "bg-[#1B7A43] border-[#1B7A43] text-white"
                      : "bg-white border-[#E8E8E8] text-[#6B6B6B] hover:border-[#1B7A43] hover:text-[#1B7A43]"
                  }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Result count */}
        <p className="text-xs text-[#A0A0A0] mb-6" aria-live="polite" role="status">
          {hasResults
            ? `Showing ${filtered.length} plant${filtered.length !== 1 ? "s" : ""}`
            : ""}
        </p>

        {/* Empty state */}
        {!hasResults && (
          <div
            role="status"
            className="flex flex-col items-center justify-center py-24 text-center fade-in"
          >
            <div aria-hidden="true" className="mb-6 opacity-30">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <path
                  d="M32 56C32 56 32 36 32 24C32 8 16 4 12 14C8 24 18 40 32 56Z"
                  fill="#1B7A43"
                />
                <path
                  d="M32 56C32 56 32 36 32 24C32 8 48 4 52 14C56 24 46 40 32 56Z"
                  fill="#1B7A43"
                  opacity="0.5"
                />
              </svg>
            </div>
            <p className="text-lg font-bold text-[#1A1A1A] mb-1">
              No plants found
            </p>
            <p className="text-sm text-[#6B6B6B] max-w-xs">
              Try a different search term or clear the filter. More species are
              being added regularly.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setActiveFilter(ALL_FILTER);
              }}
              className="mt-5 text-sm font-semibold text-[#1B7A43] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A43] rounded-sm"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Plant grid */}
        {hasResults && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-label="Plant catalog"
          >
            {filtered.map((plant) => (
              <div key={plant.slug} role="listitem">
                <PlantCard plant={plant} />
              </div>
            ))}

            {/* "Coming Soon" placeholder cards — only shown in default unfiltered state */}
            {showPlaceholders &&
              PLACEHOLDER_CARDS.map((stub) => (
                <div
                  key={stub.id}
                  role="listitem"
                  className="card rounded-[14px] border-2 border-dashed border-[#E8E8E8] flex flex-col items-center justify-center text-center p-8 min-h-[200px] gap-3 select-none"
                  aria-label="Coming soon placeholder"
                >
                  <div
                    className="w-10 h-10 rounded-full bg-[#F5F5F5] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                    >
                      <path
                        d="M9 2v14M2 9h14"
                        stroke="#A0A0A0"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-[#A0A0A0]">
                    Coming Soon
                  </p>
                  <p className="text-xs text-[#C0C0C0] max-w-[160px]">
                    {stub.hint}
                  </p>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
