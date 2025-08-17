'use client';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Workshops = () => {
  useGSAP(() => {
    gsap.set('.workshops-life', { marginTop: '-80vh'});

    gsap.timeline({
      scrollTrigger: {
        trigger: '.workshops-life',
        start: 'top 80%',
        end: '10% center',
        scrub: 2,
      }
    }).to('.second-vd', { opacity: 0, duration: 1, ease: 'power1.inOut' });

    gsap.to('.workshops-life .img-box', {
      scrollTrigger: {
        trigger: '.workshops-life',
        start: 'top center',
        end: '80% center',
        scrub: 2
      }, 
      y: -200, 
      duration: 1, 
      ease: 'power1.inOut'
    })
  });

  return (
    <section className="workshops-life">
      <div className="flex flex-col gap-5 items-end img-box lg:1/2 ps-10 mt-96">
        <div className="workshop-1">
          <img src="/dev.webp" alt="Development Workshop" />
        </div>
        <div className="workshop-3">
          <img src="/Glimp1.jpg" alt="Workshop Glimpse" />
        </div>
      </div>

      <div className="lg:w-1/2 workshops-life-content">
        <div className="max-w-xl lg:ps-32 ps-10">
          <h1>Learning & Innovation</h1>
          <h2>Where cutting-edge technology meets hands-on learning experience.</h2>
          <p>Pantheon offers comprehensive workshops on Artificial Intelligence, Machine Learning, Internet of Things (IoT), Automation, and Embedded Systems. Led by industry experts and academic leaders, these sessions bridge the gap between theoretical knowledge and practical application.</p>
        </div>

        <div className="workshop-2">
          <img src="/team.webp" alt="Workshop Team" />
        </div>

        <p className="max-w-xl lg:ps-32 ps-10">More than just learning, these workshops prepare participants for the future of technology, equipping them with skills that matter in today's rapidly evolving tech landscape.</p>
      </div>
    </section>
  )
}

export default Workshops;
