'use client';

import { forwardRef, Ref } from 'react';

interface AboutSectionProps {
  hero2ContainerRef: Ref<HTMLDivElement>;
}

const AboutSection = forwardRef<HTMLDivElement, AboutSectionProps>(
  ({ hero2ContainerRef }, ref) => {
    return (
      <div
        ref={hero2ContainerRef}
        className="absolute inset-0 flex justify-center items-center h-screen opacity-0 invisible"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 200vh, rgba(255,214,135,0) 0, rgba(157,47,106,0.5) 90vh, rgba(157,47,106,0.8) 120vh, rgba(32,31,66,0) 150vh)',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        <div className="flex flex-col gap-6 text-left max-w-[900px] w-full [padding-left:40px!important] [padding-right:40px!important] md:px-12">
          <h3 className="font-extrabold leading-[1.1] text-[56px] md:text-[79px]">
            About
          </h3>
          <p className="leading-tight text-[24px] md:text-[36px]">
            Pantheon is the annual science and technology festival of Birla
            Institute of Technology, Mesra. It&apos;s a platform for students
            to showcase their technical skills and creativity through various
            events and workshops. The festival theme often revolves around{' '}
            Science and Technology for Societal Development.
          </p>
          
          <div className="mt-8">
            <a
              href="/gta6"
              className="inline-block bg-gradient-to-r from-[#ff6b9d] to-[#9d2f6a] text-white px-8 py-4 rounded-full text-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg"
            >
              Experience GTA6 Style ✨
            </a>
          </div>
        </div>
      </div>
    );
  }
);

AboutSection.displayName = 'AboutSection';

export default AboutSection;
