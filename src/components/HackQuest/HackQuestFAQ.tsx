'use client';

import React, { useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface FAQItem {
  question: string;
  answer: string;
}

const HackQuestFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqData: FAQItem[] = [
    {
      question: "What is HackQuest?",
      answer: "HackQuest’25 is a 24-hour hackathon conducted as part of Pantheon, the annual techfest of BIT Mesra. It brings together participants from various colleges to ideate, innovate, and build impactful solutions to real-world problems."
    },
    {
      question: "When and where will HackQuest’25 take place?",
      answer: "HackQuest’25 will be held on 6th September 2025 at Seminar Hall 2 and Seminar Hall 3, BIT Mesra."
    },
    {
      question: "How long is the hackathon?",
      answer: "HackQuest runs for a continuous 24 hours, including coding, evaluations, and final presentations."
    },
    {
      question: "What is the team size limit?",
      answer: "Each team can have 3–4 members. Individual participation is not allowed."
    },
    {
      question: "Will accommodation and food be provided?",
      answer: "Yes. Accommodation will be provided in hostels for outstation participants. Food and snacks will be arranged by the organizing team, including dinner at the Institute Guest House (IGH)."
    },
    {
      question: "Is internet provided?",
      answer: "Yes, stable high-speed internet connectivity will be available throughout the event."
    },
    {
      question: "What is the event schedule?",
      answer: "The commencement ceremony begins at 10:00 AM, coding starts at 12:00 PM, with three evaluation rounds spaced 6–8 hours apart, followed by final judging, a guest speaker session, and prize distribution."
    },
    {
      question: "Who organizes HackQuest?",
      answer: "HackQuest is organized by the Hackathon Organizing Team of BIT Mesra, consisting of 20–25 members handling coordination, technical support, hospitality, and logistics."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useGSAP(() => {
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      // Animate FAQ items on scroll
      gsap.fromTo('.faq-item', 
        { 
          opacity: 0, 
          y: 30 
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.faq-container',
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );

      // Animate title
      gsap.fromTo('.faq-title', 
        { 
          opacity: 0, 
          scale: 0.8 
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.faq-container',
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    }
  }, []);

  return (
    <section id="faq" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 relative z-10">
      <div className="max-w-4xl mx-auto faq-container">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="faq-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-white">
            <span className="hidden sm:inline">FREQUENTLY ASKED QUESTIONS</span>
            <span className="sm:hidden">FAQ</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Got questions? We&apos;ve got answers. Find everything you need to know about HackQuest.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqData.map((faq, index) => (
            <div 
              key={index}
              className="faq-item p-4 sm:p-5 md:p-6 rounded-lg cursor-pointer transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: openIndex === index 
                  ? 'rgba(255, 189, 30, 0.1)' 
                  : 'rgba(255, 255, 255, 0.05)',
                border: `1px solid ${openIndex === index 
                  ? 'rgba(255, 189, 30, 0.3)' 
                  : 'rgba(255, 255, 255, 0.1)'}`,
                backdropFilter: 'blur(10px)'
              }}
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <h3 
                  className="faq-question text-base sm:text-lg md:text-xl font-semibold text-white pr-4 sm:pr-8"
                  style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                >
                  {faq.question}
                </h3>
                <div 
                  className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-45' : 'rotate-0'
                  }`}
                  style={{
                    background: openIndex === index 
                      ? 'linear-gradient(135deg, #ffbd1e 0%, #fe848f 100%)'
                      : 'rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <span className="text-white font-bold text-lg sm:text-xl">+</span>
                </div>
              </div>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 mt-3 sm:mt-4' : 'max-h-0'
                }`}
              >
                <div 
                  className="text-gray-300 leading-relaxed text-sm sm:text-base"
                  style={{ fontFamily: 'var(--hackquest-font-primary)' }}
                >
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div 
          className="mt-8 sm:mt-10 md:mt-12 p-4 sm:p-5 md:p-6 rounded-lg text-center"
          style={{
            background: 'rgba(30, 255, 189, 0.05)',
            border: '1px solid rgba(30, 255, 189, 0.2)'
          }}
        >
          <h4 
            className="text-lg sm:text-xl font-bold mb-2"
            style={{ 
              color: '#1effbd',
              fontFamily: 'var(--hackquest-font-primary)'
            }}
          >
            Still have questions?
          </h4>
          <p 
            className="text-gray-400 mb-3 sm:mb-4 text-sm sm:text-base"
            style={{ fontFamily: 'var(--hackquest-font-primary)' }}
          >
            Feel free to reach out to us for any additional queries.
          </p>
          <button 
            className="px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            style={{
              background: 'linear-gradient(135deg, #1effbd 0%, #00d4ff 100%)',
              color: '#000',
              fontFamily: 'var(--hackquest-font-primary)'
            }}
            onClick={() => window.open('mailto:team@pantheon25.com', '_blank')}
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default HackQuestFAQ;
