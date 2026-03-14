import { useRef, useEffect, useState, Suspense, lazy } from 'react';
import { COLORS } from '../../constants';

const ServicesCanvas = lazy(() => import('./ServicesCanvas'));

const SERVICES_LEFT = [
  {
    id: '01',
    label: 'Freză / Haircut',
    name: 'Freză',
    duration: '45 min',
    price: '200 L',
    description: 'стрижка',
  },
  {
    id: '02',
    label: 'Barbă / Beard',
    name: 'Barbă',
    duration: '30 min',
    price: '100 L',
    description: 'борода',
  },
];

const SERVICES_RIGHT = [
  {
    id: '03',
    label: 'Complex',
    name: 'Complex',
    duration: '1h 15 min',
    price: '300 L',
    description: 'Barbă + Freză',
  },
];

function ServiceCard({ service, align, visible, delay }) {
  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translateX(0)'
          : align === 'left' ? 'translateX(-40px)' : 'translateX(40px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        textAlign: align,
      }}
      className="mb-14"
    >
      <p
        className="mb-1"
        style={{ color: COLORS.accent, fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px', letterSpacing: '0.25em' }}
      >
        {service.label}
      </p>
      <h3
        className="text-white mb-1"
        style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(28px, 3vw, 42px)', letterSpacing: '0.05em', lineHeight: 1 }}
      >
        {service.name}
      </h3>
      <p
        className="mb-3"
        style={{ color: COLORS.textGrey, fontFamily: "'DM Sans', sans-serif", fontSize: '13px', letterSpacing: '0.05em' }}
      >
        {service.description}
      </p>
      {/* Divider */}
      <div
        className={`h-px mb-3 ${align === 'right' ? 'ml-auto' : ''}`}
        style={{ width: '40px', background: `rgba(255,255,255,0.15)` }}
      />
      <div className={`flex items-center gap-4 ${align === 'right' ? 'justify-end' : ''}`}>
        <span style={{ color: COLORS.textGrey, fontFamily: "'Bebas Neue', sans-serif", fontSize: '13px', letterSpacing: '0.2em' }}>
          {service.duration}
        </span>
        <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '10px' }}>—</span>
        <span style={{ color: '#ffffff', fontFamily: "'Bebas Neue', sans-serif", fontSize: '18px', letterSpacing: '0.1em' }}>
          {service.price}
        </span>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full h-screen flex items-center overflow-hidden"
      style={{ background: COLORS.background }}
    >
      {/* Top label */}
      <div
        className="absolute top-16 left-1/2 text-center z-10 pointer-events-none"
        style={{
          transform: 'translateX(-50%)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease 0.1s',
        }}
      >
        <p
          style={{ color: COLORS.textGrey, fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px', letterSpacing: '0.4em' }}
        >
          WHAT WE OFFER
        </p>
        <h2
          className="text-white"
          style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 'clamp(48px, 6vw, 88px)', letterSpacing: '0.05em', lineHeight: 1 }}
        >
          SERVICES
        </h2>
      </div>

      {/* Layout: left cards | canvas | right cards */}
      <div className="relative w-full h-full flex items-center">

        {/* Left services */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/4 pl-16 z-10">
          {SERVICES_LEFT.map((s, i) => (
            <ServiceCard key={s.id} service={s} align="left" visible={visible} delay={200 + i * 150} />
          ))}
        </div>

        {/* 3D Canvas — center */}
        <div className="absolute inset-0">
          <Suspense fallback={null}>
            <ServicesCanvas sectionRef={sectionRef} />
          </Suspense>
        </div>

        {/* Right services */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/4 pr-16 z-10">
          {SERVICES_RIGHT.map((s, i) => (
            <ServiceCard key={s.id} service={s} align="right" visible={visible} delay={350 + i * 150} />
          ))}
        </div>
      </div>

      {/* Bottom divider */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px"
        style={{ width: '80%', background: 'rgba(255,255,255,0.06)' }}
      />
    </section>
  );
}
