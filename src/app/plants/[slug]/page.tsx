import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPlantBySlug, getPlants } from "@/lib/plants";
import ModelViewer from "@/components/ModelViewer";
import ChatBot from "@/components/ChatBot";
import PlantInfoPanel from "@/components/PlantInfoPanel";

interface PlantDetailPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all known slugs at build time
export async function generateStaticParams() {
  return getPlants().map((p) => ({ slug: p.slug }));
}

// Dynamic SEO metadata per plant
export async function generateMetadata({
  params,
}: PlantDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const plant = getPlantBySlug(slug);
  if (!plant) {
    return { title: "Plant Not Found — PlantPedia" };
  }
  return {
    title: `${plant.commonName} — PlantPedia`,
    description: `Explore an interactive 3D model of ${plant.commonName} (${plant.genus}), native to ${plant.nativeRegion}. ${plant.description.slice(0, 120)}…`,
    openGraph: {
      title: `${plant.commonName} — PlantPedia`,
      description: plant.description.slice(0, 160),
      type: "article",
    },
  };
}

/**
 * PlantDetailPage — three-zone layout:
 *  Left column (top): ModelViewer — Sketchfab 3D iframe
 *  Left column (bottom): ChatBot — Plant Q&A Assistant
 *  Right column: PlantInfoPanel — taxonomy, quick facts, citation
 *
 * On mobile (<lg): zones stack vertically in order:
 *   1. ModelViewer  2. PlantInfoPanel  3. ChatBot
 */
export default async function PlantDetailPage({ params }: PlantDetailPageProps) {
  const { slug } = await params;
  const plant = getPlantBySlug(slug);

  if (!plant) {
    notFound();
    // notFound() throws, but TypeScript doesn't know that — this line never runs
    return null;
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-[#E8E8E8] px-6 py-3">
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto">
          <ol className="flex items-center gap-1.5 text-xs text-[#A0A0A0]" role="list">
            <li>
              <a
                href="/"
                className="hover:text-[#1B7A43] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1B7A43] rounded-sm"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M3 2l4 3-4 3"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </li>
            <li>
              <a
                href="/plants"
                className="hover:text-[#1B7A43] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1B7A43] rounded-sm"
              >
                Plants
              </a>
            </li>
            <li aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path
                  d="M3 2l4 3-4 3"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </li>
            <li
              className="text-[#1A1A1A] font-medium truncate max-w-[200px]"
              aria-current="page"
            >
              {plant.commonName}
            </li>
          </ol>
        </nav>
      </div>

      {/* Three-zone layout */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── LEFT COLUMN ──────────────────────────────────────────────────── */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">
            {/* Zone 1: 3D Model Viewer */}
            <ModelViewer plant={plant} />

            {/* Zone 2: ChatBot (desktop: below viewer; mobile: after info panel — reordered via CSS order) */}
            <div className="lg:order-none order-last">
              <ChatBot plant={plant} />
            </div>
          </div>

          {/* ── RIGHT COLUMN ─────────────────────────────────────────────────── */}
          <div className="w-full lg:w-[360px] xl:w-[400px] flex-shrink-0">
            <PlantInfoPanel plant={plant} />
          </div>
        </div>
      </div>
    </div>
  );
}
