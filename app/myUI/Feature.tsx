'use client'
import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import LandingPage from './LandingPage';
import Section1 from './sections/Section1';

import Header2 from '@/components/header2';
import ImgCarousel from '@/components/carousel';
import Gallery from '@/components/gallery';
import SiteMenu from '@/components/menu';
import ParralaxImageEffect from './sections/ParralaxImageEffect';
import { playfair } from "@/app/fonts";
import Futures from './sections/futures';
import TextFlip from './sections/QandA';

import BackgroundL from '@/components/Bglines';
import HandGestureScroll2 from './Hand2';

const sectionStyle = "flex items-center justify-center px-6 md:px-8 bg-white";

export default function F() {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrolled = (window.scrollY / documentHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // Visitors who asked their device for less movement get less movement.
    <MotionConfig reducedMotion="user">
    <div id="top" className="min-h-screen bg-white">
      <HandGestureScroll2/>
      {/* Fixed Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white z-50">
        <div
          className="h-full bg-black transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <SiteMenu />
      {/* Opening */}
      <div className="min-h-screen pt-16 flex items-center justify-center bg-gradient-to-br from-[#EAE8E5] via-[#DCCDBB] to-[#B79E83]">
        <Section1 />
      </div>

      <section id="about" className={`min-h-screen ${sectionStyle}`}>
        <LandingPage />
      </section>

      <section id="inspiration" className={`md:min-h-screen ${sectionStyle}`}>
        <Header2 />
      </section>

      <section id="process" className={`min-h-screen ${sectionStyle}`}>
        <ParralaxImageEffect/>
      </section>

      <section id="pieces" className={`min-h-screen ${sectionStyle}`}>
        <ImgCarousel />
      </section>

      <section id="gallery" className={`min-h-screen ${sectionStyle}`}>
        <Gallery />
      </section>

      <section id="plans" className="px-6 md:px-8 bg-white">
        <Futures/>
      </section>

      <section id="questions" className={`${playfair.className} md:min-h-screen py-20 ${sectionStyle}`}>
        <TextFlip/>
      </section>

      <section id="order" className={playfair.className}>
        <BackgroundL/>
      </section>
    </div>
    </MotionConfig>
  );
}
