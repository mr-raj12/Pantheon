import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Analytics } from "@vercel/analytics/next";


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
  title: "Pantheon 2025 - Tradition of Technology | BIT Mesra",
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
    title: "Pantheon 2025 - Tradition of Technology",
    description:
      "The annual science and technology festival of BIT Mesra. September 5-7, 2025.",
    url: "https://pantheon25.com",
    siteName: "Pantheon 2025",
    images: [
      {
        url: "/pantheon/pantheon_without_date.svg", // ✅ clean official logo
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
    title: "Pantheon 2025 - Tradition of Technology",
    description:
      "Join the annual science and technology festival of BIT Mesra. September 5-7, 2025.",
    images: ["/pantheon/pantheon_without_date.svg"], // ✅ matches OG
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#000000",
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
        <div id="__next"></div>
        <div id="modal-root"></div> 
        <Providers>
          <ErrorBoundary>{children}</ErrorBoundary>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
