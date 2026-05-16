'use client';

import { useEffect, useRef } from 'react';

export default function TunnelAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Safe modulo for negative numbers
    const mod = (n: number, m: number) => ((n % m) + m) % m;
    
    const numCards = 50;
    const tunnelDepth = 4000;
    const zStart = -3000;
    const spacing = tunnelDepth / numCards;
    const radius = 350;

    let rafId: number;

    const onScroll = () => {
      // Use requestAnimationFrame for smooth 60fps updating
      rafId = requestAnimationFrame(() => {
        if (!containerRef.current) return;
        const scrollY = window.scrollY;
        
        // Update all children directly to bypass React render cycle lag
        const children = containerRef.current.children;
        for (let i = 0; i < children.length; i++) {
          const child = children[i] as HTMLElement;
          const zCurrent = zStart + mod((i * spacing) + (scrollY * 2.5), tunnelDepth);
          const currentTheta = (i * 25) + (scrollY * 0.1);
          
          let opacity = 1;
          if (zCurrent > 500) {
            opacity = Math.max(0, 1 - (zCurrent - 500) / 500);
          } else if (zCurrent < -2000) {
            opacity = Math.max(0, 1 - (-2000 - zCurrent) / 1000);
          }
          
          child.style.transform = `
            translate(-50%, -50%)
            rotateZ(${currentTheta}deg)
            translateX(${radius}px)
            translateZ(${zCurrent}px)
            rotateX(${15 + (i % 5) * 5}deg)
            rotateY(${-20 + (i % 3) * 10}deg)
          `;
          child.style.opacity = opacity.toString();
        }
      });
    };

    // Initialize positions
    onScroll();
    
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const numCards = 50;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: 0,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      perspective: '800px',
      overflow: 'hidden',
    }}>
      <div 
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
        }}
      >
        {Array.from({ length: numCards }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '180px',
              height: '100px',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2), inset 0 0 20px var(--primary-glow)',
              opacity: 0, // Initialize to 0, the effect will set it immediately
              transformStyle: 'preserve-3d',
              display: 'flex',
              flexDirection: 'column',
              padding: '16px',
              willChange: 'transform, opacity', // GPU hint for butter smooth scrolling
            }}
          >
            <div style={{ width: '40%', height: '4px', background: 'var(--primary)', borderRadius: '2px', marginBottom: '12px', opacity: 0.6 }} />
            <div style={{ width: '80%', height: '4px', background: 'var(--on-surface)', borderRadius: '2px', marginBottom: '8px', opacity: 0.1 }} />
            <div style={{ width: '60%', height: '4px', background: 'var(--on-surface)', borderRadius: '2px', opacity: 0.1 }} />
          </div>
        ))}
      </div>
    </div>
  );
}
