import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication - Pantheon 2025 | BIT Mesra",
  description: "Sign in to access your Pantheon 2025 account. Join BIT Mesra's annual science and technology festival with secure authentication.",
  keywords: ["Pantheon login", "authentication", "sign in", "BIT Mesra login", "festival access"],
  alternates: {
    canonical: "/auth",
  },
  openGraph: {
    title: "Authentication - Pantheon 2025",
    description: "Sign in to access your Pantheon 2025 account. Join BIT Mesra's annual science and technology festival with secure authentication.",
    // url: "https://pantheon.bitmesra.ac.in/auth",
    url: "https://pantheon25.com",
    images: [
      {
        url: "/pantheon_hero.webp",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Authentication",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Authentication - Pantheon 2025",
    description: "Sign in to access your Pantheon 2025 account. Join BIT Mesra's annual science and technology festival with secure authentication.",
    images: ["/pantheon_hero.webp"],
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
