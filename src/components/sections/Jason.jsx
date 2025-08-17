import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Jason = () => {
  const jasonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".fade-in",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: jasonRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, jasonRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={jasonRef} className="relative min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 fade-in">
          <div className="space-y-4">
            <h2 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              MEET
              <br />
              <span className="text-[#ffb0c4]">AARAV</span>
            </h2>
            <div className="w-24 h-1 bg-[#ffb0c4]" />
          </div>
          
          <div className="space-y-4 text-lg text-gray-300">
            <p>
              A brilliant computer science student and lead developer at Pantheon 2025. 
              Aarav represents the spirit of innovation and technical excellence that 
              drives our premier technical festival.
            </p>
            <p>
              From hackathons to cutting-edge workshops, Aarav embodies the passion 
              for technology that makes Pantheon the ultimate destination for tech 
              enthusiasts across the nation.
            </p>
            <p>
              Join Aarav and thousands of other innovators at Pantheon 2025 - 
              where technology meets creativity, and the future is built by brilliant 
              minds like yours.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-2xl font-bold text-[#fff9cb]">
              5th to 7th September 2025
            </div>
            <div className="text-xl text-[#ffb0c4]">
              PANTHEON 2025
            </div>
          </div>
        </div>

        <div className="relative fade-in">
          <div className="relative aspect-[3/4] max-w-md mx-auto">
            <img
              src="/images/jason-1.webp"
              alt="Aarav - Lead Developer"
              className="w-full h-full object-cover rounded-lg shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="text-white font-bold text-xl">AARAV</div>
              <div className="text-[#ffb0c4] text-sm">Lead Developer & Innovator</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Jason;