import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-cream border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <p className="text-lg font-bold text-brand-green">
              Plant<span className="text-brand-black">Pedia</span>
            </p>
            <p className="text-sm text-brand-gray-600 mt-1 max-w-xs">
              An interactive 3D plant encyclopedia. Explore botanical science in
              a whole new dimension.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-6" role="list">
              <li>
                <Link
                  href="/"
                  className="text-sm text-brand-gray-600 hover:text-brand-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/plants"
                  className="text-sm text-brand-gray-600 hover:text-brand-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-sm"
                >
                  Plant Catalog
                </Link>
              </li>
              <li>
                <a
                  href="https://sketchfab.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-brand-gray-600 hover:text-brand-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-sm"
                >
                  3D via Sketchfab
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-xs text-brand-gray-400">
            © {new Date().getFullYear()} PlantPedia. Built for education.
          </p>
          <p className="text-xs text-brand-gray-400">
            3D model credits attributed per{" "}
            <a
              href="https://sketchfab.com/developers/widget"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-brand-green"
            >
              Sketchfab embed terms
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
