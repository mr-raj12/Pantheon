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
          <img src="/images/lucia-1.webp" />
        </div>
        <div className="lucia-3">
          <img src="/images/lucia-3.webp" />
        </div>
      </div>

      <div className="lg:w-1/2 lucia-life-content">
        <div className="max-w-xl lg:ps-32 ps-10">
          <h1>PRIYA SHARMA</h1>
          <h2>AI researcher and robotics engineer leading innovation at Pantheon 2025.</h2>
          <p>From machine learning breakthroughs to revolutionary robotics, Priya has been pushing the boundaries of artificial intelligence since her first semester. With expertise in neural networks, computer vision, and autonomous systems, she's ready to showcase the future at Pantheon 2025.</p>
        </div>

        <div className="lucia-2">
          <img src="/images/lucia-2.webp" />
        </div>

        <p className="max-w-xl lg:ps-32 ps-10">More than anything, Priya wants to create AI that makes a real difference in people's lives. Instead of just studying algorithms, she's building intelligent systems that solve real-world problems at BIT Mesra.</p>
      </div>
    </section>
  )
}

export default Lucia