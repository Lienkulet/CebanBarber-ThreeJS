import { useState } from 'react';
import { COLORS } from '../../constants';
import { useEntranceAnimation } from '../../hooks/useEntranceAnimation';

export function PromoButton() {
  const visible = useEntranceAnimation(700);

  return (
    <div
      className="absolute bottom-12 left-10 flex items-center gap-4 cursor-pointer group z-20"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      <div
        className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:border-white"
        style={{ borderColor: 'rgba(255,255,255,0.5)' }}
      >
        <svg width="12" height="14" viewBox="0 0 12 14" className="transition-colors duration-300 group-hover:fill-black fill-white ml-0.5">
          <path d="M0 0L12 7L0 14V0Z" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-white text-xs tracking-widest uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px' }}>
          Our
        </span>
        <span className="text-xs tracking-widest uppercase" style={{ color: COLORS.textGrey, fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px' }}>
          Gallery
        </span>
      </div>
    </div>
  );
}

export function PageCounter() {
  const visible = useEntranceAnimation(600);

  return (
    <div
      className="absolute right-0 top-1/2 z-20 flex items-center gap-1"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.7s ease',
        transform: 'translateY(-50%) rotate(90deg)',
        transformOrigin: 'right center',
        right: '-38px',
      }}
    >
      <span style={{ color: COLORS.accent, fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px', letterSpacing: '0.2em' }}>
        01
      </span>
      <span style={{ color: COLORS.textGrey, fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px' }}>/</span>
      <span style={{ color: COLORS.textGrey, fontFamily: "'Bebas Neue', sans-serif", fontSize: '11px', letterSpacing: '0.2em' }}>
        05
      </span>
    </div>
  );
}

export function SpotlightGradient() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0"
      style={{
        background: `radial-gradient(ellipse 50% 60% at 50% 60%, ${COLORS.spotlight} 0%, transparent 70%)`,
      }}
    />
  );
}

export function BookNowButton() {
  const visible = useEntranceAnimation(900);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="absolute bottom-12 left-1/2 z-20"
      style={{
        transform: `translateX(-50%) translateY(${visible ? 0 : 20}px)`,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      <button
        className="relative flex items-center justify-center px-10 py-4 overflow-hidden"
        style={{
          background: COLORS.accent,
          transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
          boxShadow: hovered
            ? '0 16px 40px rgba(232, 76, 31, 0.55), 0 4px 12px rgba(232, 76, 31, 0.3)'
            : '0 4px 16px rgba(232, 76, 31, 0.2)',
          transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Diagonal shimmer — resets instantly on leave so it always fires fresh */}
        <span
          className="absolute inset-y-0 pointer-events-none"
          style={{
            width: '45%',
            background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)',
            transform: hovered ? 'translateX(320%)' : 'translateX(-200%)',
            transition: hovered ? 'transform 0.65s ease' : 'none',
          }}
        />
        <span
          className="relative z-10 tracking-widest uppercase"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '15px',
            letterSpacing: '0.3em',
            color: '#ffffff',
          }}
        >
          Book Now
        </span>
      </button>
    </div>
  );
}

export function ScrollIndicator() {
  return (
    <div className="absolute bottom-12 right-10 flex flex-col items-center gap-2 z-20">
      <div className="w-px h-12 bg-white opacity-20 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full bg-white"
          style={{
            height: '40%',
            animation: 'scrollLine 1.8s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  );
}
