import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  glow?: string;
  spotlight?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = 'bg-slate-200/90',
  innerClassName = 'bg-white',
  maxTilt = 6,
  glow = 'rgba(0,120,212,0.95)',
  spotlight = 'rgba(0,120,212,0.10)',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const sx = useSpring(px, { stiffness: 220, damping: 22 });
  const sy = useSpring(py, { stiffness: 220, damping: 22 });
  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt]);

  const borderBg = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`;
  const innerBg = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, ${spotlight}, transparent 65%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x);
    my.set(y);
    if (!reduceMotion) {
      px.set(x / rect.width);
      py.set(y / rect.height);
    }
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
    mx.set(-400);
    my.set(-400);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative h-full rounded-2xl p-px will-change-transform transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-950/10 ${className}`}
    >
      {/* Glow border that follows cursor */}
      <motion.div
        aria-hidden
        style={{ background: borderBg }}
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className={`relative h-full overflow-hidden rounded-[15px] ${innerClassName}`}>
        {children}
        {/* Spotlight overlay */}
        <motion.div
          aria-hidden
          style={{ background: innerBg }}
          className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
    </motion.div>
  );
};