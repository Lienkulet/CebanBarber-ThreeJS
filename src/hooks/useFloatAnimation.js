import { useRef, useEffect } from 'react';
import { ANIMATION } from '../constants';

export function useFloatAnimation() {
  const meshRef = useRef(null);

  useEffect(() => {
    let frameId;
    const start = performance.now();

    const animate = (now) => {
      if (!meshRef.current) return;
      const elapsed = (now - start) / ANIMATION.floatDuration;
      meshRef.current.position.y = Math.sin(elapsed * Math.PI * 2) * (ANIMATION.floatDistance / 100);
      meshRef.current.rotation.y += 0.003;
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return meshRef;
}
