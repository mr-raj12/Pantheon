// import Link from 'next/link';
// import Image from 'next/image';
// import type { Metadata } from 'next';
// import RouteLayout from '@/components/Layout/RouteLayout';

// export const metadata: Metadata = {
//   title: '404 - Page Not Found | Pantheon 2025',
//   description: 'The requested page could not be found.',
// };

// export default function NotFound() {
//   return (
//     <RouteLayout>
//       <div className="w-full h-screen relative overflow-hidden">
//         {/* Background with Pantheon logo watermark */}
//         <div
//           className="w-full h-screen absolute inset-0 bg-no-repeat bg-center bg-origin-content"
//           style={{
//             backgroundImage: "url('/logo_white.svg')",
//             backgroundSize: "800vh",
//             backgroundPosition: "50% 50%",
//             opacity: 0.03,
//           }}
//         />

//         {/* Hero images grid - darker overlay */}
//         <div className="w-full h-screen absolute inset-0 flex">
//           {[
//             "/Copy of DSC_1826.jpg",
//             "/_MG_0017.jpg",
//             "/_DSC0044.jpg",
//             "/_MG_2177.jpg",
//           ].map((src, i) => (
//             <div key={i} className="relative flex-1 overflow-hidden">
//               <Image
//                 src={src}
//                 alt={`Background ${i}`}
//                 fill
//                 className="object-cover brightness-[0.15] transition-all duration-700"
//                 draggable={false}
//               />
//             </div>
//           ))}
//         </div>

//         {/* Dark overlay for better text readability */}
//         <div className="absolute inset-0 bg-black/40" />

//         {/* Main content */}
//         <div className="relative z-10 w-full h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">


//           {/* 404 with gradient text effect */}
//           <div className="text-center mb-8 sm:mb-12">
//             <h1
//               className="text-8xl sm:text-9xl md:text-[10rem] lg:text-[12rem]s leading-[0.9] tracking-tight"
//               style={{
//                 backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,255,0) 0, rgba(178,102,255,0.8) 90vh, rgba(178,102,255,1) 120vh, rgba(255,102,178,0.8) 150vh)`,
//                 WebkitTextFillColor: "transparent",
//                 backgroundClip: "text",
//                 fontFamily: "pricedown"
//               }}
//             >
//               404
//             </h1>


//           </div>

//           {/* Error message */}
//           <div className="text-center mb-12 sm:mb-16 space-y-4">
//             <h2 className="text-[#ffb0c4] text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-wide" style={{fontFamily: "pricedown"}} >
//               Page Not Found
//             </h2>
//             <p className="text-[#ffb0c4] text-lg sm:text-xl md:text-2xl opacity-80 max-w-2xl mx-auto leading-relaxed " style={{fontFamily:"pricedown"}} >
//               The page you're looking for doesn't exist or another error occurred.
//             </p>
//           </div>

//           {/* Return home button with Pantheon styling */}
//           <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
//             <Link
//               href="/"
//               className="bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] text-white px-10 sm:px-14 py-4 sm:py-5 rounded-full font-extralight text-lg sm:text-xl tracking-wide hover:shadow-lg hover:shadow-[#ff6b9d]/25 transition-all duration-300 hover:scale-105 uppercase  "
//               style={{fontFamily: "pricedown"}}
//             >
//               Return Home
//             </Link>

//             <Link
//               href="/events"
//               className="border-2 border-[#ff6b9d] text-[#ff6b9d] px-8 sm:px-12 py-3 sm:py-4 rounded-full font-extralight text-lg sm:text-xl tracking-wide hover:bg-[#ff6b9d] hover:text-white transition-all duration-300 uppercase"
//               style={{fontFamily: "pricedown"}}
//             >
//               View Events
//             </Link>
//           </div>


//           {/* Date text in similar style to hero */}
//           <div className="absolute bottom-8 sm:bottom-12 left-0 right-0">
//             <h3
//               className="text-[#ffb0c4] text-center uppercase text-2xl sm:text-3xl md:text-4xl leading-[0.9] opacity-60"
//               style={{
//                 backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
//                 WebkitTextFillColor: "transparent",
//                 backgroundClip: "text",
//               }}
//             >
//               Pantheon 2025
//             </h3>
//           </div>
//         </div>

//         {/* Decorative gradient overlay */}
//         <div
//           className="absolute inset-0 pointer-events-none"
//           style={{
//             background: `radial-gradient(circle at 50% 50%, transparent 0%, rgba(157,47,106,0.1) 70%, rgba(32,31,66,0.2) 100%)`
//           }}
//         />
//       </div>

//     </RouteLayout>
//   );
// }



import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import RouteLayout from '@/components/Layout/RouteLayout';
import ComingSoonPage from '@/components/ComingSoon/ComingSoonPage';

export const metadata: Metadata = {
  title: '404 - Page Not Found | Pantheon 2025',
  description: 'The requested page could not be found.',
};

// export default function NotFound() {
//   return (
//     <RouteLayout>
//       <div className="w-full min-h-screen relative overflow-hidden">
//         {/* Background with Pantheon logo watermark */}
//         <div
//           className="w-full h-screen absolute inset-0 bg-no-repeat bg-center bg-origin-content"
//           style={{
//             backgroundImage: "url('/logo_white.svg')",
//             backgroundSize: "800vh",
//             backgroundPosition: "50% 50%",
//             opacity: 0.03,
//           }}
//         />

//         {/* Hero images grid - darker overlay */}
//         <div className="w-full h-full absolute inset-0 flex">
//           {[
//             "/Copy of DSC_1826.jpg",
//             "/_MG_0017.jpg",
//             "/_DSC0044.jpg",
//             "/_MG_2177.jpg",
//           ].map((src, i) => (
//             <div key={i} className="relative flex-1 overflow-hidden">
//               <Image
//                 src={src}
//                 alt={`Background ${i}`}
//                 fill
//                 className="object-cover brightness-[0.15] transition-all duration-700"
//                 draggable={false}
//               />
//             </div>
//           ))}
//         </div>

//         {/* Dark overlay for better text readability */}
//         <div className="absolute inset-0 bg-black/40" />

//         {/* Decorative gradient overlay */}
//         <div
//           className="absolute inset-0 pointer-events-none"
//           style={{
//             background: `radial-gradient(circle at 50% 50%, transparent 0%, rgba(157,47,106,0.1) 70%, rgba(32,31,66,0.2) 100%)`
//           }}
//         />

//         {/* Main content */}
//         <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
//           {/* 404 with gradient text effect */}
//           <div className="text-center mb-8 sm:mb-12">
//             <h1
//               className="text-8xl sm:text-9xl md:text-[10rem] lg:text-[12rem] leading-[0.9] tracking-tight"
//               style={{
//                 backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,255,0) 0, rgba(178,102,255,0.8) 90vh, rgba(178,102,255,1) 120vh, rgba(255,102,178,0.8) 150vh)`,
//                 WebkitTextFillColor: "transparent",
//                 backgroundClip: "text",
//                 fontFamily: "pricedown"
//               }}
//             >
//               404
//             </h1>
//           </div>

//           {/* Error message */}
//           <div className="text-center mb-12 sm:mb-16 space-y-4">
//             <h2 className="text-[#ffb0c4] text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-wide" style={{ fontFamily: "pricedown" }} >
//               Page Not Found
//             </h2>
//             <p className="text-[#ffb0c4] text-lg sm:text-xl md:text-2xl opacity-80 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "pricedown" }} >
//               The page you're looking for doesn't exist or another error occurred.
//             </p>
//           </div>

//           {/* Return home button with Pantheon styling */}
//           <div className="flex flex-col sm:flex-row gap-6 items-center justify-center mb-12">
//             <Link
//               href="/"
//               className="bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] text-white px-10 sm:px-14 py-4 sm:py-5 rounded-full font-extralight text-lg sm:text-xl tracking-wide hover:shadow-lg hover:shadow-[#ff6b9d]/25 transition-all duration-300 hover:scale-105 uppercase"
//               style={{ fontFamily: "pricedown" }}
//             >
//               Return Home
//             </Link>

//             <Link
//               href="/events"
//               className="border-2 border-[#ff6b9d] text-[#ff6b9d] px-8 sm:px-12 py-3 sm:py-4 rounded-full font-extralight text-lg sm:text-xl tracking-wide hover:bg-[#ff6b9d] hover:text-white transition-all duration-300 uppercase"
//               style={{ fontFamily: "pricedown" }}
//             >
//               View Events
//             </Link>
//           </div>

//           {/* Coming Soon Integration */}
//           <div className="w-full max-w-4xl">
//             <ComingSoonPage />
//           </div>

//           {/* Date text in similar style to hero */}
//           <div className="absolute bottom-8 sm:bottom-12 left-0 right-0">
//             <h3
//               className="text-[#ffb0c4] text-center uppercase text-2xl sm:text-3xl md:text-4xl leading-[0.9] opacity-60"
//               style={{
//                 backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
//                 WebkitTextFillColor: "transparent",
//                 backgroundClip: "text",
//                 fontFamily: "pricedown"
//               }}
//             >
//               Pantheon 2025
//             </h3>
//           </div>
//         </div>
//       </div>
//     </RouteLayout>
//   );
// }

export default function NotFound() {
  return (
    <RouteLayout>
      {/* Outer wrapper should allow scroll */}
      <div className="w-full min-h-screen relative overflow-hidden">
        
        {/* Background with Pantheon logo watermark */}
        <div
          className="fixed inset-0 bg-no-repeat bg-center bg-origin-content"
          style={{
            backgroundImage: "url('/logo_white.svg')",
            backgroundSize: "800vh",
            backgroundPosition: "50% 50%",
            opacity: 0.03,
          }}
        />

        {/* Hero images grid */}
        <div className="fixed inset-0 flex">
          {[
            "/Copy of DSC_1826.jpg",
            "/_MG_0017.jpg",
            "/_DSC0044.jpg",
            "/_MG_2177.jpg",
          ].map((src, i) => (
            <div key={i} className="relative flex-1 overflow-hidden">
              <Image
                src={src}
                alt={`Background ${i}`}
                fill
                className="object-cover brightness-[0.15] transition-all duration-700"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {/* Dark overlay */}
        <div className="fixed inset-0 bg-black/40" />

        {/* Gradient overlay */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, transparent 0%, rgba(157,47,106,0.1) 70%, rgba(32,31,66,0.2) 100%)`
          }}
        />

        {/* SCROLLABLE CONTENT */}
<div className="relative z-10 w-full min-h-screen flex flex-col items-center px-4 sm:px-6 lg:px-8 py-16">
          {/* 404 Heading */}
          <div className="text-center mb-8 sm:mb-12">
            <h1
              className="text-8xl sm:text-9xl md:text-[10rem] lg:text-[12rem] leading-[0.9] tracking-tight"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,255,0) 0, rgba(178,102,255,0.8) 90vh, rgba(178,102,255,1) 120vh, rgba(255,102,178,0.8) 150vh)`,
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontFamily: "pricedown",
              }}
            >
              404
            </h1>
          </div>

          {/* Error message */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2 className="text-[#ffb0c4] text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-wide" style={{ fontFamily: "pricedown" }}>
              Page Not Found
            </h2>
            <p className="text-[#ffb0c4] text-lg sm:text-xl md:text-2xl opacity-80 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: "pricedown" }}>
              The page you're looking for doesn't exist or another error occurred.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 items-center justify-center mb-12">
            <Link
              href="/"
              className="bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] text-white px-10 sm:px-14 py-4 sm:py-5 rounded-full font-extralight text-lg sm:text-xl tracking-wide hover:shadow-lg hover:shadow-[#ff6b9d]/25 transition-all duration-300 hover:scale-105 uppercase"
              style={{ fontFamily: "pricedown" }}
            >
              Return Home
            </Link>

            <Link
              href="/events"
              className="border-2 border-[#ff6b9d] text-[#ff6b9d] px-8 sm:px-12 py-3 sm:py-4 rounded-full font-extralight text-lg sm:text-xl tracking-wide hover:bg-[#ff6b9d] hover:text-white transition-all duration-300 uppercase"
              style={{ fontFamily: "pricedown" }}
            >
              View Events
            </Link>
          </div>

          {/* Coming Soon section */}
            <div className="w-full max-w-4xl mt-16">

            <ComingSoonPage />
          </div>

          {/* Footer text */}
          <div className="mt-16 mb-12">
            <h3
              className="text-[#ffb0c4] text-center uppercase text-2xl sm:text-3xl md:text-4xl leading-[0.9] opacity-60"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)`,
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontFamily: "pricedown",
              }}
            >
              Pantheon 2025
            </h3>
          </div>
        </div>
      </div>
    </RouteLayout>
  );
}
