import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export const CursorGlow: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);
  const x = useSpring(pointerX, { stiffness: 420, damping: 42, mass: 0.3 });
  const y = useSpring(pointerY, { stiffness: 420, damping: 42, mass: 0.3 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX.set(event.clientX - 96);
      pointerY.set(event.clientY - 96);
      setIsVisible(true);
    };
    const hideGlow = () => setIsVisible(false);
    const handlePointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) hideGlow();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerout', handlePointerOut);
    window.addEventListener('blur', hideGlow);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', hideGlow);
    };
  }, [pointerX, pointerY, prefersReducedMotion]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 h-48 w-48"
      style={{
        left: x,
        top: y,
        background:
          'radial-gradient(ellipse at center, rgba(80, 230, 255, 0.13) 0%, rgba(0, 120, 212, 0.06) 38%, transparent 74%)',
      }}
      animate={{ opacity: isVisible && !prefersReducedMotion ? 1 : 0 }}
      transition={{ duration: 0.24 }}
    />
  );
};
