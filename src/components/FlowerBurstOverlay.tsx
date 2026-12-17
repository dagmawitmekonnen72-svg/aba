import React, { createContext, useCallback, useContext, useState } from 'react';

interface PetalParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rotate: number;
  scale: number;
  duration: number;
  delay: number;
  color: string;
  shape: 'blossom' | 'petal' | 'leaf';
}

interface FlowerContextValue {
  spreadFlowers: (event?: React.MouseEvent<HTMLElement>) => void;
}

const FlowerContext = createContext<FlowerContextValue>({
  spreadFlowers: () => {},
});

export const useFlowerBurst = () => useContext(FlowerContext);

const PETAL_COLORS = [
  '#F43F6E', // vibrant rose crimson
  '#FB6F92', // warm coral rose
  '#E12D58', // deep rose red
  '#F7B2BD', // soft warm pink
  '#E7C28D', // champagne gold
  '#FFE5EC', // warm petal cream
];

export const FlowerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [particles, setParticles] = useState<PetalParticle[]>([]);

  const spreadFlowers = useCallback((event?: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let originX = typeof window !== 'undefined' ? window.innerWidth / 2 : 500;
    let originY = typeof window !== 'undefined' ? window.innerHeight * 0.55 : 400;

    if (event?.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    const batchId = Date.now() + Math.random();
    const count = 30;
    const shapes: PetalParticle['shape'][] = ['blossom', 'petal', 'petal', 'blossom', 'leaf'];

    const nextParticles: PetalParticle[] = Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const distance = 95 + Math.random() * 255;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 45 + Math.random() * 75;

      return {
        id: batchId + i,
        x: originX,
        y: originY,
        dx,
        dy,
        rotate: (Math.random() - 0.5) * 340,
        scale: 0.78 + Math.random() * 0.8,
        duration: 1550 + Math.random() * 900,
        delay: Math.random() * 140,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
        shape: shapes[i % shapes.length],
      };
    });

    setParticles((prev) => [...prev.slice(-60), ...nextParticles]);

    window.setTimeout(() => {
      const minKeepId = batchId + count;
      setParticles((prev) => prev.filter((p) => p.id >= minKeepId || p.id < batchId));
    }, 2650);
  }, []);

  return (
    <FlowerContext.Provider value={{ spreadFlowers }}>
      {children}

      {/* Fixed flower & petal spread overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {particles.map((p) => (
          <div
            key={p.id}
            className="flower-particle absolute top-0 left-0"
            style={
              {
                left: `${p.x}px`,
                top: `${p.y}px`,
                '--dx': `${p.dx}px`,
                '--dy': `${p.dy}px`,
                '--rot': `${p.rotate}deg`,
                '--sc': p.scale,
                animationDuration: `${p.duration}ms`,
                animationDelay: `${p.delay}ms`,
              } as React.CSSProperties
            }
          >
            {p.shape === 'blossom' && (
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                <g fill={p.color} fillOpacity="0.94">
                  <ellipse cx="13" cy="6" rx="3.8" ry="5.4" />
                  <ellipse cx="13" cy="20" rx="3.8" ry="5.4" />
                  <ellipse cx="6" cy="13" rx="5.4" ry="3.8" />
                  <ellipse cx="20" cy="13" rx="5.4" ry="3.8" />
                  <circle cx="8.5" cy="8.5" r="3.4" />
                  <circle cx="17.5" cy="8.5" r="3.4" />
                  <circle cx="8.5" cy="17.5" r="3.4" />
                  <circle cx="17.5" cy="17.5" r="3.4" />
                </g>
                <circle cx="13" cy="13" r="3" fill="#F6DFC0" />
              </svg>
            )}
            {p.shape === 'petal' && (
              <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
                <path
                  d="M9 1C14 5 17 11 14.5 16.5C12.5 20.5 5.5 20.5 3.5 16.5C1 11 4 5 9 1Z"
                  fill={p.color}
                  fillOpacity="0.9"
                />
              </svg>
            )}
            {p.shape === 'leaf' && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 14C2 7 7 2 14 2C14 9 9 14 2 14Z"
                  fill="#B89B64"
                  fillOpacity="0.72"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </FlowerContext.Provider>
  );
};
