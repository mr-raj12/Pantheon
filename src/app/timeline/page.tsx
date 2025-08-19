import TimelineSection from "@/components/Routes section/TimelineSection";
import RouteLayout from "@/components/Layout/RouteLayout";

export const metadata = {
  title: "Timeline - Pantheon 2025",
  description: "Complete timeline and schedule for Pantheon 2025 events.",
};

export default function TimelinePage() {
  return (
    <RouteLayout>
      <TimelineSection />
    </RouteLayout>
  );
}
