import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

interface ScrollSwapTextProps {
  items: string[];
  activeIndex: number;
  className?: string;
}

export function ScrollSwapText({
  items,
  activeIndex,
  className,
}: ScrollSwapTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const safeIndex = Math.max(0, Math.min(activeIndex, items.length - 1));
  const currentText = items[safeIndex] ?? "";

  if (shouldReduceMotion) {
    return <span className={cn("inline-block", className)}>{currentText}</span>;
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={safeIndex}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{
            duration: 0.38,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {currentText}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
