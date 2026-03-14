import React from 'react';
import { BRAND, NAV_LINKS, COLORS } from '../../constants';
import { useEntranceAnimation } from '../../hooks/useEntranceAnimation';

function NavLogo() {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold tracking-widest"
        style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
      >
        {BRAND.logo}
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-white font-bold text-md tracking-[0.2em]" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          {BRAND.name}
        </span>
      </div>
    </div>
  );
}

function NavLinks() {
  return (
    <nav className="flex items-center gap-10">
      {NAV_LINKS.map(({ label, href, active }) => (
        <a
          key={label}
          href={href}
          className="text-sm tracking-[0.3em] uppercase transition-colors duration-300 hover:text-white"
          style={{
            color: active ? COLORS.accent : COLORS.textGrey,
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '13px',
          }}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

function NavIcons() {
  return (
    <div className="flex items-center gap-5">
      <button className="text-white opacity-60 hover:opacity-100 transition-opacity" aria-label="Account">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
      </button>
      <button className="text-white opacity-60 hover:opacity-100 transition-opacity" aria-label="Booking">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      </button>
    </div>
  );
}

export default function Navbar() {
  const visible = useEntranceAnimation(100);

  return (
    <header
      className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-7 transition-all duration-700"
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(-20px)' }}
    >
      <NavLogo />
      <NavLinks />
      <NavIcons />
    </header>
  );
}
