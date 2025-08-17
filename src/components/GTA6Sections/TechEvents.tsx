'use client';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const TechEvents = () => {
  useGSAP(() => {
    gsap.set('.tech-events', { marginTop: '-80vh' });

    gsap.timeline({
      scrollTrigger: {
        trigger: '.tech-events',
        start: 'top 90%',
        end: '10% center',
        scrub: 2,
      }
    }).to('.first-vd', { opacity: 0, duration: 1, ease: 'power1.inOut' });

    gsap.to('.tech-events .img-box', {
      scrollTrigger: {
        trigger: '.tech-events',
        start: 'top center',
        end: '80% center',
        scrub: 2
      }, 
      y: -300, 
      duration: 1, 
      ease: 'power1.inOut'
    })
  }) 

  return (
    <section className="tech-events">
      <div className="max-w-lg tech-events-content">
        <h1>Technical Excellence</h1>
        <h2>Where innovation meets competition in the heart of technology.</h2>
        <p>Pantheon brings together the brightest minds from across India to compete in challenging technical contests. From coding challenges to robotics, circuit designing to AI workshops, it's where theoretical knowledge meets real-world application and creativity flourishes.</p>

        <div className="events-2">
          <img src="/events.jpg" alt="Technical Events" />
        </div>
      </div>

      <div className="space-y-5 mt-96 img-box">
        <div className="hackathon-1">
          <img src="/hackathon.jpeg" alt="Hackathon" />
        </div>
        <div className="gallery-3">
          <img src="/gallery.webp" alt="Tech Gallery" />
        </div>
      </div>
    </section>
  )
}

export default TechEvents;
