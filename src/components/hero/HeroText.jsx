import React from 'react';
import { COLORS } from '../../constants';
import { useEntranceAnimation } from '../../hooks/useEntranceAnimation';

export default function HeroText() {
  const visible = useEntranceAnimation(400);

  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: 'opacity 0.9s ease, transform 0.9s ease',
      }}
    >
      <div
        className="absolute inset-0 flex items-center pointer-events-none select-none"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(80px, 18vw, 220px)',
          color: COLORS.textMuted,
          letterSpacing: '-0.02em',
        }}
      >
        <span className="absolute right-1/2 font-black leading-none" style={{ paddingRight: '10rem' }}>CEBAN</span>
        <span className="absolute left-1/2 font-black leading-none" style={{ paddingLeft: '10rem' }}>BARBER</span>
      </div>
    </div>
  );
}
