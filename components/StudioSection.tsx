'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function StudioSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
    });

    tl.fromTo(
      sectionRef.current?.querySelectorAll('.studio-reveal') || [],
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out', stagger: 0.15 }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--cream)',
        width: '100vw',
        padding: '160px 80px',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      <div className="bg-grid" style={{ opacity: 0.3 }} />

      <style dangerouslySetInnerHTML={{ __html: `
        .studio-grid {
          display: grid;
          grid-template-columns: 0.6fr 1.4fr;
          gap: 100px;
          max-width: 1600px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        .studio-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 80px;
          border-top: 1px solid rgba(18, 17, 15, 0.08);
          padding-top: 60px;
        }
        .studio-stat-num {
          font-family: var(--font-serif);
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 300;
          color: var(--charcoal);
          line-height: 1;
          margin-bottom: 10px;
          display: block;
        }
        @media (max-width: 1024px) {
          .studio-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
        }
        @media (max-width: 768px) {
          .studio-section-container {
            padding: 80px 30px !important;
          }
          .studio-details-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }
      `}} />

      <div className="studio-grid studio-section-container">
        {/* Left Column: Big Vertical Founding Year */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span
              className="studio-reveal"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--concrete)',
                display: 'block',
                marginBottom: '20px',
              }}
            >
              About the Practice
            </span>
            <h2
              className="studio-reveal font-serif"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 5.5rem)',
                fontWeight: 300,
                color: 'var(--charcoal)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
              }}
            >
              The Practice
            </h2>
          </div>
          
          <div
            className="studio-reveal font-serif"
            style={{
              fontSize: '1.8rem',
              fontWeight: 300,
              color: 'var(--concrete)',
              marginTop: '60px',
              borderLeft: '2px solid var(--charcoal)',
              paddingLeft: '20px',
              opacity: 0.8,
            }}
          >
            Est. 2016 <br />
            Bengaluru, India
          </div>
        </div>

        {/* Right Column: Spatial Narrative & Editorial Statistics */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <p
            className="studio-reveal font-sans"
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.45rem)',
              lineHeight: 1.75,
              color: 'var(--charcoal)',
              fontWeight: 300,
              marginBottom: '40px',
            }}
          >
            Navkatha is a contemporary architectural studio built upon the premise that spaces shape emotions. Our team of architects, designers, and local stone-masons collaborate to design residential, cultural, and environmental structures that breathe with the earth.
          </p>

          <p
            className="studio-reveal font-sans"
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.85,
              color: 'rgba(18, 17, 15, 0.7)',
              fontWeight: 300,
              maxWidth: '780px',
            }}
          >
            We steer clear of rapid, disposable trends. Our architectural style is quiet, restrained, and timeless. By integrating regional wisdom, passive cooling, rainwater elements, and site-first planning, we deliver luxury that is gentle, calm, and atmospheric.
          </p>

          {/* Editorial metrics grid */}
          <div className="studio-details-grid">
            <div className="studio-reveal">
              <span className="studio-stat-num">32+</span>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--concrete)', display: 'block', marginBottom: '8px' }}>
                Completed Works
              </span>
              <span style={{ fontSize: '0.85rem', color: 'rgba(18, 17, 15, 0.75)', fontWeight: 300 }}>
                From private modern pavillons to sensitive green community spaces.
              </span>
            </div>

            <div className="studio-reveal">
              <span className="studio-stat-num">45+</span>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--concrete)', display: 'block', marginBottom: '8px' }}>
                Collaborating Craftsmen
              </span>
              <span style={{ fontSize: '0.85rem', color: 'rgba(18, 17, 15, 0.75)', fontWeight: 300 }}>
                Preserving local regional craft and material intelligence.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
