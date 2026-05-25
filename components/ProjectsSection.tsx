'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  image: string;
  size: string;
}

const projects: Project[] = [
  {
    id: 'whitefield',
    number: '01',
    title: 'The Whitefield Residence',
    subtitle: 'Brutalist Pavilions & Earthy Interiors',
    location: 'Bengaluru East',
    description: 'An introverted series of exposed concrete pavilions arranged around ancestral trees, framing quiet light and cross ventilation.',
    image: '/images/project_whitefield.png',
    size: '12,500 sq ft',
  },
  {
    id: 'indiranagar',
    number: '02',
    title: 'The Indiranagar Atelier',
    subtitle: 'A Workspace of Wood & Concrete Tactility',
    location: 'Central Bengaluru',
    description: 'A multi-level creative sanctuary that balances rough board-formed concrete walls with hand-finished regional teak wood surfaces.',
    image: '/images/project_indiranagar.png',
    size: '6,200 sq ft',
  },
  {
    id: 'hebbal',
    number: '03',
    title: 'The Hebbal Garden House',
    subtitle: 'Lush Courtyards & Reflective Waterscapes',
    location: 'Bengaluru North',
    description: 'A minimalist single-storey villa seamlessly integrated into tropical landscape, wrapped in a peaceful Kota stone reflecting pool.',
    image: '/images/project_hebbal.png',
    size: '8,800 sq ft',
  },
];

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    itemsRef.current.forEach((item, index) => {
      if (!item) return;

      const imageContainer = item.querySelector('.project-image-container');
      const image = item.querySelector('.project-image');
      const textElements = item.querySelectorAll('.project-animate');

      // 1. Mask reveal using clip-path: inset(100% 0 0 0) to inset(0% 0 0 0)
      gsap.fromTo(
        imageContainer,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.8,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // 2. Parallax scale on the image as we scroll through
      gsap.fromTo(
        image,
        { scale: 1.15, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 0,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // 3. Staggered fade in of the project meta text
      gsap.fromTo(
        textElements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power2.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: item,
            start: 'top 70%',
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={containerRef}
      id="works"
      style={{
        backgroundColor: 'var(--cream)',
        width: '100vw',
        padding: '160px 0',
        position: 'relative',
        zIndex: 5,
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        .projects-heading {
          padding: 0 80px;
          margin-bottom: 100px;
          max-width: 1600px;
          margin-left: auto;
          margin-right: auto;
        }
        .project-item {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 80px;
          align-items: center;
          max-width: 1600px;
          margin: 0 auto 180px;
          padding: 0 80px;
        }
        .project-item:nth-child(even) {
          grid-template-columns: 0.9fr 1.1fr;
        }
        .project-item:nth-child(even) .project-info {
          grid-column: 1;
          grid-row: 1;
        }
        .project-item:nth-child(even) .project-visual {
          grid-column: 2;
          grid-row: 1;
        }
        .project-image-container {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background-color: #12110F;
          box-shadow: var(--shadow-ambient);
        }
        .project-image {
          object-fit: cover;
          transition: transform 1.8s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .project-image-container:hover .project-image {
          transform: scale(1.04) !important;
        }
        @media (max-width: 1024px) {
          .project-item, .project-item:nth-child(even) {
            grid-template-columns: 1fr !important;
            gap: 40px;
            margin-bottom: 120px;
          }
          .project-item:nth-child(even) .project-info {
            grid-column: auto;
            grid-row: auto;
          }
          .project-item:nth-child(even) .project-visual {
            grid-column: auto;
            grid-row: auto;
          }
        }
        @media (max-width: 768px) {
          .projects-heading {
            padding: 0 30px !important;
          }
          .project-item {
            padding: 0 30px !important;
          }
        }
      `}} />

      {/* Grid line background overlay */}
      <div className="bg-grid" style={{ opacity: 0.2 }} />

      {/* Big Elegant Title */}
      <div className="projects-heading">
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--concrete)',
            display: 'block',
            marginBottom: '15px',
          }}
        >
          Selected Portfolio
        </span>
        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
            fontWeight: 300,
            color: 'var(--charcoal)',
            letterSpacing: '-0.02em',
          }}
        >
          Featured Environments
        </h2>
        <div style={{ width: '100px', height: '1px', backgroundColor: 'var(--charcoal)', marginTop: '30px', opacity: 0.2 }} />
      </div>

      {/* Projects List */}
      <div>
        {projects.map((project, index) => (
          <div
            key={project.id}
            ref={(el) => {
              itemsRef.current[index] = el;
            }}
            className="project-item"
          >
            {/* Visual Column */}
            <div className="project-visual">
              <div className="project-image-container">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="project-image"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  priority={index === 0}
                />
              </div>
            </div>

            {/* Content Info Column */}
            <div className="project-info" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '20px', marginBottom: '20px' }}>
                <span
                  className="project-animate font-serif"
                  style={{
                    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                    fontWeight: 300,
                    color: 'var(--concrete)',
                    opacity: 0.5,
                  }}
                >
                  {project.number}
                </span>
                <span
                  className="project-animate font-sans"
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: 'var(--concrete)',
                  }}
                >
                  {project.location}
                </span>
              </div>

              <h3
                className="project-animate font-serif"
                style={{
                  fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)',
                  fontWeight: 300,
                  lineHeight: 1.2,
                  color: 'var(--charcoal)',
                  marginBottom: '15px',
                  letterSpacing: '-0.01em',
                }}
              >
                {project.title}
              </h3>

              <h4
                className="project-animate font-sans"
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 400,
                  letterSpacing: '0.05em',
                  color: 'rgba(18, 17, 15, 0.6)',
                  marginBottom: '30px',
                }}
              >
                {project.subtitle}
              </h4>

              <p
                className="project-animate font-sans"
                style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.8,
                  color: 'rgba(18, 17, 15, 0.75)',
                  fontWeight: 300,
                  marginBottom: '40px',
                  maxWidth: '480px',
                }}
              >
                {project.description}
              </p>

              <div
                className="project-animate"
                style={{
                  display: 'flex',
                  gap: '60px',
                  borderTop: '1px solid rgba(18,17,15,0.06)',
                  paddingTop: '30px',
                  maxWidth: '480px',
                }}
              >
                <div>
                  <span style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--concrete)', marginBottom: '5px' }}>
                    Scale
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--charcoal)' }}>
                    {project.size}
                  </span>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--concrete)', marginBottom: '5px' }}>
                    Details
                  </span>
                  <a href={`#${project.id}`} className="interactive-link" style={{ fontSize: '0.75rem', fontWeight: 500 }}>
                    Enter Space
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
