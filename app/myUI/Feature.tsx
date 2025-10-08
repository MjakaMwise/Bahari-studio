'use client'
import React, { useEffect, useRef, useState } from 'react';
import LandingPage from './LandingPage';
import Section1 from './sections/Section1';
import Inspo from './sections/Inspiration';
import Header from '@/components/header';
import Section2 from './sections/Section2';
import Header2 from '@/components/header2';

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
        <Section1/>
      </div>

      {/* Section 1: Fade In */}
      <section 
        ref={section1Ref}
        id="section1"
        className="min-h-screen flex items-center justify-center px-8 bg-white"
      >
      <LandingPage/>
      </section>




      {/* Section 2: Slide From Sides */}
      <section 
        ref={section2Ref}
        id="section2"
        className="min-h-screen flex items-center justify-center px-8 bg-white"
      >
 <Header2/>
      </section>


  {/* Section 2: Slide From Sides */}
      <section 
        ref={section2Ref}
        id="section2"
        className="min-h-screen flex items-center justify-center px-8 bg-white"
      >
<Section2/>
      </section>


      {/* Section 3: Scale/Zoom */}
      <section 
        ref={section3Ref}
        id="section3"
        className="min-h-screen flex items-center justify-center px-8"
      >
        <div className="text-center max-w-2xl">
          <div className="text-cyan-400 text-sm font-bold mb-4">PATTERN 3: SCALE</div>
          <div 
            className={`transition-all duration-1000 ${
              visibleSections.section3 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-50'
            }`}
          >
            <div className="bg-gradient-to-br from-cyan-500 to-blue-600 w-48 h-48 mx-auto rounded-lg mb-8 flex items-center justify-center">
              <span className="text-6xl">🎨</span>
            </div>
            <h2 className="text-5xl font-bold mb-6">Zoom Effect</h2>
            <p className="text-xl text-slate-300">
              This element scales up from 50% to 100% size as it enters view
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Stagger Animation */}
      <section 
        ref={section4Ref}
        id="section4"
        className="min-h-screen flex items-center justify-center px-8 bg-slate-800"
      >
        <div className="max-w-3xl">
          <div className="text-center mb-12">
            <div className="text-cyan-400 text-sm font-bold mb-4">PATTERN 4: STAGGER</div>
            <h2 className="text-5xl font-bold mb-6">Staggered Animations</h2>
            <p className="text-xl text-slate-300 mb-8">
              Multiple elements animate in sequence with delays
            </p>
          </div>
          
          <div className="space-y-4">
            {[1, 2, 3, 4].map((num) => (
              <div 
                key={num}
                className={`bg-slate-700 p-6 rounded-lg transition-all duration-700 ${
                  visibleSections.section4 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-12'
                }`}
                style={{ transitionDelay: `${num * 150}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-bold text-cyan-400">{num}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Step {num}</h3>
                    <p className="text-slate-400">Each item appears one after another</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Section */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="text-center">
          <h2 className="text-5xl font-bold mb-4">That's How It Works!</h2>
          <p className="text-xl text-slate-400 mb-8">Now we can build your Bahari Studio site</p>
          <div className="text-sm text-slate-500 font-mono">
            Scroll back up to see the animations again ↑
          </div>
        </div>
      </div>
    </div>
  );
}