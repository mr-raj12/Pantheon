// import RouteLayout from "@/components/Layout/RouteLayout";

// export const metadata = {
//   title: "Gallery - Pantheon 2025",
//   description: "Browse through memories and moments from Pantheon 2025.",
// };

// export default function GalleryPage() {
//   return (
//     <RouteLayout>
//       <div className="min-h-screen w-full relative">
//         {/* Gallery iframe */}
//         <iframe
//           src="/gallery-items/index.html"
//           className="w-full h-screen border-0"
//           title="Pantheon Gallery"
//           style={{
//             minHeight: '100vh',
//             background: 'transparent'
//           }}
//         />
//       </div>
//     </RouteLayout>
//   );
// }

// app/gallery/page.tsx
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import RouteLayout from "@/components/Layout/RouteLayout";
import SplitSlideshow from "@/components/Gallery/GalleryCategories";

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
