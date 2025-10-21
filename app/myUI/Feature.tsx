'use client'
import React, { useEffect, useRef, useState } from 'react';
import LandingPage from './LandingPage';
import Section1 from './sections/Section1';

import Header2 from '@/components/header2';
import ImgCarousel from '@/components/carousel';
import ParralaxImageEffect from './sections/ParralaxImageEffect';
import { Playfair_Display} from "next/font/google";


// 🎨 Import Fonts
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});
import Futures from './sections/futures';
import TextFlip from './sections/QandA';

import BackgroundL from '@/components/Bglines';
import HandGestureScroll2 from './Hand2';

// Define the type for visible sections
interface VisibleSections {
  section1?: boolean;
  section2?: boolean;
  section3?: boolean;
  section4?: boolean;
}

export default function F() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleSections, setVisibleSections] = useState<VisibleSections>({});
console.log(visibleSections)
  const section1Ref = useRef<HTMLElement>(null);
  const section2Ref = useRef<HTMLElement>(null);
  const section3Ref = useRef<HTMLElement>(null);
  const section4Ref = useRef<HTMLElement>(null);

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

  // Intersection Observer to detect when sections are visible
  useEffect(() => {
    const options = {
      threshold: 0.3, // Trigger when 30% of element is visible
      rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        setVisibleSections(prev => ({
          ...prev,
          [entry.target.id]: entry.isIntersecting
        }));
      });
    }, options);

    const sections = [section1Ref, section2Ref, section3Ref, section4Ref];
    sections.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      sections.forEach(ref => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <HandGestureScroll2/>
      {/* Fixed Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white z-50">
        <div
          className="h-full bg-black transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      {/* Spacer for top */}
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-[#EAE8E5] via-[#DCCDBB] to-[#B79E83]
">
        <Section1 />
      </div>

      {/* Section 1: Fade In */}
      <section
        ref={section1Ref}
        id="section1"
        className="min-h-screen flex items-center justify-center px-8 bg-white"
      >
        <LandingPage />
      </section>




      {/* Section 2: Slide From Sides */}
      <section
        ref={section2Ref}
        id="section2"
        className="min-h-screen flex items-center justify-center px-8 bg-white"
      >
        <Header2 />
      </section>


      {/* Section 2: Slide From Sides */}
      <section
        ref={section2Ref}
        id="section2"
        className="min-h-screen flex items-center justify-center px-8 bg-white"
      >
        <ParralaxImageEffect/>
      </section>
      {/* Section 3: Scale/Zoom */}
      <section
        ref={section3Ref}
        id="section3"
        className="min-h-screen flex items-center justify-center px-8 bg-white"
      >
        <ImgCarousel />
      </section>

      {/* Section 4: Stagger Animation */}
      <section
        ref={section4Ref}
        id="section4"
        className="min-h-screen  items-center justify-center px-8 bg-white "
      >
        <Futures/>
   
      </section>

      {/* Final Section */}
      <div className={` ${playfair.className}  min-h-screen flex items-center justify-center bg-white`} >
        <TextFlip/>
      </div>
     <div className={`${playfair.className} `}>
       <BackgroundL/>
     </div>
    </div>
  );
}