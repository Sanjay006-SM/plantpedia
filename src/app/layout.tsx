import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PlantPedia — Explore Plants in 3D",
  description:
    "An interactive 3D plant encyclopedia. Discover botanical species through immersive 3D models, detailed taxonomy, and a Plant Q&A Assistant.",
  keywords: ["plants", "botany", "3D", "encyclopedia", "Philodendron", "education"],
  openGraph: {
    title: "PlantPedia — Explore Plants in 3D",
    description:
      "Discover botanical species through immersive 3D models and detailed botanical information.",
    type: "website",
  },
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${merriweather.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased bg-white text-[#1A1A1A]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
