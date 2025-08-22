import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Lucia = () => {
  useGSAP(() => {
    gsap.set('.lucia-life', { marginTop: '-80vh'});

    gsap.timeline({
      scrollTrigger: {
        trigger: '.lucia-life',
        start: 'top 80%',
        end: '10% center',
        scrub: 2,
      }
    }).to('.second-vd', { opacity: 0, duration: 1, ease: 'power1.inOut' });

    gsap.to('.lucia-life .img-box', {
      scrollTrigger: {
        trigger: '.lucia-life',
        start: 'top center',
        end: '80% center',
        scrub: 2
      }, y: -200, duration: 1, ease: 'power1.inOut'
    }, '<')
  });

  return (
    <section className="lucia-life">
      <div className="flex flex-col gap-5 items-end img-box lg:1/2 ps-10 mt-96">
        <div className="lucia-1">
          <img src="/hero-sec-img/Copy of DSC_1826.jpg" />
        </div>
        <div className="lucia-3">
          <img src="/images/a3.jpg" />
        </div>
      </div>

      <div className="lg:w-1/2 lucia-life-content">
        <div className="max-w-xl lg:ps-32 ps-10">
          <h1>ALANKRITA BHARALI</h1>
          <h2>Cultural Head and talented violinist bringing harmony to Pantheon 2025.</h2>
          <p>From orchestral performances to cultural event management, Alankrita has been creating beautiful melodies and memorable experiences since her first semester. With expertise in music, event coordination, and creative arts, she's ready to make Pantheon 2025 unforgettable.</p>
        </div>

        <div className="lucia-2">
          <img src="/images/a2.jpg" />
        </div>

        <p className="max-w-xl lg:ps-32 ps-10">More than anything, Alankrita wants to create cultural experiences that bring people together through the power of music and art. Instead of just organizing events, she's crafting magical moments that celebrate creativity at BIT Mesra.</p>
      </div>
    </section>
  )
}

export default Lucia