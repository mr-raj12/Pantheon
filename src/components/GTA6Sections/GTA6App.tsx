'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import NavBar from './NavBar';
import Hero from './Hero';
import FirstVideo from './FirstVideo';
import TechEvents from './TechEvents';
import SecondVideo from './SecondVideo';
import Workshops from './Workshops';
import PostCard from './PostCard';
import Final from './Final';
import Outro from './Outro';
import GTA6Footer from './GTA6Footer';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const GTA6App = () => {
  useGSAP(() => {
    // Initialize GSAP animations here if needed
  });

  return (
    <main className="black-gradient-bg">
      <NavBar />
      <Hero />
      <FirstVideo />
      <TechEvents />
      <SecondVideo />
      <Workshops />
      <PostCard />
      <Final />
      <Outro />
      <GTA6Footer />
    </main>
  )
}

export default GTA6App;
