import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PlantPedia — Explore Plants in 3D",
  description:
    "Discover botanical species through immersive 3D models, detailed taxonomy, and a Plant Q&A Assistant. PlantPedia is your interactive plant encyclopedia.",
};

export default function LandingPage() {
  return (
    <>
      {/* ── Hero Section ─────────────────────────────────────────────────────── */}
      <section
        className="min-h-[calc(100vh-68px)] flex flex-col lg:flex-row"
        aria-label="Hero section"
      >
        {/* Left panel — illustrative visual */}
        <div className="flex-1 bg-[#FDF3F0] flex items-center justify-center p-12 lg:p-20 min-h-[340px]">
          <div className="relative w-full max-w-sm mx-auto">
            {/* Large decorative botanical illustration */}
            <svg
              viewBox="0 0 320 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Botanical illustration of a climbing plant"
              role="img"
              className="w-full drop-shadow-lg"
            >
              {/* Pot */}
              <ellipse cx="160" cy="340" rx="60" ry="12" fill="#E8D5C4" />
              <path
                d="M110 300 L120 340 H200 L210 300 Z"
                fill="#C4A882"
              />
              <ellipse cx="160" cy="300" rx="50" ry="10" fill="#D4B896" />

              {/* Main stem */}
              <path
                d="M160 300 C160 270 155 240 150 210 C145 180 155 150 160 120 C165 90 158 60 155 30"
                stroke="#1B7A43"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />

              {/* Large leaves */}
              <path
                d="M155 210 C155 210 120 195 105 175 C90 155 100 135 115 142 C130 149 155 175 155 210Z"
                fill="#1B7A43"
                opacity="0.85"
              />
              <path
                d="M155 210 C155 210 190 195 205 175 C220 155 210 135 195 142 C180 149 155 175 155 210Z"
                fill="#1B7A43"
                opacity="0.55"
              />

              <path
                d="M160 160 C160 160 125 148 112 128 C99 108 108 88 122 95 C136 102 160 130 160 160Z"
                fill="#1B7A43"
                opacity="0.9"
              />
              <path
                d="M160 160 C160 160 195 148 208 128 C221 108 212 88 198 95 C184 102 160 130 160 160Z"
                fill="#1B7A43"
                opacity="0.6"
              />

              <path
                d="M155 110 C155 110 125 100 115 82 C105 64 116 48 128 56 C140 64 155 88 155 110Z"
                fill="#1B7A43"
                opacity="0.75"
              />
              <path
                d="M155 110 C155 110 182 100 192 82 C202 64 191 48 179 56 C167 64 155 88 155 110Z"
                fill="#1B7A43"
                opacity="0.5"
              />

              {/* Leaf veins */}
              <path
                d="M155 210 C140 195 118 178 105 175"
                stroke="#F4B400"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.5"
              />
              <path
                d="M160 160 C145 148 124 130 112 128"
                stroke="#F4B400"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.5"
              />

              {/* Flower buds */}
              <circle cx="155" cy="30" r="10" fill="#F4B400" opacity="0.8" />
              <circle cx="155" cy="30" r="6" fill="#E8A400" />

              {/* Aerial roots */}
              <path
                d="M150 240 C135 250 125 270 118 295"
                stroke="#1B7A43"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.3"
                strokeDasharray="4 3"
              />
            </svg>

            {/* Floating info chip */}
            <div className="absolute top-4 right-0 bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2 text-xs font-semibold text-[#1A1A1A]">
              <span
                className="w-2 h-2 rounded-full bg-[#1B7A43]"
                aria-hidden="true"
              />
              Interactive 3D
            </div>
            <div className="absolute bottom-16 left-0 bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2 text-xs font-semibold text-[#1A1A1A]">
              <span
                className="w-2 h-2 rounded-full bg-[#F4B400]"
                aria-hidden="true"
              />
              Botanical Data
            </div>
          </div>
        </div>

        {/* Right panel — solid green with text */}
        <div className="flex-1 bg-[#1B7A43] flex items-center justify-center p-10 lg:p-16">
          <div className="max-w-md">
            {/* Eyebrow */}
            <p className="text-[#F4B400] text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              The 3D Plant Encyclopedia
            </p>

            {/* Headline */}
            <h1
              className="font-serif text-4xl lg:text-5xl font-black text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Explore Plants
              <br />
              in 3D.
            </h1>

            {/* Description */}
            <p className="text-white/80 text-base leading-relaxed mb-8">
              Discover the botanical world through immersive 3D models, rich
              taxonomy data, and a Plant Q&amp;A Assistant. PlantPedia is where
              science meets exploration.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                "🌿 3D Model Viewer",
                "🔍 Plant Catalog",
                "💬 Q&A Assistant",
              ].map((f) => (
                <span
                  key={f}
                  className="text-xs font-medium bg-white/15 text-white px-3 py-1.5 rounded-full border border-white/20"
                >
                  {f}
                </span>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/plants"
              className="inline-flex items-center gap-2 bg-white text-[#1B7A43] font-bold text-sm px-7 py-3.5 rounded-[8px] hover:bg-[#FDF3F0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B7A43]"
            >
              Explore Plants
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7h10M8 4l3 3-3 3"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features Section ──────────────────────────────────────────────────── */}
      <section
        className="bg-white py-20 px-6"
        aria-labelledby="features-heading"
      >
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#1B7A43] mb-3">
            What you can do
          </p>
          <h2
            id="features-heading"
            className="text-center text-3xl font-bold text-[#1A1A1A] mb-14"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Learn like you&apos;re there.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      width="32"
                      height="32"
                      rx="8"
                      fill="#1B7A43"
                      opacity="0.1"
                    />
                    <path
                      d="M16 26C16 26 16 18 16 13C16 6 9 4 7 9C5 14 9 20 16 26Z"
                      fill="#1B7A43"
                      opacity="0.9"
                    />
                    <path
                      d="M16 26C16 26 16 18 16 13C16 6 23 4 25 9C27 14 23 20 16 26Z"
                      fill="#1B7A43"
                      opacity="0.5"
                    />
                  </svg>
                ),
                title: "Immersive 3D Models",
                desc: "Rotate, zoom, and explore photorealistic plant models embedded from Sketchfab — no download needed.",
              },
              {
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      width="32"
                      height="32"
                      rx="8"
                      fill="#F4B400"
                      opacity="0.15"
                    />
                    <circle
                      cx="14"
                      cy="14"
                      r="6"
                      stroke="#1B7A43"
                      strokeWidth="2"
                    />
                    <path
                      d="M19 19l5 5"
                      stroke="#1B7A43"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ),
                title: "Searchable Catalog",
                desc: "Filter plants by name in real-time. Structured data means adding new species is a one-line JSON entry.",
              },
              {
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect
                      width="32"
                      height="32"
                      rx="8"
                      fill="#1B7A43"
                      opacity="0.1"
                    />
                    <path
                      d="M8 10h16M8 15h12M8 20h8"
                      stroke="#1B7A43"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="23" cy="21" r="4" fill="#F4B400" />
                    <path
                      d="M21 21l1.5 1.5L25 19"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
                title: "Plant Q&A Assistant",
                desc: "Ask about native regions, taxonomy, growth habits, and more. Curated responses — with AI integration coming soon.",
              },
            ].map(({ icon, title, desc }) => (
              <article
                key={title}
                className="flex flex-col items-start gap-4 p-6 rounded-[14px] border border-[#E8E8E8] hover:border-[#1B7A43] transition-colors"
              >
                <div>{icon}</div>
                <h3 className="text-base font-bold text-[#1A1A1A]">{title}</h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────────────────── */}
      <section className="bg-[#FDF3F0] py-16 px-6 text-center">
        <p className="text-2xl font-bold text-[#1A1A1A] mb-4">
          Ready to explore?
        </p>
        <p className="text-sm text-[#6B6B6B] mb-8 max-w-sm mx-auto">
          Start with our first 3D entry — Philodendron burle-marxii — and see
          the encyclopedia come to life.
        </p>
        <Link
          href="/plants"
          className="inline-flex items-center gap-2 bg-[#1B7A43] hover:bg-[#0F6B34] text-white font-bold text-sm px-7 py-3.5 rounded-[8px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A43] focus-visible:ring-offset-2"
        >
          Browse Plant Catalog
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 7h10M8 4l3 3-3 3"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </section>
    </>
  );
}
