import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { ArrowUp, Phone } from "lucide-react";
import { Marquee } from "./marquee";

interface MotionFooterProps {
  onBackToTop: () => void;
  onNavigate: (id: string) => void;
}

/**
 * MotionFooter adapted from Hossain Jahed 21st.dev pattern:
 * Scroll-driven curtain reveal, dynamic architectural grid,
 * diagonal marquee ribbon, magnetic back-to-top, and giant masked typography.
 */
export function MotionFooter({ onBackToTop, onNavigate }: MotionFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const curtainY = useTransform(scrollYProgress, [0, 1], [64, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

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
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t-2 border-[#1C2541] bg-[#2547D0] text-[#F5EBDD]"
    >
      {/* Dynamic architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F5EBDD 1px, transparent 1px), linear-gradient(to bottom, #F5EBDD 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Diagonal scrolling marquee ribbon */}
      <div className="relative z-10 border-b-2 border-[#1C2541] bg-[#D8F13D] py-3 text-[#1C2541] -rotate-[0.6deg] scale-[1.01]">
        <Marquee durationSeconds={20} repeat={5}>
          <span className="mx-6 font-display text-sm tracking-wider uppercase sm:text-base">
            NO EXPERIENCE. NO LIMITS. JUST VIBES.
          </span>
          <span className="mx-2 text-[#FF603D] font-display text-lg">✦</span>
          <span className="mx-6 font-heading text-sm font-bold tracking-wider uppercase sm:text-base">
            WHAT THE CODE?! 2K26
          </span>
          <span className="mx-2 text-[#2547D0] font-display text-lg">⚡</span>
        </Marquee>
      </div>

      {/* Main curtain reveal body */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: curtainY }}
        className="relative z-10 mx-auto max-w-[1360px] px-5 pt-16 pb-12 sm:px-8 lg:px-12 lg:pt-24 lg:pb-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          {/* Oversized Masked Typography */}
          <motion.div
            style={shouldReduceMotion ? undefined : { scale: titleScale }}
            className="lg:col-span-8"
          >
            <p className="mb-4 font-mono text-xs font-bold tracking-[0.18em] text-[#D8F13D] uppercase">
              06 / CLOSING NOTE
            </p>
            <h2 className="font-display text-5xl leading-[0.92] tracking-tight text-[#F5EBDD] uppercase sm:text-7xl lg:text-[6.25rem]">
              SEE YOU
              <br />
              AT THE
              <br />
              <span className="text-[#D8F13D]">WORKSHOP.</span>
            </h2>
          </motion.div>

          {/* Organizer metadata + Magnetic Back-to-Top */}
          <div className="flex flex-col items-start justify-between gap-8 lg:col-span-4 lg:items-end">
            <motion.button
              type="button"
              onClick={onBackToTop}
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
              style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex cursor-pointer items-center gap-3 border-2 border-[#1C2541] bg-[#FF603D] px-6 py-4 font-heading text-sm font-bold tracking-wider text-[#F5EBDD] uppercase shadow-[6px_6px_0_#1C2541] transition-colors hover:bg-[#D8F13D] hover:text-[#1C2541] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8F13D]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-1" />
            </motion.button>

            <div className="border-2 border-[#F5EBDD]/25 bg-[#1C2541]/25 p-5 backdrop-blur-xs lg:text-right">
              <p className="font-mono text-xs tracking-widest text-[#D8F13D] uppercase">
                Organized by
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-[#F5EBDD]">
                Developers Club
              </p>
              <p className="mt-0.5 text-sm text-[#F5EBDD]/85">
                Jain College of Engineering and Technology, Hubballi
              </p>
            </div>
          </div>
        </div>

        {/* Tagline & Divider */}
        <div className="mt-14 border-t-2 border-[#F5EBDD]/25 pt-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-xl tracking-wide text-[#F5EBDD] sm:text-2xl">
                WHAT THE CODE?! 2K26
              </p>
              <p className="mt-1 font-heading text-sm font-semibold tracking-widest text-[#D8F13D] uppercase">
                NO EXPERIENCE. NO LIMITS. JUST VIBES.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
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
                className="inline-flex items-center gap-1.5 text-[#F5EBDD]/90 underline-offset-4 transition-colors hover:text-[#D8F13D] hover:underline"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Contact</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#F5EBDD]/15 pt-6 text-xs text-[#F5EBDD]/75 sm:flex-row sm:items-center">
            <p>© 2026 Developers Club | JCET.</p>
            <p className="font-hand text-base text-[#D8F13D]">
              A place where ideas meet AI, and creativity turns into code.
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
