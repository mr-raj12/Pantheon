import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import ErrorBoundary from "@/components/ErrorBoundary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pantheon25.com"),
  title: "Pantheon 2025 - Tradition to Technology | BIT Mesra",
  description:
    "Join Pantheon 2025, the annual science and technology festival of Birla Institute of Technology, Mesra. Experience innovation, creativity, and technical excellence from September 5-7, 2025.",
  keywords: [
    "Pantheon",
    "BIT Mesra",
    "tech fest",
    "science festival",
    "hackathon",
    "technology",
    "innovation",
    "student event",
    "engineering",
    "2025",
  ],
  authors: [{ name: "Pantheon Team, BIT Mesra" }],
  creator: "BIT Mesra",
  publisher: "BIT Mesra",
  openGraph: {
    title: "Pantheon 2025 - Tradition to Technology",
    description:
      "The annual science and technology festival of BIT Mesra. September 5-7, 2025.",
    url: "https://pantheon25.com",
    siteName: "Pantheon 2025",
    images: [
      {
        url: "/pantheon_without_date.svg",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 - Science and Technology Festival",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pantheon 2025 - Tradition to Technology",
    description:
      "Join the annual science and technology festival of BIT Mesra. September 5-7, 2025.",
    images: ["/pantheon_hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",      // ✅ browser favicon
    shortcut: "/favicon.ico",  // ✅ fallback
    apple: "/logo-192.png",    // ✅ Apple Touch Icon
  },
  manifest: "/manifest.json", // ✅ required for PWA
};

export const viewport: Viewport = {
  themeColor: "#000000", // ✅ matches your brand / manifest.json
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <ErrorBoundary>{children}</ErrorBoundary>
        </Providers>
      </body>
    </html>
  );
}
