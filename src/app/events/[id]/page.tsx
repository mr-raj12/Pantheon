"use client";
import RouteLayout from "@/components/Layout/RouteLayout";
import { useParams } from "next/navigation";

export default function EventsPage() {
  const { id } = useParams();
  return (
    <RouteLayout>
      <h1>Event Details for Event ID: {id}</h1>
    </RouteLayout>
  );
}
