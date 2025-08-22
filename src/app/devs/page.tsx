import DevsSection from "@/components/Routes section/DevsSection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPage from "@/components/ComingSoon/ComingSoonPage";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developers - Pantheon 2025 | BIT Mesra",
  description: "Meet the talented developers who built the Pantheon 2025 website. Discover the technical expertise behind BIT Mesra's science and technology festival.",
  keywords: ["Pantheon developers", "website developers", "tech team", "BIT Mesra developers", "festival website"],
  alternates: {
    canonical: "/devs",
  },
  openGraph: {
    title: "Developers - Pantheon 2025",
    description: "Meet the talented developers who built the Pantheon 2025 website. Discover the technical expertise behind BIT Mesra's science and technology festival.",
    // url: "https://pantheon.bitmesra.ac.in/devs",
    url: "https://pantheon25.com",
    images: [
      {
        url: "/nav-hover-images/dev.webp",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Developers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Developers - Pantheon 2025",
    description: "Meet the talented developers who built the Pantheon 2025 website. Discover the technical expertise behind BIT Mesra's science and technology festival.",
    images: ["/pantheon/pantheon_without_date.svg"],
  },
};

export default function DevsPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
