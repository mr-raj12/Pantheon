import EventsSection from "@/components/Routes section/EventsSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events - Pantheon 2025 | BIT Mesra",
  description: "Explore the exciting events at Pantheon 2025, BIT Mesra's annual science and technology festival. From workshops to competitions, discover innovation and creativity.",
  keywords: ["Pantheon events", "tech fest events", "workshops", "competitions", "BIT Mesra", "science festival"],
  alternates: {
    canonical: "/events",
  },
  openGraph: {
    title: "Events - Pantheon 2025",
    description: "Explore the exciting events at Pantheon 2025, BIT Mesra's annual science and technology festival.",
    // url: "https://pantheon.bitmesra.ac.in/events",
    url: "https://pantheon25.com",
    images: [
      {
        url: "/events.jpg",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Events",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Events - Pantheon 2025",
    description: "Explore the exciting events at Pantheon 2025, BIT Mesra's annual science and technology festival.",
    images: ["/events.jpg"],
  },
};

export default function EventsPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
