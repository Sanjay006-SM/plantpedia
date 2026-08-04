import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Apply to all routes
        source: "/(.*)",
        headers: [
          {
            // Explicitly allow Sketchfab iframes.
            // Next.js does not set X-Frame-Options by default, but this
            // ensures no accidental CSP blocks the embed.
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Scripts: self + inline (needed by Next.js) + Sketchfab widget
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://sketchfab.com https://*.sketchfab.com",
              // Styles: self + inline (Tailwind injects inline styles)
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              // Fonts
              "font-src 'self' https://fonts.gstatic.com",
              // Images: self + data URIs + Sketchfab CDN
              "img-src 'self' data: blob: https://sketchfab.com https://*.sketchfab.com https://*.amazonaws.com",
              // Iframes: Sketchfab only
              "frame-src https://sketchfab.com https://*.sketchfab.com",
              // WebGL / WebWorkers needed by Sketchfab's 3D renderer
              "worker-src blob: 'self'",
              // WebSockets (Next.js HMR in dev)
              "connect-src 'self' ws: wss: https://sketchfab.com https://*.sketchfab.com https://fonts.googleapis.com https://fonts.gstatic.com",
              // Media (model audio)
              "media-src 'self' https://sketchfab.com https://*.sketchfab.com",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
