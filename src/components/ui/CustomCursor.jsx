import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [{ x, y }, setPosition] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, [role="button"]')) setHovered(true);
    };

    const handleMouseOut = (e) => {
      if (e.target.closest('a, button, [role="button"]')) setHovered(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  const size = hovered ? 60 : 30;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: hovered ? 'rgba(232, 76, 31, 0.3)' : '#7F7F80',
        border: hovered ? '1px solid #7F7F80' : '2px solid transparent',
        transform: `translate(${x - size / 2}px, ${y - size / 2}px)`,
        transition: 'width 0.2s ease, height 0.2s ease, background 0.2s ease, transform 0.05s linear',
      }}
    />
  );
}
