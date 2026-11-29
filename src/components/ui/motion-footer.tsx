import React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { ArrowUp, Phone } from "lucide-react";

interface MotionFooterProps {
  onBackToTop: () => void;
  onNavigate: (id: string) => void;
}

/**
 * Compact MotionFooter:
 * Streamlined minimal-height layout retaining the architectural grid,
 * neo-brutalist typography, magnetic back-to-top, and quick navigation.
 */
export function MotionFooter({ onBackToTop, onNavigate }: MotionFooterProps) {
  const shouldReduceMotion = useReducedMotion();

  // Magnetic button motion values
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 260, damping: 18 });
  const springY = useSpring(magY, { stiffness: 260, damping: 18 });

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    magX.set(offsetX);
    magY.set(offsetY);
  };

  const resetMagnetic = () => {
    magX.set(0);
    magY.set(0);
  };

  return (
    <footer className="relative overflow-hidden border-t-2 border-[#1C2541] bg-[#2547D0] text-[#F5EBDD]">
      {/* Dynamic architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F5EBDD 1px, transparent 1px), linear-gradient(to bottom, #F5EBDD 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 py-5 sm:px-8 sm:py-6 lg:px-12">
        {/* Main compact row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: Closing statement & event identity */}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#D8F13D] uppercase">
                06 / CLOSING NOTE
              </span>
              <span className="text-[#D8F13D]/40">•</span>
              <span className="font-mono text-[10px] tracking-wider text-[#F5EBDD]/80 uppercase">
                Developers Club | JCET
              </span>
            </div>
            <h2 className="mt-0.5 font-display text-xl tracking-tight text-[#F5EBDD] uppercase sm:text-2xl lg:text-[1.75rem]">
              SEE YOU AT THE{" "}
              <span className="text-[#D8F13D]">WORKSHOP.</span>
            </h2>
          </div>

          {/* Right: Navigation + Back to Top */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <nav
              className="flex items-center gap-4 text-xs font-semibold sm:gap-5 sm:text-sm"
              aria-label="Footer Navigation"
            >
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#about");
                }}
                className="text-[#F5EBDD]/90 underline-offset-4 transition-colors hover:text-[#D8F13D] hover:underline"
              >
                About
              </a>
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#experience");
                }}
                className="text-[#F5EBDD]/90 underline-offset-4 transition-colors hover:text-[#D8F13D] hover:underline"
              >
                Experience
              </a>
              <a
                href="#event"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#event");
                }}
                className="text-[#F5EBDD]/90 underline-offset-4 transition-colors hover:text-[#D8F13D] hover:underline"
              >
                Event
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#contact");
                }}
                className="inline-flex items-center gap-1 text-[#F5EBDD]/90 underline-offset-4 transition-colors hover:text-[#D8F13D] hover:underline"
              >
                <Phone className="h-3 w-3" />
                <span>Contact</span>
              </a>
            </nav>

            <motion.button
              type="button"
              onClick={onBackToTop}
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
              style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex cursor-pointer items-center gap-2 border-2 border-[#1C2541] bg-[#FF603D] px-3.5 py-1.5 font-heading text-xs font-bold tracking-wider text-[#F5EBDD] uppercase shadow-[3px_3px_0_#1C2541] transition-colors hover:bg-[#D8F13D] hover:text-[#1C2541] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8F13D]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </div>

        {/* Bottom micro bar */}
        <div className="mt-4 flex flex-col justify-between gap-2 border-t border-[#F5EBDD]/20 pt-3 text-xs text-[#F5EBDD]/70 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-semibold text-[#F5EBDD]/90">WHAT THE CODE?! 2K26</span>
            <span className="text-[#F5EBDD]/40">•</span>
            <span>© 2026 Developers Club | JCET</span>
          </div>
          <p className="font-hand text-sm text-[#D8F13D]">
            A place where ideas meet AI, and creativity turns into code.
          </p>
        </div>
      </div>
    </footer>
  );
}
