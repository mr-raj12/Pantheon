import TextAnimationsDemo from '@/components/jsrepo/TextAnimationsDemo';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text Animations Demo - Pantheon 2025 | BIT Mesra",
  description: "Showcase of text animation components and effects used in Pantheon 2025. Explore creative typography and visual effects for the science and technology festival.",
  keywords: ["text animations", "typography effects", "visual effects", "Pantheon demo", "creative design"],
  alternates: {
    canonical: "/text-animations",
  },
  openGraph: {
    title: "Text Animations Demo - Pantheon 2025",
    description: "Showcase of text animation components and effects used in Pantheon 2025. Explore creative typography and visual effects for the science and technology festival.",
    // url: "https://pantheon.bitmesra.ac.in/text-animations",
    url: "https://pantheon25.com",
    images: [
      {
        url: "/pantheon_hero.webp",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Text Animations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Text Animations Demo - Pantheon 2025",
    description: "Showcase of text animation components and effects used in Pantheon 2025. Explore creative typography and visual effects for the science and technology festival.",
    images: ["/pantheon_hero.webp"],
  },
};

export default function TextAnimationsDemoPage() {
  return <TextAnimationsDemo />;
}
