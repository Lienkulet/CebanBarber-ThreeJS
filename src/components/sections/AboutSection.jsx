import { useEffect, useRef, useState } from 'react';
import { COLORS, BRAND } from '../../constants';

const STATS = [
  { value: '8+', label: 'Years of Experience' },
  { value: '3K+', label: 'Happy Clients' },
  { value: '12', label: 'Expert Barbers' },
];

function StatItem({ value, label, visible, delay }) {
  return (
    <div
      className="flex flex-col items-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      <span
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(48px, 5vw, 72px)',
          color: COLORS.accent,
          lineHeight: 1,
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '12px',
          color: COLORS.textGrey,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginTop: '6px',
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-16 py-24"
      style={{ background: '#0d0d0d' }}
    >
      {/* Divider top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-4/5" style={{ background: 'rgba(255,255,255,0.06)' }} />

      {/* Label */}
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
        OUR STORY
      </p>

      {/* Title */}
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
          marginBottom: '48px',
          textAlign: 'center',
        }}
      >
        ABOUT US
      </h2>

      {/* Two-column text */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl w-full mb-20">
        <p
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(-30px)',
            transition: 'opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '15px',
            lineHeight: 1.8,
            color: COLORS.textGrey,
          }}
        >
          {BRAND.name} is more than a barbershop — it's a sanctuary for the modern gentleman. Founded on the belief that every man deserves a premium grooming experience, we blend tradition with contemporary style.
        </p>
        <p
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(30px)',
            transition: 'opacity 0.8s ease 0.45s, transform 0.8s ease 0.45s',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '15px',
            lineHeight: 1.8,
            color: COLORS.textGrey,
          }}
        >
          Each visit is a ritual — from the hot towel to the final touch-up. Our master barbers bring years of expertise and a passion for perfection to every cut, shave, and treatment.
        </p>
      </div>

      {/* Accent line */}
      <div
        style={{
          width: visible ? '60px' : '0px',
          height: '2px',
          background: COLORS.accent,
          transition: 'width 0.8s ease 0.5s',
          marginBottom: '56px',
        }}
      />

      {/* Stats */}
      <div className="flex items-center gap-20">
        {STATS.map((s, i) => (
          <StatItem key={s.label} {...s} visible={visible} delay={500 + i * 150} />
        ))}
      </div>

      {/* Divider bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-4/5" style={{ background: 'rgba(255,255,255,0.06)' }} />
    </section>
  );
}
