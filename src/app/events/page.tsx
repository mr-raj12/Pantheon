import EventsSection from "@/components/Routes section/EventsSection";
import RouteLayout from "@/components/Layout/RouteLayout";

export const metadata = {
  title: "Events - Pantheon 2025",
  description: "Explore the exciting events at Pantheon 2025, BIT Mesra's annual science and technology festival.",
};

export default function EventsPage() {
  return (
    <RouteLayout>
      <EventsSection />
    </RouteLayout>
  );
}
