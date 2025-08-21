import PantheonHomepage from "@/components/PantheonHomepage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pantheon 2025 - Tradition to Technology | BIT Mesra",
  description: "Join Pantheon 2025, the annual science and technology festival of BIT Mesra. Experience events, hackathons, workshops, and more from September 5-7, 2025.",
  keywords: [
    "Pantheon 2025",
    "BIT Mesra",
    "tech fest",
    "science festival",
    "hackathon",
    "technology",
    "innovation",
    "student event",
    "engineering",
    "workshops",
    "competitions",
    "September 2025"
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pantheon 2025 - Tradition to Technology",
    description: "Join Pantheon 2025, the annual science and technology festival of BIT Mesra. Experience events, hackathons, workshops, and more from September 5-7, 2025.",
    // url: "https://pantheon.bitmesra.ac.in",
    url: "https://pantheon25.com",
    siteName: "Pantheon 2025",
    images: [
      {
        url: "/pantheon_hero.webp",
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
    description: "Join Pantheon 2025, the annual science and technology festival of BIT Mesra. Experience events, hackathons, workshops, and more from September 5-7, 2025.",
    images: ["/pantheon_hero.webp"],
  },
};

export default function Home() {
  return <PantheonHomepage />;
}
