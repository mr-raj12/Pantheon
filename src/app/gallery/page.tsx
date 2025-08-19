import RouteLayout from "@/components/Layout/RouteLayout";

export const metadata = {
  title: "Gallery - Pantheon 2025",
  description: "Browse through memories and moments from Pantheon 2025.",
};

export default function GalleryPage() {
  return (
    <RouteLayout>
      <div className="min-h-screen w-full relative">
        {/* Gallery iframe */}
        <iframe
          src="/gallery-items/index.html"
          className="w-full h-screen border-0"
          title="Pantheon Gallery"
          style={{
            minHeight: '100vh',
            background: 'transparent'
          }}
        />
      </div>
    </RouteLayout>
  );
}
