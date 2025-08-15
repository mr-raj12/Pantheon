import Link from 'next/link';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation/Navigation';

export const metadata: Metadata = {
  title: '404 - Page Not Found | Pantheon 2025',
  description: 'The requested page could not be found.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1c1829] via-[#19172c] via-[#161520] via-[#14131c] via-[#121218] to-[#111117] flex items-center justify-center px-6 py-16 sm:py-20 md:py-24">
      <Navigation isOpen={false} onToggle={() => {}} />
      
      <div className="text-center max-w-4xl mx-auto space-y-12 sm:space-y-14 md:space-y-16 lg:space-y-20">
        
        {/* 404 Section */}
        <div className="space-y-6 sm:space-y-8">
          <h1
            className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] font-bold tracking-wider"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, rgb(255,213,133) 0%, rgb(247,77,82) 30%, rgb(145,42,105) 60%, rgba(32,31,66,0.8) 90%)`,
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            404
          </h1>
          <div className="w-24 sm:w-32 lg:w-40 h-1 bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] mx-auto"></div>
        </div>

        {/* Message Section */}
        <div className="space-y-8 sm:space-y-10 md:space-y-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wide leading-tight"
            style={{
              backgroundImage: `linear-gradient(135deg, #ffb0c4 0%, #ff6b9d 50%, #9d2f6a 100%)`,
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Page Not Found
          </h2>

          <div className="max-w-2xl mx-auto space-y-5">
            <p className="text-[#ffb0c4] text-lg sm:text-xl md:text-2xl leading-relaxed opacity-90">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
            <p className="text-[#ffb0c4] text-base sm:text-lg md:text-xl leading-relaxed opacity-75">
              Let&apos;s get you back to exploring Pantheon 2025!
            </p>
          </div>
        </div>
        <br />

        {/* Buttons Section */}
        <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 justify-center">
          <Link
            href="/"
            className="bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] text-white px-10 lg:px-14 py-4 lg:py-5 rounded-full font-semibold text-lg tracking-wide hover:shadow-lg hover:shadow-[#ff6b9d]/25 transition-all duration-300 hover:scale-105"
          >
            Back to Home
          </Link>

          <Link
            href="/events"
            className="border-2 border-[#ff6b9d] text-[#ff6b9d] px-8 lg:px-12 py-3 lg:py-4 rounded-full font-semibold text-lg tracking-wide hover:bg-[#ff6b9d] hover:text-white transition-all duration-300"
          >
            View Events
          </Link>
        </div>
        <br />

        {/* Decorative elements */}
        <div className="flex justify-center items-center gap-3 sm:gap-4 lg:gap-6">
          {[1, 2, 3].map((dot) => (
            <div
              key={dot}
              className="w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 rounded-full bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] animate-pulse"
              style={{ animationDelay: `${dot * 0.5}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}