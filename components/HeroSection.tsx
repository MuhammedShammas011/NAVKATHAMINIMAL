'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import Logo from './Logo';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // Parallax on mouse movement
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const xOffset = (clientX - innerWidth / 2) / (innerWidth / 2);
      const yOffset = (clientY - innerHeight / 2) / (innerHeight / 2);

      // Smooth parallax using GSAP
      gsap.to(imageRef.current, {
        x: xOffset * -15,
        y: yOffset * -15,
        duration: 2.5,
        ease: 'power2.out',
      });

      gsap.to(textRef.current, {
        x: xOffset * 10,
        y: yOffset * 10,
        duration: 2.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Entry animations
    const tl = gsap.timeline();

    // Draw the grid lines
    const lines = linesRef.current ? linesRef.current.querySelectorAll('line') : null;
    if (lines && lines.length > 0) {
      tl.fromTo(
        lines,
        { strokeDashoffset: 1000 },
        { strokeDashoffset: 0, duration: 2.5, ease: 'power3.out', stagger: 0.2 }
      );
    }

    // Fade and scale image in
    tl.fromTo(
      imageRef.current,
      { opacity: 0, scale: 1.08 },
      { opacity: 0.75, scale: 1, duration: 3, ease: 'power2.out' },
      '-=2'
    );

    // Text reveals
    tl.fromTo(
      '.hero-reveal-text',
      { y: '100%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 1.8, ease: 'power3.out', stagger: 0.15 },
      '-=1.8'
    );

    tl.fromTo(
      '.hero-fade-in',
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' },
      '-=0.8'
    );

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        backgroundColor: '#0D0C0A', // Deep dark concrete base
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background Image Container */}
      <div
        ref={imageRef}
        style={{
          position: 'absolute',
          width: '110%',
          height: '110%',
          opacity: 0,
        }}
      >
        <Image
          src="/images/hero_bg.png"
          alt="Navkatha Architectural Space"
          fill
          priority
          style={{
            objectFit: 'cover',
            filter: 'brightness(0.65) contrast(1.15)',
          }}
        />
      </div>

      {/* Grid Lines SVG Overlay */}
      <svg
        ref={linesRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      >
        {/* Horizontal thin structural line */}
        <line
          x1="0"
          y1="35%"
          x2="100%"
          y2="35%"
          stroke="rgba(245, 242, 236, 0.08)"
          strokeWidth="1"
          strokeDasharray="5 5"
          style={{ strokeDasharray: 1000, strokeDashoffset: 1000 }}
        />
        {/* Vertical thin structural lines */}
        <line
          x1="20%"
          y1="0"
          x2="20%"
          y2="100%"
          stroke="rgba(245, 242, 236, 0.05)"
          strokeWidth="1"
          style={{ strokeDasharray: 1000, strokeDashoffset: 1000 }}
        />
        <line
          x1="80%"
          y1="0"
          x2="80%"
          y2="100%"
          stroke="rgba(245, 242, 236, 0.05)"
          strokeWidth="1"
          style={{ strokeDasharray: 1000, strokeDashoffset: 1000 }}
        />
      </svg>

      {/* Moving daylight / warm shadows */}
      <div className="daylight-shadow" />

      {/* Central Typographic Composition */}
      <div
        ref={textRef}
        style={{
          position: 'relative',
          zIndex: 5,
          textAlign: 'center',
          color: '#F5F2EC',
          padding: '0 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <div style={{ overflow: 'hidden', paddingBottom: '5px' }}>
          <div
            className="hero-reveal-text"
            style={{
              opacity: 0,
              display: 'inline-block',
              filter: 'drop-shadow(0 15px 35px rgba(0, 0, 0, 0.4))'
            }}
          >
          </div>
        </div>

        <div style={{ overflow: 'hidden', paddingBottom: '10px' }}>
          <h1
            className="hero-reveal-text font-serif"
            style={{
              fontSize: 'clamp(3rem, 7vw, 7.5rem)',
              fontWeight: 300,
              letterSpacing: '0.08em',
              lineHeight: 1.1,
              textTransform: 'uppercase',
              color: '#F5F2EC',
              opacity: 0,
            }}
          >
            Space as Narrative
          </h1>
        </div>

        <div style={{ overflow: 'hidden', marginTop: '5px' }}>
          <p
            className="hero-reveal-text font-sans"
            style={{
              fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)',
              fontWeight: 300,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--warm-stone)',
              opacity: 0,
            }}
          >
            Navkatha Studio &bull; Bengaluru
          </p>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div
        className="hero-fade-in"
        style={{
          position: 'absolute',
          bottom: '50px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 5,
          opacity: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '15px',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.65rem',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--warm-stone)',
          }}
        >
          Scroll to enter
        </span>
        <div
          style={{
            width: '1px',
            height: '40px',
            backgroundColor: 'rgba(245, 242, 236, 0.2)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '50%',
              backgroundColor: '#F5F2EC',
              animation: 'scrollIndicator 2s cubic-bezier(0.25, 1, 0.5, 1) infinite',
            }}
          />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes scrollIndicator {
          0% {
            transform: translateY(-100%);
          }
          50% {
            transform: translateY(100%);
          }
          100% {
            transform: translateY(100%);
          }
        }
      `}} />
    </section>
  );
}
