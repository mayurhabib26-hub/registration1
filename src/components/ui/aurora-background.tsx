import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

interface AuroraBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Light-mode adaptation of AuroraBackground (Paper Cream #F5EBDD base
 * with subtle Cobalt #2547D0, Lavender #B7A2FF, and Acid Yellow #D8F13D accents).
 */
export function AuroraBackground({ children, className }: AuroraBackgroundProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={cn("relative overflow-hidden bg-[#F5EBDD]", className)}>
      {/* Subtle architectural paper grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(28,37,65,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,37,65,0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Light colourful aurora ribbons */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 32, -16, 0],
                y: [0, -18, 12, 0],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-28 right-[-8%] h-[460px] w-[620px] rounded-full opacity-45 blur-[80px]"
        style={{
          background:
            "radial-gradient(circle at 35% 40%, rgba(183, 162, 255, 0.55), rgba(37, 71, 208, 0.16) 55%, transparent 78%)",
        }}
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -24, 20, 0],
                y: [0, 16, -12, 0],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-24 left-[12%] h-[360px] w-[520px] rounded-full opacity-40 blur-[75px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(216, 241, 61, 0.45), rgba(255, 96, 61, 0.14) 55%, transparent 80%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
