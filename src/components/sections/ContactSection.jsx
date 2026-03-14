import { useEffect, useRef, useState } from 'react';
import { COLORS, BRAND } from '../../constants';


const INFO = [
  {
    label: 'Location',
    lines: ['Str. Exemplu 12', 'Chișinău, Moldova'],
  },
  {
    label: 'Hours',
    lines: ['Mon – Fri: 09:00 – 20:00', 'Sat – Sun: 10:00 – 18:00'],
  },
  {
    label: 'Contact',
    lines: ['+373 XX XXX XXX', 'hello@cebanbarber.md'],
  },
];

function InfoBlock({ item, visible, delay }) {
  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px', letterSpacing: '0.3em', color: COLORS.accent, marginBottom: '10px' }}>
        {item.label}
      </p>
      {item.lines.map((line) => (
        <p key={line} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: COLORS.textGrey, lineHeight: 1.8 }}>
          {line}
        </p>
      ))}
    </div>
  );
}

export default function ContactSection() {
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
      id="contact"
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-16 py-24"
      style={{ background: '#0d0d0d' }}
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
        GET IN TOUCH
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
          marginBottom: '64px',
          textAlign: 'center',
        }}
      >
        CONTACT
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl w-full">

        {/* Left — info blocks */}
        <div className="flex flex-col gap-10">
          {INFO.map((item, i) => (
            <InfoBlock key={item.label} item={item} visible={visible} delay={300 + i * 120} />
          ))}
        </div>

        {/* Right — map */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(40px)',
            transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s',
          }}
        >
          <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px', letterSpacing: '0.3em', color: COLORS.accent, marginBottom: '16px' }}>
            FIND US
          </p>

          {/* Map wrapper — styled border + dark filter */}
          <div
            style={{
              position: 'relative',
              border: '1px solid rgba(255,255,255,0.1)',
              outline: `1px solid ${COLORS.accent}22`,
            }}
          >
            {/* Corner accents */}
            {[['top-0 left-0', 'borderTop borderLeft'], ['top-0 right-0', 'borderTop borderRight'], ['bottom-0 left-0', 'borderBottom borderLeft'], ['bottom-0 right-0', 'borderBottom borderRight']].map(([pos, _], i) => (
              <div
                key={i}
                className={`absolute ${pos} w-4 h-4`}
                style={{
                  borderTop: pos.includes('top') ? `2px solid ${COLORS.accent}` : 'none',
                  borderBottom: pos.includes('bottom') ? `2px solid ${COLORS.accent}` : 'none',
                  borderLeft: pos.includes('left') ? `2px solid ${COLORS.accent}` : 'none',
                  borderRight: pos.includes('right') ? `2px solid ${COLORS.accent}` : 'none',
                }}
              />
            ))}

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2719.4211280134646!2d28.83378799999999!3d47.0319666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40c97d002a8e5177%3A0xeac744f996984144!2sCeban%20barber!5e0!3m2!1sro!2s!4v1773488610782!5m2!1sro!2s"
              width="100%"
              height="380"
              style={{
                border: 0,
                display: 'block',
                filter: 'invert(90%) hue-rotate(180deg) saturate(0.4) brightness(0.85)',
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ceban Barber location"
            />
          </div>
        </div>
      </div>

      {/* Footer line */}
      <div className="mt-24 w-full max-w-5xl flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '32px' }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '13px', letterSpacing: '0.2em', color: COLORS.textGrey }}>
          {BRAND.name}
        </span>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: COLORS.textGrey }}>
          © {new Date().getFullYear()} All rights reserved.
        </span>
      </div>
    </section>
  );
}
