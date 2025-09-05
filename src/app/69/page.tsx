import AdminPointsUpdate from "../../components/Admin/AdminPointsUpdate"
import RouteLayout from "@/components/Layout/RouteLayout"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Points Update - Pantheon 2025 | BIT Mesra",
  description: "Admin panel for updating team points in Pantheon 2025.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPointsPage() {
  return (
    <RouteLayout>
      <AdminPointsUpdate />
    </RouteLayout>
  );
}
