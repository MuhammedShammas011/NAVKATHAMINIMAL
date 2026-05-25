'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Logo from './Logo';

export default function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      containerRef.current?.querySelectorAll('.contact-reveal') || [],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      }
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for beginning a conversation. Our team will reach out to you shortly.');
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      style={{
        backgroundColor: '#0D0C0A', // Dark charcoal atmospheric end
        width: '100vw',
        padding: '160px 80px 80px',
        position: 'relative',
        zIndex: 6,
        overflow: 'hidden',
        color: '#F5F2EC',
      }}
    >
      {/* Blueprint grid lines overlay in dark */}
      <div className="bg-grid-dark" />

      <style dangerouslySetInnerHTML={{ __html: `
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 120px;
          max-width: 1600px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 30px;
          width: 100%;
          max-width: 500px;
        }
        .contact-input-group {
          position: relative;
          width: 100%;
        }
        .contact-input {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(245, 242, 236, 0.15);
          color: #F5F2EC;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          padding: 12px 0;
          outline: none;
          transition: border-color 0.4s ease;
        }
        .contact-input:focus {
          border-bottom-color: #F5F2EC;
        }
        .contact-label {
          position: absolute;
          left: 0;
          top: 12px;
          color: var(--concrete);
          font-family: var(--font-sans);
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          pointer-events: none;
          transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .contact-input:focus + .contact-label,
        .contact-input:not(:placeholder-shown) + .contact-label {
          top: -12px;
          font-size: 0.65rem;
          color: var(--warm-stone);
        }
        .contact-button {
          align-self: flex-start;
          background: transparent;
          border: 1px solid rgba(245, 242, 236, 0.3);
          color: #F5F2EC;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          padding: 16px 32px;
          cursor: pointer;
          transition: all 0.6s cubic-bezier(0.25, 1, 0.5, 1);
          margin-top: 20px;
        }
        .contact-button:hover {
          background: #F5F2EC;
          color: #12110F;
          border-color: #F5F2EC;
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 140px;
          border-top: 1px solid rgba(245, 242, 236, 0.08);
          padding-top: 40px;
          max-width: 1600px;
          margin-left: auto;
          margin-right: auto;
          position: relative;
          z-index: 2;
        }
        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
          .contact-form {
            max-width: 100%;
          }
        }
        @media (max-width: 768px) {
          .contact-section-container {
            padding: 80px 30px 40px !important;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 30px;
            align-items: flex-start;
            margin-top: 80px;
          }
        }
      `}} />

      <div className="contact-grid contact-section-container">
        {/* Left Column: CTA Editorial Header */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span
            className="contact-reveal"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--warm-stone)',
              display: 'block',
              marginBottom: '20px',
            }}
          >
            Inquiries
          </span>
          <h2
            className="contact-reveal font-serif"
            style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 4.5rem)',
              fontWeight: 300,
              lineHeight: 1.2,
              marginBottom: '30px',
              letterSpacing: '-0.02em',
            }}
          >
            Begin a <br />Conversation
          </h2>
          <p
            className="contact-reveal font-sans"
            style={{
              fontSize: '1rem',
              lineHeight: 1.8,
              color: 'var(--warm-stone)',
              fontWeight: 300,
              maxWidth: '460px',
              marginBottom: '40px',
            }}
          >
            Whether you want to build a private estate, a boutique hospitality project, or want to conceptualize a spatial design, we invite you to share your vision with us.
          </p>

          <div className="contact-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--concrete)' }}>
              Direct Inquiries
            </span>
            <a
              href="mailto:studio@navkatha.com"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
                color: '#F5F2EC',
                textDecoration: 'none',
                fontWeight: 300,
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              studio@navkatha.com
            </a>
          </div>
        </div>

        {/* Right Column: Premium Contact Form */}
        <div className="contact-reveal" style={{ display: 'flex', alignItems: 'center' }}>
          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-input-group">
              <input type="text" className="contact-input" placeholder=" " required />
              <label className="contact-label">Name</label>
            </div>
            
            <div className="contact-input-group">
              <input type="email" className="contact-input" placeholder=" " required />
              <label className="contact-label">Email</label>
            </div>

            <div className="contact-input-group">
              <input type="text" className="contact-input" placeholder=" " required />
              <label className="contact-label">Location / Site Details</label>
            </div>

            <div className="contact-input-group">
              <input type="text" className="contact-input" placeholder=" " required />
              <label className="contact-label">A brief note on your vision</label>
            </div>

            <button type="submit" className="contact-button">
              Initiate Dialogue
            </button>
          </form>
        </div>
      </div>

      {/* Spacious Footer */}
      <div className="footer-bottom">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Logo size={36} variant="minimal" color="#F5F2EC" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', letterSpacing: '0.15em', textTransform: 'uppercase', lineHeight: 1 }}>
              Navkatha
            </span>
            <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'var(--concrete)' }}>
              Contemporary Architecture Studio &bull; Bengaluru
            </span>
          </div>
        </div>

        {/* Social Links */}
        <div style={{ display: 'flex', gap: '40px' }}>
          {['Instagram', 'LinkedIn', 'Pinterest'].map((social) => (
            <a
              key={social}
              href="#"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                color: '#F5F2EC',
                textDecoration: 'none',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                opacity: 0.6,
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.6')}
            >
              {social}
            </a>
          ))}
        </div>

        <div>
          <span style={{ fontSize: '0.7rem', color: 'var(--concrete)', fontFamily: 'var(--font-sans)', letterSpacing: '0.05em' }}>
            &copy; {new Date().getFullYear()} Navkatha Studio. All rights reserved.
          </span>
        </div>
      </div>
    </section>
  );
}
