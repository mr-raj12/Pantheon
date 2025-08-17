'use client';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

const PostCard = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.post-card',
        start: 'top center',
        end: 'bottom center',
        scrub: true,
      }
    })

    if (videoRef.current) {
      videoRef.current.onloadedmetadata = () => {
        if (videoRef.current) {
          tl.to(videoRef.current, { currentTime: videoRef.current.duration, duration: 3, ease: 'power1.inOut' }, '<');
        }
      }
    }
  })

  return (
    <section className="post-card">
      <div className="animated-gradient-bg" />

      <div className="post-card-wrapper group hover:rotate-1 hover:scale-[1.02] transition duration-700">
        <img src="/pantheon_hero.webp" alt="Pantheon Campus" />

        <video 
          ref={videoRef}
          muted
          playsInline
          autoPlay
          preload="auto"
          src="/videos/pantheon-showcase.mp4"
        />

        <button className="group-hover:bg-purple-600 group-hover:text-white transition duration-700 bg-transparent border-2 border-purple-600 text-purple-600 px-6 py-3 rounded-lg font-semibold">
          Explore BIT Mesra
        </button>
      </div>
    </section>
  )
}

export default PostCard;
