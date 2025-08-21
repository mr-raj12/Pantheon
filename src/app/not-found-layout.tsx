import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Pantheon 2025",
  description: "The page you're looking for doesn't exist. Return to Pantheon 2025, BIT Mesra's annual science and technology festival.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "404 - Page Not Found | Pantheon 2025",
    description: "The page you're looking for doesn't exist. Return to Pantheon 2025, BIT Mesra's annual science and technology festival.",
    url: "https://pantheon25.com/404",
  },
  twitter: {
    card: "summary",
    title: "404 - Page Not Found | Pantheon 2025",
    description: "The page you're looking for doesn't exist. Return to Pantheon 2025, BIT Mesra's annual science and technology festival.",
  },
};

export default function NotFoundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
