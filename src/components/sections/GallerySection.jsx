import { useEffect, useRef, useState } from 'react';
import { COLORS } from '../../constants';

const GALLERY_ITEMS = [
  { id: 1, label: 'Classic Cut', span: 'col-span-2' },
  { id: 2, label: 'Beard Trim', span: 'col-span-1' },
  { id: 3, label: 'Hot Towel Shave', span: 'col-span-1' },
  { id: 4, label: 'Fade & Line-up', span: 'col-span-1' },
  { id: 5, label: 'Scissor Cut', span: 'col-span-2' },
  { id: 6, label: 'The Experience', span: 'col-span-1' },
];

function GalleryCard({ item, visible, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${item.span}`}
      style={{
        height: '240px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        background: '#161616',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Placeholder gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)`,
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Corner accent */}
      <div
        className="absolute top-0 left-0 w-8 h-8"
        style={{
          borderTop: `2px solid ${hovered ? COLORS.accent : 'rgba(255,255,255,0.1)'}`,
          borderLeft: `2px solid ${hovered ? COLORS.accent : 'rgba(255,255,255,0.1)'}`,
          transition: 'border-color 0.3s ease',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-8 h-8"
        style={{
          borderBottom: `2px solid ${hovered ? COLORS.accent : 'rgba(255,255,255,0.1)'}`,
          borderRight: `2px solid ${hovered ? COLORS.accent : 'rgba(255,255,255,0.1)'}`,
          transition: 'border-color 0.3s ease',
        }}
      />

      {/* Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '13px',
            letterSpacing: '0.3em',
            color: hovered ? '#ffffff' : COLORS.textGrey,
            transition: 'color 0.3s ease',
            textTransform: 'uppercase',
          }}
        >
          {item.label}
        </span>
        <div
          style={{
            width: hovered ? '30px' : '0px',
            height: '1px',
            background: COLORS.accent,
            transition: 'width 0.3s ease',
            marginTop: '8px',
          }}
        />
      </div>

      {/* Add photo hint */}
      <div
        className="absolute bottom-4 right-4"
        style={{
          opacity: hovered ? 0.4 : 0,
          transition: 'opacity 0.3s ease',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '10px',
          letterSpacing: '0.2em',
          color: '#ffffff',
          textTransform: 'uppercase',
        }}
      >
        Add photo
      </div>
    </div>
  );
}

export default function GallerySection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="gallery"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-16 py-24"
      style={{ background: COLORS.background }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-4/5" style={{ background: 'rgba(255,255,255,0.06)' }} />

      <p
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.7s ease 0.1s',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '11px',
          letterSpacing: '0.4em',
          color: COLORS.textGrey,
          marginBottom: '16px',
        }}
      >
        OUR WORK
      </p>

      <h2
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(52px, 7vw, 100px)',
          color: '#ffffff',
          letterSpacing: '0.05em',
          lineHeight: 1,
          marginBottom: '56px',
          textAlign: 'center',
        }}
      >
        GALLERY
      </h2>

      <div className="grid grid-cols-3 gap-4 w-full max-w-5xl">
        {GALLERY_ITEMS.map((item, i) => (
          <GalleryCard key={item.id} item={item} visible={visible} delay={200 + i * 80} />
        ))}
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-4/5" style={{ background: 'rgba(255,255,255,0.06)' }} />
    </section>
  );
}
