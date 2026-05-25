'use client';

import { useEffect, useState } from 'react';

import Logo from './Logo';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '30px 60px',
        mixBlendMode: 'difference',
        transition: 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
        opacity: 0,
        transform: 'translateY(-10px)',
        animation: 'navReveal 1.5s cubic-bezier(0.25, 1, 0.5, 1) 0.5s forwards',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes navReveal {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 768px) {
          .nav-container {
            padding: 20px 30px !important;
          }
          .nav-links {
            gap: 20px !important;
          }
        }
      `}} />
      
      <div 
        className="nav-container" 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          maxWidth: '1800px',
          margin: '0 auto',
        }}
      >
        {/* Minimalist text logo with brand stamp */}
        <a 
          href="#" 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.4rem',
            color: '#F5F2EC',
            textDecoration: 'none',
            letterSpacing: '0.15em',
            fontWeight: 300,
            textTransform: 'uppercase',
          }}
        >
          <Logo size={28} variant="minimal" color="#F5F2EC" />
          <span style={{ transform: 'translateY(1px)' }}>Navkatha</span>
        </a>

        {/* 3 Spaced out menu items */}
        <div 
          className="nav-links"
          style={{
            display: 'flex',
            gap: '50px',
          }}
        >
          {['Works', 'Studio', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                color: '#F5F2EC',
                textDecoration: 'none',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                position: 'relative',
                paddingBottom: '4px',
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
