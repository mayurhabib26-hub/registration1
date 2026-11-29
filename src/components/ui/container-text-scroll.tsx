import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

interface ContainerTextScrollProps {
  header: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function ContainerTextScroll({
  header,
  children,
  className,
}: ContainerTextScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.4,
  });

  const rotateX = useTransform(smoothProgress, [0, 0.45, 1], [10, 0, -4]);
  const scale = useTransform(smoothProgress, [0, 0.45, 1], [0.94, 1, 0.98]);
  const headerY = useTransform(smoothProgress, [0, 0.5, 1], [28, 0, -18]);

  return (
    <div
      ref={containerRef}
      className={cn("relative", className)}
      style={{ perspective: "1200px" }}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { y: headerY }}
        className="mb-6 md:mb-8"
      >
        {header}
      </motion.div>

      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                scale,
                transformOrigin: "center center",
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
