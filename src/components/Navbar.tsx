"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/plants", label: "Plants" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav
        className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-md"
          aria-label="PlantPedia home"
        >
          <span className="text-brand-green" aria-hidden="true">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 24C14 24 14 14 14 10C14 4 6 2 4 7C2 12 7 18 14 24Z"
                fill="#1B7A43"
              />
              <path
                d="M14 24C14 24 14 14 14 10C14 4 22 2 24 7C26 12 21 18 14 24Z"
                fill="#1B7A43"
                opacity="0.6"
              />
              <path
                d="M14 24L14 10"
                stroke="#F4B400"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-xl font-bold text-brand-green tracking-tight">
            Plant<span className="text-brand-black">Pedia</span>
          </span>
        </Link>

        {/* Navigation links */}
        <ul className="flex items-center gap-8" role="list">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative text-sm font-semibold uppercase tracking-widest transition-colors duration-200 pb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-sm
                    ${
                      isActive
                        ? "text-brand-green after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-green"
                        : "text-brand-black hover:text-brand-green"
                    }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
