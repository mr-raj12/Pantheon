import GallerySection from "@/components/Routes section/GallerySection";
import RouteLayout from "@/components/Layout/RouteLayout";
import ComingSoonPageWithImage from "@/components/ComingSoon/ComingSoonPageWithImage";

export const metadata = {
  title: "Gallery - Pantheon 2025",
  description: "Browse through memories and moments from Pantheon 2025.",
};

export default function GalleryPage() {
  return (
    <RouteLayout>
      <ComingSoonPageWithImage />
    </RouteLayout>
  );
}
