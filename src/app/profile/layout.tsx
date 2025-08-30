import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile - Pantheon 2025 | BIT Mesra",
  description: "Your Pantheon 2025 profile dashboard. View your events, teams, and achievements at BIT Mesra's premier techfest.",
  keywords: ["profile", "dashboard", "Pantheon events", "team management", "BIT Mesra"],
  alternates: {
    canonical: "/profile",
  },
  openGraph: {
    title: "Profile - Pantheon 2025",
    description: "Your Pantheon 2025 profile dashboard. View your events, teams, and achievements.",
    url: "https://pantheon25.com/profile",
    images: [
      {
        url: "/pantheon/pantheon_Emblem_White.png",
        width: 1200,
        height: 630,
        alt: "Pantheon 2025 Profile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Profile - Pantheon 2025",
    description: "Your Pantheon 2025 profile dashboard. View your events, teams, and achievements.",
    images: ["/pantheon/pantheon_Emblem_White.png"],
  },
};

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-black">
      {children}
    </div>
  );
}
