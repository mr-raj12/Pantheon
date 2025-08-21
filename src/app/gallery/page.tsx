"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import RouteLayout from "@/components/Layout/RouteLayout";
import SplitSlideshow from "@/components/Gallery/GalleryCategories";
import type { Metadata } from "next";

// Note: Metadata cannot be exported from client components
// This metadata will be handled by the layout or a separate metadata file

const galleryData: Record<string, string[]> = {
  Inauguration: [
    "/gallery/Glimp1-1.jpg",
    "/gallery/Glimp1-2.jpg",
    "/gallery/Glimp1-3.jpg",
  ],
  Workshops: [
    "/gallery/Glimp2-1.jpg",
    "/gallery/Glimp2-2.jpg",
    "/gallery/Glimp2-3.jpg",
  ],
  "Cultural Nights": [
    "/gallery/Glimp3-1.jpg",
    "/gallery/Glimp3-2.jpg",
    "/gallery/Glimp3-3.jpg",
  ],
  "Closing Ceremony": [
    "/gallery/Glimp4-1.jpg",
    "/gallery/Glimp4-2.jpg",
    "/gallery/Glimp4-3.jpg",
  ],
};

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <div>
      <RouteLayout>
        <SplitSlideshow />
      </RouteLayout>
    </div>
  );
}
