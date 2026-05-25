'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function TransitionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    // Pinning the section while sliding the walls apart
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1.5,
        anticipatePin: 1,
      },
    });

    tl.to(leftPanelRef.current, {
      xPercent: -100,
      ease: 'power2.inOut',
    }, 0);

    tl.to(rightPanelRef.current, {
      xPercent: 100,
      ease: 'power2.inOut',
    }, 0);

    tl.fromTo(
      contentRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, ease: 'power2.out' },
      0.2
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        backgroundColor: '#0D0C0A', // Dark container behind the panels
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background Central Reveal Content */}
      <div
        ref={contentRef}
        style={{
          position: 'absolute',
          zIndex: 1,
          textAlign: 'center',
          maxWidth: '800px',
          padding: '0 40px',
          color: '#F5F2EC',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--warm-stone)',
            display: 'block',
            marginBottom: '30px',
          }}
        >
          Philosophy
        </span>
        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(1.8rem, 3.5vw, 3.2rem)',
            fontWeight: 300,
            lineHeight: 1.4,
            letterSpacing: '0.02em',
            color: '#F5F2EC',
          }}
        >
          &ldquo;Architecture is not merely structural form; it is a canvas of light, silence, and shadow.&rdquo;
        </h2>
        <div
          style={{
            width: '60px',
            height: '1px',
            backgroundColor: 'var(--warm-stone)',
            margin: '40px auto 0',
          }}
        />
      </div>

      {/* Sliding Concrete Walls */}
      {/* Left Wall Panel */}
      <div
        ref={leftPanelRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '50.5%',
          height: '100%',
          backgroundColor: '#1E1C18', // Warm concrete grey-dark
          zIndex: 5,
          borderRight: '1px solid rgba(245, 242, 236, 0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingRight: '10%',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', opacity: 0.15 }}>
          <div style={{ width: '40px', height: '1px', backgroundColor: '#F5F2EC', marginBottom: '10px' }} />
          <span style={{ color: '#F5F2EC', fontFamily: 'var(--font-sans)', fontSize: '0.65rem', letterSpacing: '0.2em' }}>
            PORTAL 01_L
          </span>
        </div>
      </div>

      {/* Right Wall Panel */}
      <div
        ref={rightPanelRef}
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50.5%',
          height: '100%',
          backgroundColor: '#1E1C18',
          zIndex: 5,
          borderLeft: '1px solid rgba(245, 242, 236, 0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingLeft: '10%',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', opacity: 0.15 }}>
          <div style={{ width: '40px', height: '1px', backgroundColor: '#F5F2EC', marginBottom: '10px' }} />
          <span style={{ color: '#F5F2EC', fontFamily: 'var(--font-sans)', fontSize: '0.65rem', letterSpacing: '0.2em' }}>
            PORTAL 01_R
          </span>
        </div>
      </div>
    </section>
  );
}
