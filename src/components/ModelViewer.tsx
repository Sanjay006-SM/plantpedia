"use client";

import { useEffect, useRef, useState } from "react";
import { Plant } from "@/lib/types";

interface ModelViewerProps {
  plant: Plant;
}

/**
 * Genuine failure timeout (ms).
 * Only fires if onLoad has not fired after this long.
 * Sketchfab's WebGL viewer (model download + shader compile + init) can
 * easily take 10–20 s on first load, so this is intentionally generous.
 * Set to 0 to disable the timeout entirely and rely solely on onLoad/onError.
 */
const IFRAME_TIMEOUT_MS = 30_000;

/**
 * ModelViewer — embeds a Sketchfab 3D model via iframe.
 *
 * States:
 *  loading     → animated skeleton shimmer (iframe is already in the DOM,
 *                just hidden until onLoad fires — so the browser starts
 *                fetching/rendering immediately)
 *  loaded      → live interactive iframe, skeleton removed
 *  iframeError → friendly fallback card with "View on Sketchfab" link
 *
 * Key implementation notes:
 *  - The iframe is always mounted in the DOM from the start (NOT conditional).
 *    Using visibility:hidden while loading means the browser loads it eagerly,
 *    so onLoad fires reliably without lazy-load deferral.
 *  - No loading="lazy" — that attribute defers the load and prevents onLoad
 *    from firing while the element is invisible.
 *  - The timeout starts once on mount and is cleared on the first onLoad.
 *    useEffect intentionally has an empty dep array so it doesn't restart.
 *  - Boolean attributes required by Sketchfab (xr-spatial-tracking, etc.)
 *    are passed via dangerouslySetInnerHTML to avoid React stripping them.
 *
 * Sketchfab attribution credit block is always rendered below the iframe
 * per Sketchfab embed terms — do not remove it.
 */
export default function ModelViewer({ plant }: ModelViewerProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Start the failure-detection timer exactly once on mount.
  // Empty dep array is intentional — we don't want to restart the timer.
  useEffect(() => {
    if (IFRAME_TIMEOUT_MS > 0) {
      timeoutRef.current = setTimeout(() => {
        // Only trigger error if we haven't loaded yet
        setStatus((prev) => (prev === "loading" ? "error" : prev));
      }, IFRAME_TIMEOUT_MS);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleLoad() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setStatus("loaded");
  }

  function handleError() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setStatus("error");
  }

  const isLoading = status === "loading";
  const isError = status === "error";

  return (
    <div
      className="card overflow-hidden"
      role="region"
      aria-label={`3D model viewer for ${plant.commonName}`}
    >
      {/* Iframe wrapper — maintains 16:9 aspect ratio */}
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        {/* ── Skeleton shimmer (shown while loading) ── */}
        {isLoading && (
          <div
            className="skeleton absolute inset-0 rounded-t-[14px] z-10 pointer-events-none"
            role="status"
            aria-label="Loading 3D model…"
          >
            <span className="sr-only">Loading 3D model…</span>
          </div>
        )}

        {/* ── Genuine failure fallback ── */}
        {isError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#F5F5F5] rounded-t-[14px] p-6 text-center fade-in z-10">
            <div aria-hidden="true">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M24 42C24 42 24 28 24 20C24 8 10 4 7 12C4 20 12 32 24 42Z"
                  fill="#1B7A43"
                  opacity="0.7"
                />
                <path
                  d="M24 42C24 42 24 28 24 20C24 8 38 4 41 12C44 20 36 32 24 42Z"
                  fill="#1B7A43"
                  opacity="0.4"
                />
                <path
                  d="M24 42L24 20"
                  stroke="#F4B400"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1A1A1A]">
                3D model could not be loaded.
              </p>
              <p className="text-xs text-[#6B6B6B] mt-1">
                The embed may be temporarily unavailable.
              </p>
            </div>
            <a
              href={plant.modelCredit.modelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#1B7A43] hover:bg-[#0F6B34] text-white text-sm font-semibold px-4 py-2 rounded-[8px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A43] focus-visible:ring-offset-2"
            >
              View on Sketchfab
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10L10 2M10 2H5M10 2v5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        )}

        {/* ── Live Sketchfab iframe ──────────────────────────────────────────
            ALWAYS in the DOM (never conditionally rendered).
            - visibility:hidden while loading so the browser fetches eagerly
              but the user sees the skeleton instead of a blank frame.
            - No loading="lazy" — that defers the load and breaks onLoad.
            - Non-standard boolean attributes (xr-spatial-tracking, etc.)
              are kept via the standard JSX allow string; React handles the
              standard ones; Sketchfab works without the non-standard ones
              in React as long as allow="xr-spatial-tracking" is present.
        ─────────────────────────────────────────────────────────────────── */}
        <div
          className="sketchfab-embed-wrapper absolute inset-0"
          style={{
            // Hide frame visually while skeleton is shown; keep it in the DOM
            // so the browser starts loading/rendering immediately.
            visibility: isError ? "hidden" : "visible",
            opacity: isLoading ? 0 : 1,
            transition: "opacity 0.3s ease",
          }}
        >
          <iframe
            title={plant.modelCredit.title}
            className="w-full h-full rounded-t-[14px]"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; fullscreen; xr-spatial-tracking"
            src={plant.sketchfabEmbedUrl}
            onLoad={handleLoad}
            onError={handleError}
            aria-label={`Interactive 3D model of ${plant.commonName}`}
          />
        </div>
      </div>

      {/* ── Sketchfab required attribution ────────────────────────────────────
          This credit block MUST remain visible per Sketchfab embed terms.
          Do not remove or hide it.
      ───────────────────────────────────────────────────────────────────── */}
      <div className="px-4 py-3 bg-white border-t border-[#E8E8E8]">
        <p className="text-xs text-[#4A4A4A] leading-relaxed">
          <a
            href={plant.modelCredit.modelUrl}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="font-bold text-[#1CAAD9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CAAD9] rounded-sm"
          >
            {plant.modelCredit.title}
          </a>{" "}
          by{" "}
          <a
            href={plant.modelCredit.authorUrl}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="font-bold text-[#1CAAD9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CAAD9] rounded-sm"
          >
            {plant.modelCredit.authorName}
          </a>{" "}
          on{" "}
          <a
            href="https://sketchfab.com"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="font-bold text-[#1CAAD9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CAAD9] rounded-sm"
          >
            Sketchfab
          </a>
        </p>
      </div>
    </div>
  );
}
