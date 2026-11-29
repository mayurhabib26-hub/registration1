import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

interface ShutterTextProps {
  text: string;
  className?: string;
  trigger?: "auto" | "inView" | "hover";
  stagger?: number;
  sliceColors?: [string, string, string];
  highlightRange?: { start: number; end: number; colorClass: string };
}

export function ShutterText({
  text,
  className,
  trigger = "inView",
  stagger = 0.035,
  sliceColors = ["#2547D0", "#FF603D", "#D8F13D"],
  highlightRange,
}: ShutterTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);
  const characters = Array.from(text);

  const handleHoverTrigger = () => {
    if (trigger === "hover" && !shouldReduceMotion) {
      setReplayKey((prev) => prev + 1);
    }
  };

  if (shouldReduceMotion) {
    return (
      <span className={cn("inline-block", className)}>
        {characters.map((char, i) => {
          const isHighlighted =
            highlightRange && i >= highlightRange.start && i < highlightRange.end;
          return (
            <span
              key={i}
              className={cn(
                "inline-block",
                char === " " && "w-[0.28em]",
                isHighlighted && highlightRange.colorClass
              )}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <span
      key={replayKey}
      onMouseEnter={handleHoverTrigger}
      className={cn("relative inline-flex flex-wrap items-baseline", className)}
      aria-label={text}
    >
      <AnimatePresence mode="sync">
        {characters.map((char, index) => {
          const isSpace = char === " ";
          const delay = index * stagger;
          const isHighlighted =
            highlightRange &&
            index >= highlightRange.start &&
            index < highlightRange.end;

          if (isSpace) {
            return (
              <span key={`space-${index}`} className="inline-block w-[0.26em]" aria-hidden="true">
                {"\u00A0"}
              </span>
            );
          }

          return (
            <span
              key={`${index}-${replayKey}`}
              className="relative inline-block overflow-hidden align-baseline"
              aria-hidden="true"
            >
              {/* Base character */}
              <motion.span
                initial={{ opacity: 0, y: "55%" }}
                animate={trigger === "auto" || trigger === "hover" ? { opacity: 1, y: "0%" } : undefined}
                whileInView={trigger === "inView" ? { opacity: 1, y: "0%" } : undefined}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn("relative z-10 inline-block", isHighlighted && highlightRange.colorClass)}
              >
                {char}
              </motion.span>

              {/* Top Shutter Slice */}
              <motion.span
                initial={{ x: "-105%", opacity: 0.95 }}
                animate={
                  trigger === "auto" || trigger === "hover"
                    ? { x: ["-105%", "0%", "105%"], opacity: [0.95, 1, 0] }
                    : undefined
                }
                whileInView={
                  trigger === "inView"
                    ? { x: ["-105%", "0%", "105%"], opacity: [0.95, 1, 0] }
                    : undefined
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay,
                  times: [0, 0.45, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  color: sliceColors[0],
                  clipPath: "inset(0 0 66% 0)",
                }}
                className="pointer-events-none absolute inset-0 z-20 inline-block select-none"
              >
                {char}
              </motion.span>

              {/* Middle Shutter Slice */}
              <motion.span
                initial={{ x: "105%", opacity: 0.95 }}
                animate={
                  trigger === "auto" || trigger === "hover"
                    ? { x: ["105%", "0%", "-105%"], opacity: [0.95, 1, 0] }
                    : undefined
                }
                whileInView={
                  trigger === "inView"
                    ? { x: ["105%", "0%", "-105%"], opacity: [0.95, 1, 0] }
                    : undefined
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: delay + 0.03,
                  times: [0, 0.45, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  color: sliceColors[1],
                  clipPath: "inset(33% 0 33% 0)",
                }}
                className="pointer-events-none absolute inset-0 z-20 inline-block select-none"
              >
                {char}
              </motion.span>

              {/* Bottom Shutter Slice */}
              <motion.span
                initial={{ x: "-105%", opacity: 0.95 }}
                animate={
                  trigger === "auto" || trigger === "hover"
                    ? { x: ["-105%", "0%", "105%"], opacity: [0.95, 1, 0] }
                    : undefined
                }
                whileInView={
                  trigger === "inView"
                    ? { x: ["-105%", "0%", "105%"], opacity: [0.95, 1, 0] }
                    : undefined
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: delay + 0.06,
                  times: [0, 0.45, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  color: sliceColors[2],
                  clipPath: "inset(66% 0 0 0)",
                }}
                className="pointer-events-none absolute inset-0 z-20 inline-block select-none"
              >
                {char}
              </motion.span>
            </span>
          );
        })}
      </AnimatePresence>
    </span>
  );
}
