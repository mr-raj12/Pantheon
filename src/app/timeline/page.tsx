import TimelineSection from "@/components/Routes section/TimelineSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Timeline - Pantheon 2025 | BIT Mesra",
  description: "Complete timeline and schedule for Pantheon 2025 events. Plan your visit to BIT Mesra's annual science and technology festival from September 5-7, 2025.",
  keywords: ["Pantheon timeline", "event schedule", "festival dates", "BIT Mesra events", "tech fest schedule"],
  alternates: {
    canonical: "/timeline",
  },
  openGraph: {
    title: "Timeline - Pantheon 2025",
    description: "Complete timeline and schedule for Pantheon 2025 events. Plan your visit to BIT Mesra's annual science and technology festival from September 5-7, 2025.",
    // url: "https://pantheon.bitmesra.ac.in/timeline",
    url: "https://pantheon25.com",
    images: [
      {
        url: "/pantheon_hero.webp",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Timeline",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Timeline - Pantheon 2025",
    description: "Complete timeline and schedule for Pantheon 2025 events. Plan your visit to BIT Mesra's annual science and technology festival from September 5-7, 2025.",
    images: ["/pantheon_hero.webp"],
  },
};

export default function TimelinePage() {
  return (
    <RouteLayout>
      <TimelineSection />
    </RouteLayout>
  );
}
