import React, { Suspense } from 'react';
import { COLORS } from '../../constants';
import HeroText from './HeroText';
import { PromoButton, PageCounter, SpotlightGradient, ScrollIndicator, BookNowButton } from './HeroOverlays';

const BarberChairCanvas = React.lazy(() => import('../canvas/BarberChairCanvas'));

function CanvasFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-4 h-4 rounded-full animate-pulse" style={{ background: COLORS.accent }} />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      style={{ background: COLORS.background }}
    >
      {/* Layer 0 - Spotlight atmosphere */}
      <SpotlightGradient />

      {/* Layer 1 - Giant background text */}
      <HeroText />

      {/* Layer 2 - 3D Canvas (sits on top of text) */}
      <div className="absolute inset-0 z-10">
        <Suspense fallback={<CanvasFallback />}>
          <BarberChairCanvas />
        </Suspense>
      </div>

      {/* Layer 3 - UI overlays */}
      <PromoButton />
      <PageCounter />
      <ScrollIndicator />
      <BookNowButton />
    </section>
  );
}
