'use client';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Outro = () => {
  useGSAP(() => {
    gsap.set('.final-message', { marginTop: '-100vh', opacity: 0 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.final-message',
        start: 'top 30%',
        end: 'top 10%',
        scrub: true,
      }
    })

    tl.to('.final-content', { opacity: 0, duration: 1, ease: 'power1.inOut' })
    tl.to('.final-message', { opacity: 1, duration: 1, ease: 'power1.inOut' })
  })

  return (
    <section className="final-message">
      <div className="h-full col-center gap-10">
        <img src="/pantheon_logo_purple.png" alt="Pantheon Logo" className="md:w-72 w-52" />

        <div>
          <h3 className="gradient-title">
            September <br /> 5-7 <br /> 2025
          </h3>
        </div>

        <div className="flex-center gap-10">
          <div className="text-center">
            <p className="text-white text-xl font-bold">BIT Mesra</p>
            <p className="text-gray-400">Ranchi, Jharkhand</p>
          </div>
          <div className="text-center">
            <p className="text-purple-400 text-lg">Register Now</p>
            <p className="text-sm text-gray-400">pantheon.bitmesra.ac.in</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Outro;
