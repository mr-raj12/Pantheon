import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery - Pantheon 2025 | BIT Mesra",
  description: "Browse through memories and moments from Pantheon 2025. Explore photos and videos from BIT Mesra's annual science and technology festival.",
  keywords: ["Pantheon gallery", "festival photos", "event memories", "BIT Mesra gallery", "tech fest photos"],
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Gallery - Pantheon 2025",
    description: "Browse through memories and moments from Pantheon 2025. Explore photos and videos from BIT Mesra's annual science and technology festival.",
    // url: "https://pantheon.bitmesra.ac.in/gallery",
    url: "https://pantheon25.com",
    images: [
      {
        url: "/gallery.webp",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery - Pantheon 2025",
    description: "Browse through memories and moments from Pantheon 2025. Explore photos and videos from BIT Mesra's annual science and technology festival.",
    images: ["/gallery.webp"],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
