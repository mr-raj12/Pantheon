import PantheonHomepage from "@/components/PantheonHomepage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pantheon 2025 - Tradition to Technology | BIT Mesra",
  description: "Join Pantheon 2025, the annual science and technology festival of BIT Mesra. Experience events, hackathons, workshops, and more from September 5-7, 2025.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return <PantheonHomepage />;
}
