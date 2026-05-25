'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function MaterialSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const daylightOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle parallax shift of the material block
    gsap.fromTo(
      visualRef.current,
      { yPercent: 8 },
      {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );

    // Dynamic sweeping daylight angle on scroll
    gsap.fromTo(
      daylightOverlayRef.current,
      { opacity: 0.15, rotate: -15, scale: 0.9 },
      {
        opacity: 0.45,
        rotate: 15,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );

    // Restrained text content entrance
    gsap.fromTo(
      textRef.current?.children || [],
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power2.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      }
    );
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        backgroundColor: '#1E1C18', // Deep material charcoal/concrete tone
        width: '100vw',
        minHeight: '100vh',
        padding: '160px 80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        zIndex: 6,
      }}
    >
      {/* Blueprint grid lines overlay in dark */}
      <div className="bg-grid-dark" />

      <style dangerouslySetInnerHTML={{ __html: `
        .material-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 120px;
          align-items: center;
          max-width: 1600px;
          width: 100%;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        .material-visual-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          overflow: hidden;
          background-color: #0A0A0A;
          box-shadow: 0 40px 120px rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(245, 242, 236, 0.05);
        }
        .material-daylight-shadow {
          position: absolute;
          inset: -20%;
          background: radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.15) 0%, transparent 65%);
          mix-blend-mode: color-dodge;
          pointer-events: none;
          z-index: 3;
        }
        @media (max-width: 1024px) {
          .material-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
          .material-visual-wrapper {
            max-width: 500px;
            margin: 0 auto;
          }
        }
        @media (max-width: 768px) {
          .material-section-container {
            padding: 80px 30px !important;
          }
        }
      `}} />

      <div className="material-grid material-section-container">
        {/* Left Column: Macro Abstract Textures */}
        <div ref={visualRef} className="material-visual-wrapper">
          <Image
            src="/images/materials_texture.png"
            alt="Raw Material Tactility: Concrete, Teak, Kota Stone, Plaster"
            fill
            style={{
              objectFit: 'cover',
              filter: 'brightness(0.8) contrast(1.1)',
            }}
          />
          {/* Moving Daylight Shadow over materials */}
          <div ref={daylightOverlayRef} className="material-daylight-shadow" />
        </div>

        {/* Right Column: Narrative Editorial */}
        <div ref={textRef} style={{ color: '#F5F2EC' }}>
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
            Tactility & Atmosphere / 02
          </span>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3.8rem)',
              fontWeight: 300,
              lineHeight: 1.25,
              marginBottom: '40px',
              letterSpacing: '-0.015em',
            }}
          >
            An Honest Dialogue with Raw Matter
          </h2>
          <p
            className="font-sans"
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.9,
              color: 'var(--warm-stone)',
              fontWeight: 300,
              marginBottom: '30px',
              maxWidth: '520px',
            }}
          >
            We believe that space is felt before it is seen. The touch of a cool, sand-blasted stone floor under bare feet at dawn, the rich fragrance of warm oiled teakwood heated by Bengaluru sunlight, the soft texture of hand-floated plaster catching a passing shadow.
          </p>
          <p
            className="font-sans"
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.9,
              color: 'var(--warm-stone)',
              fontWeight: 300,
              maxWidth: '520px',
            }}
          >
            By working with local craftsmen, we elevate the raw integrity of masonry, woodcraft, and stonework, ensuring that each space tells a physical story that matures beautifully across generations.
          </p>
          
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '40px',
              marginTop: '50px',
              borderTop: '1px solid rgba(245, 242, 236, 0.08)',
              paddingTop: '45px',
              maxWidth: '520px',
            }}
          >
            <div>
              <span style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--warm-stone)', marginBottom: '8px' }}>
                Primary Palette
              </span>
              <span style={{ fontSize: '0.85rem', color: '#F5F2EC', fontWeight: 300 }}>
                Kota Stone &bull; Exposed Concrete
              </span>
            </div>
            <div>
              <span style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--warm-stone)', marginBottom: '8px' }}>
                Warm Accents
              </span>
              <span style={{ fontSize: '0.85rem', color: '#F5F2EC', fontWeight: 300 }}>
                Honavar Teak &bull; Lime Plaster
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
