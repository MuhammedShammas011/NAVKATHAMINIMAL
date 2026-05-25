'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ManifestoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textLeftRef = useRef<HTMLHeadingElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      textLeftRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' }
    );

    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.8, ease: 'power2.out' },
      '-=1.2'
    );

    tl.fromTo(
      textRightRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
      '-=1.0'
    );
  }, []);

  return (
    <section
      ref={containerRef}
      id="studio"
      style={{
        position: 'relative',
        width: '100vw',
        minHeight: '100vh',
        backgroundColor: 'var(--cream)',
        padding: '160px 80px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Structural floor plan line details */}
      <div className="bg-grid" style={{ opacity: 0.3 }} />

      <style dangerouslySetInnerHTML={{ __html: `
        .manifesto-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 120px;
          max-width: 1600px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        @media (max-width: 1024px) {
          .manifesto-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }
        @media (max-width: 768px) {
          .manifesto-section {
            padding: 80px 30px !important;
          }
        }
      `}} />

      <div className="manifesto-grid">
        {/* Left Side: Massive Editorial Statement */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--concrete)',
              marginBottom: '40px',
              display: 'block',
            }}
          >
            The Manifesto / 01
          </span>
          <h2
            ref={textLeftRef}
            className="font-serif"
            style={{
              fontSize: 'clamp(2rem, 4vw, 4.2rem)',
              fontWeight: 300,
              lineHeight: 1.25,
              color: 'var(--charcoal)',
              letterSpacing: '-0.01em',
            }}
          >
            We design spatial journeys that respond to local wind, light, and silence &mdash; grounding contemporary Indian architecture in quiet luxury.
          </h2>
        </div>

        {/* Right Side: Philosophy & Floor Plan details */}
        <div 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'flex-end',
            paddingBottom: '20px',
            position: 'relative'
          }}
        >
          {/* Asymmetrical floor plan inspired divider */}
          <div
            ref={lineRef}
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: 'var(--charcoal)',
              opacity: 0.15,
              marginBottom: '50px',
              transformOrigin: 'left',
            }}
          />

          <div
            ref={textRightRef}
            style={{
              maxWidth: '460px',
            }}
          >
            <p
              className="font-sans"
              style={{
                fontSize: '1rem',
                lineHeight: 1.8,
                color: 'rgba(18, 17, 15, 0.75)',
                fontWeight: 300,
                marginBottom: '30px',
              }}
            >
              Every home, atelier, or garden structure we create begins with the atmosphere of the site. We listen to the whispers of the Bengaluru terrain, charting the diagonal path of sunlight and the natural rhythm of ventilation.
            </p>
            <p
              className="font-sans"
              style={{
                fontSize: '1rem',
                lineHeight: 1.8,
                color: 'rgba(18, 17, 15, 0.75)',
                fontWeight: 300,
              }}
            >
              We celebrate materials in their purest states &mdash; raw brushed concrete, rich regional teakwood, cool Kota stone, and soft hand-floated lime plaster. Our spatial expressions are built to age gracefully, acquiring natural patina over lifetimes.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative technical architectural code tag */}
      <div
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '80px',
          opacity: 0.2,
          fontFamily: 'var(--font-sans)',
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          display: 'flex',
          gap: '20px',
        }}
      >
        <span>SEC_02 // PLAN_REF: 402B</span>
        <span>LAT_12.9716° N // LON_77.5946° E</span>
      </div>
    </section>
  );
}
