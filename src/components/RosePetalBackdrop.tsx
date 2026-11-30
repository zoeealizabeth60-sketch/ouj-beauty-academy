import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  variant: 0 | 1 | 2;
  color: string;
  opacity: number;
  duration: number;
  delay: number;
  swayX: number;
  rotateStart: number;
  rotateEnd: number;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: '6%', size: 22, variant: 0, color: '#F7BFD4', opacity: 0.48, duration: 18, delay: -2, swayX: 46, rotateStart: 15, rotateEnd: 195 },
  { id: 2, left: '14%', size: 16, variant: 1, color: '#F16B9B', opacity: 0.24, duration: 22, delay: -9, swayX: -38, rotateStart: -20, rotateEnd: 140 },
  { id: 3, left: '23%', size: 26, variant: 2, color: '#FAD4E2', opacity: 0.55, duration: 20, delay: -5, swayX: 52, rotateStart: 40, rotateEnd: 240 },
  { id: 4, left: '32%', size: 18, variant: 0, color: '#F497B8', opacity: 0.34, duration: 24, delay: -14, swayX: -42, rotateStart: 0, rotateEnd: 180 },
  { id: 5, left: '42%', size: 24, variant: 1, color: '#FCE0EB', opacity: 0.62, duration: 19, delay: -7, swayX: 34, rotateStart: 25, rotateEnd: 205 },
  { id: 6, left: '51%', size: 15, variant: 2, color: '#F16B9B', opacity: 0.22, duration: 25, delay: -11, swayX: -50, rotateStart: -35, rotateEnd: 155 },
  { id: 7, left: '61%', size: 27, variant: 0, color: '#F8C4D8', opacity: 0.46, duration: 21, delay: -4, swayX: 44, rotateStart: 10, rotateEnd: 220 },
  { id: 8, left: '70%', size: 19, variant: 1, color: '#F5A5C2', opacity: 0.32, duration: 23, delay: -16, swayX: -36, rotateStart: 50, rotateEnd: 230 },
  { id: 9, left: '79%', size: 23, variant: 2, color: '#FAD7E4', opacity: 0.52, duration: 18.5, delay: -6, swayX: 48, rotateStart: -10, rotateEnd: 170 },
  { id: 10, left: '88%', size: 17, variant: 0, color: '#F16B9B', opacity: 0.25, duration: 22.5, delay: -13, swayX: -40, rotateStart: 30, rotateEnd: 210 },
  { id: 11, left: '94%', size: 21, variant: 1, color: '#F8C8DA', opacity: 0.44, duration: 20.5, delay: -3, swayX: -32, rotateStart: 5, rotateEnd: 185 },
  { id: 12, left: '28%', size: 14, variant: 2, color: '#F497B8', opacity: 0.28, duration: 26, delay: -18, swayX: 30, rotateStart: 65, rotateEnd: 245 },
];

const PetalShape: React.FC<{ variant: 0 | 1 | 2; color: string; size: number }> = ({
  variant,
  color,
  size,
}) => {
  if (variant === 0) {
    return (
      <svg width={size} height={size * 1.25} viewBox="0 0 32 40" fill="none">
        <path
          d="M16 2C24 6 30 15 28 25C26.5 33 20.5 38 15.5 38C9.5 38 4 32 3.5 23C3 14 9 5 16 2Z"
          fill={color}
        />
        <path
          d="M16 6C18 14 17 24 15.5 34"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg width={size} height={size * 1.15} viewBox="0 0 34 38" fill="none">
        <path
          d="M18 3C26 4 31 12 29 22C27 31 18 36 11 33C4 30 2 21 5 13C8 6 12 2.5 18 3Z"
          fill={color}
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 30 36" fill="none">
      <path
        d="M15 2C21 5 27 11 26 20C25 28 19 34 14 34C8 34 4 27 4 19C4 11 10 4 15 2Z"
        fill={color}
      />
    </svg>
  );
};

export const RosePetalBackdrop: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>('.ouj-rose-petal');
        items.forEach((el, idx) => {
          const spec = PETALS[idx];
          if (!spec) return;

          gsap.set(el, {
            y: '-12vh',
            x: 0,
            rotation: spec.rotateStart,
            scale: 0.85 + (idx % 3) * 0.12,
          });

          gsap.to(el, {
            y: '112vh',
            rotation: spec.rotateEnd,
            duration: spec.duration,
            delay: spec.delay,
            repeat: -1,
            ease: 'none',
          });

          gsap.to(el, {
            x: spec.swayX,
            rotationY: 35,
            rotationX: 25,
            duration: 3.6 + (idx % 4) * 0.7,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {PETALS.map((petal) => (
        <div
          key={petal.id}
          className="ouj-rose-petal absolute top-0 will-change-transform"
          style={{
            left: petal.left,
            opacity: petal.opacity,
          }}
        >
          <PetalShape
            variant={petal.variant}
            color={petal.color}
            size={petal.size}
          />
        </div>
      ))}
    </div>
  );
};
