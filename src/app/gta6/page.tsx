import GTA6App from "@/components/GTA6Sections/GTA6App";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pantheon 2025 - GTA6 Style | BIT Mesra",
  description: "Experience Pantheon 2025 in a unique GTA6-inspired design. The annual science and technology festival of BIT Mesra, September 5-7, 2025.",
  alternates: {
    canonical: "/gta6",
  },
};

export default function GTA6Page() {
  return <GTA6App />;
}
