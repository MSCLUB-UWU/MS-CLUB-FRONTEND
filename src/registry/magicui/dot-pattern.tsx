import React, { useId, useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export interface DotPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  cx?: number;
  cy?: number;
  cr?: number;
  className?: string;
  glowRadius?: number;
  glowColor?: string;
  [key: string]: unknown;
}

export function DotPattern({
  width = 16,
  height = 16,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1,
  className,
  glowRadius = 260,
  glowColor = "#0078D4",
  ...props
}: DotPatternProps) {
  const id = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tracking for cursor glow reveal effect
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Snappy smooth spring tracking
  const smoothX = useSpring(mouseX, { stiffness: 350, damping: 35 });
  const smoothY = useSpring(mouseY, { stiffness: 350, damping: 35 });

  // Dynamic radial mask centered at the mouse cursor
  const cursorMask = useMotionTemplate`radial-gradient(${glowRadius}px circle at ${smoothX}px ${smoothY}px, black 0%, transparent 100%)`;
  const cursorAura = useMotionTemplate`radial-gradient(${glowRadius * 0.9}px circle at ${smoothX}px ${smoothY}px, rgba(0, 120, 212, 0.12) 0%, transparent 75%)`;

  useEffect(() => {
    const parent = containerRef.current?.parentElement || containerRef.current;
    if (!parent) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const posX = e.clientX - rect.left;
      const posY = e.clientY - rect.top;
      mouseX.set(posX);
      mouseY.set(posY);
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
    };

    parent.addEventListener("mousemove", handleMouseMove, { passive: true });
    parent.addEventListener("mouseleave", handleMouseLeave);
    parent.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      parent.removeEventListener("mousemove", handleMouseMove);
      parent.removeEventListener("mouseleave", handleMouseLeave);
      parent.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 size-full overflow-hidden",
        className
      )}
      {...props}
    >
      {/* 1. Base Layer: Very low transparency (subtle texture so all text is 100% crystal clear) */}
      <svg className="pointer-events-none absolute inset-0 size-full fill-neutral-400/20 opacity-20">
        <defs>
          <pattern
            id={id}
            width={width}
            height={height}
            patternUnits="userSpaceOnUse"
            patternContentUnits="userSpaceOnUse"
            x={x}
            y={y}
          >
            <circle cx={cx} cy={cy} r={cr} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      </svg>

      {/* 2. Interactive Cursor Glow Layer: Illuminates dots clearly when mouse cursor covers the area */}
      <motion.div
        className="pointer-events-none absolute inset-0 size-full overflow-hidden"
        style={{
          maskImage: cursorMask,
          WebkitMaskImage: cursorMask,
        }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Soft glowing ambient halo behind cursor */}
        <motion.div
          className="pointer-events-none absolute inset-0 size-full"
          style={{ background: cursorAura }}
        />

        {/* Crisp, clearly visible illuminated dots directly under and around cursor */}
        <svg
          className="pointer-events-none absolute inset-0 size-full opacity-90"
          style={{ fill: glowColor }}
        >
          <defs>
            <pattern
              id={`${id}-cursor-glow`}
              width={width}
              height={height}
              patternUnits="userSpaceOnUse"
              patternContentUnits="userSpaceOnUse"
              x={x}
              y={y}
            >
              <circle cx={cx} cy={cy} r={cr * 1.3} />
            </pattern>
          </defs>
          <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id}-cursor-glow)`} />
        </svg>
      </motion.div>
    </div>
  );
}

export function DotPatternDemo() {
  return (
    <div className="bg-background relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border">
      <DotPattern
        className={cn(
          "[mask-image:radial-gradient(300px_circle_at_center,white,transparent)]"
        )}
      />
    </div>
  );
}

export default DotPattern;
