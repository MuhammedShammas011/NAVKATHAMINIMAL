'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import TransitionSection from '@/components/TransitionSection';
import ManifestoSection from '@/components/ManifestoSection';
import ProjectsSection from '@/components/ProjectsSection';
import MaterialSection from '@/components/MaterialSection';
import StudioSection from '@/components/StudioSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scrolling
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom premium slow deceleration
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });

    // Synchronize Lenis scroll with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <main style={{ position: 'relative', width: '100vw', overflowX: 'hidden' }}>
      {/* Dynamic grain texture overlay for cinematic material feeling */}
      <div className="grain-overlay" />

      {/* FLOATING HEADER NAVIGATION */}
      <Navigation />

      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. SPATIAL TRANSITION SECTION (WALL SLIDES) */}
      <TransitionSection />

      {/* 3. MANIFESTO / PHILOSOPHY SECTION */}
      <ManifestoSection />

      {/* 4. FEATURED PROJECTS SECTION (DYNAMIC LAYOUT MASK) */}
      <ProjectsSection />

      {/* 5. MATERIAL / ATMOSPHERE SECTION */}
      <MaterialSection />

      {/* 6. STUDIO PRACTICE & METRICS */}
      <StudioSection />

      {/* 7. CONTACT & SPACIOUS FOOTER */}
      <ContactSection />
    </main>
  );
}
