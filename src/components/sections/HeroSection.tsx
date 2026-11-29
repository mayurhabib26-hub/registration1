import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Lock, Sparkles, Terminal, Zap } from "lucide-react";
import { AuroraBackground } from "../ui/aurora-background";
import { ShutterText } from "../ui/shutter-text";
import { Marquee } from "../ui/marquee";
import heroVibeCodingImg from "../../assets/images/hero_vibe_coding_1795942885596.jpg";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const visualY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const floatSlowY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const floatFastY = useTransform(scrollYProgress, [0, 1], [0, -58]);

  return (
    <section id="top" ref={heroRef} className="relative pt-16 sm:pt-20">
      <AuroraBackground className="border-b-2 border-[#1C2541]">
        <div className="mx-auto max-w-[1360px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20 lg:px-12 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN: 60% Editorial Typography + Status */}
            <div className="flex flex-col lg:col-span-7">
              {/* Mobile Order 1: Title & Label */}
              <div className="order-1">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-4 flex flex-wrap items-center gap-3"
                >
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#1C2541] uppercase">
                    DEVELOPERS CLUB PRESENTS
                  </span>
                  <span className="h-[2px] w-10 bg-[#FF603D]" aria-hidden="true" />
                  <span className="font-hand text-xl font-bold text-[#2547D0]">
                    JCET Hubballi
                  </span>
                </motion.div>

                {/* Main Monumental Event Title */}
                <h1 className="font-display text-[clamp(3.1rem,8vw,6.4rem)] leading-[0.88] tracking-tight text-[#2547D0] uppercase">
                  <span className="block">
                    <ShutterText
                      text="WHAT THE"
                      trigger="auto"
                      stagger={0.032}
                      sliceColors={["#FF603D", "#D8F13D", "#B7A2FF"]}
                    />
                  </span>
                  <span className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <ShutterText
                      text="CODE?!"
                      trigger="auto"
                      stagger={0.04}
                      sliceColors={["#D8F13D", "#2547D0", "#FF603D"]}
                      highlightRange={{ start: 4, end: 6, colorClass: "text-[#FF603D]" }}
                    />
                    <motion.span
                      initial={shouldReduceMotion ? false : { scale: 0.85, rotate: -6, opacity: 0 }}
                      animate={{ scale: 1, rotate: -2, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block border-2 border-[#1C2541] bg-[#D8F13D] px-3 py-0.5 font-display text-[clamp(1.7rem,4vw,3.1rem)] text-[#1C2541] shadow-[5px_5px_0_#1C2541]"
                    >
                      2K26
                    </motion.span>
                  </span>
                </h1>

                {/* Supporting Edition Labels */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                  className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y-2 border-[#1C2541] py-3"
                >
                  <span className="font-heading text-sm font-bold tracking-[0.14em] text-[#FF603D] uppercase sm:text-base">
                    FRESHERS&apos; EDITION
                  </span>
                  <span className="text-[#1C2541]/40" aria-hidden="true">
                    /
                  </span>
                  <span className="font-heading text-sm font-bold tracking-[0.12em] text-[#1C2541] uppercase sm:text-base">
                    AI-POWERED VIBE CODING SESSION
                  </span>
                </motion.div>

                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.28 }}
                  className="mt-5 max-w-2xl font-body text-base leading-relaxed font-medium text-[#1C2541]/90 sm:text-lg"
                >
                  Ever imagined building your own application without knowing how to code?
                  Discover the power of AI and turn your ideas into reality.
                </motion.p>
              </div>

              {/* Mobile Order 2: Prominent Closed Registration Announcement */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.36 }}
                className="order-2 mt-7 border-2 border-[#1C2541] bg-[#FFFFFF] p-5 shadow-[6px_6px_0_#1C2541] sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 border-2 border-[#1C2541] bg-[#D8F13D] px-3.5 py-1.5 font-display text-sm tracking-wide text-[#1C2541] uppercase sm:text-base">
                    <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>REGISTRATION CLOSED.</span>
                  </div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#2547D0] uppercase">
                    01 DEC 2026 · LAB 112
                  </span>
                </div>
                <p className="mt-3 font-body text-sm font-medium text-[#1C2541] sm:text-base">
                  Registrations are officially closed. Thank you for the incredible response!
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C2541]/15 pt-3">
                  <p className="font-heading text-xs font-bold tracking-[0.16em] text-[#FF603D] uppercase sm:text-sm">
                    NO EXPERIENCE. NO LIMITS. JUST VIBES.
                  </p>
                  <span className="font-hand text-lg font-bold text-[#2547D0]">
                    See you inside! →
                  </span>
                </div>
              </motion.div>
            </div>

            {/* RIGHT COLUMN: Mobile Order 3 — Custom Creative-Tech Layered Composition */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: visualY }}
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="order-3 relative mx-auto w-full max-w-[540px] lg:col-span-5 lg:max-w-none"
            >
              {/* Hand-drawn annotation above artwork */}
              <div className="mb-2 flex items-center justify-end gap-2 pr-3">
                <span className="font-hand text-xl font-bold text-[#1C2541] -rotate-2">
                  prompt &rarr; live app!
                </span>
                <svg
                  width="34"
                  height="24"
                  viewBox="0 0 34 24"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#FF603D]"
                >
                  <path
                    d="M2 4C12 4 22 9 27 19M27 19L19 18M27 19L30 11"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Primary Artwork Frame */}
              <div className="relative border-2 border-[#1C2541] bg-[#F5EBDD] p-3 shadow-[10px_10px_0_#2547D0]">
                {/* Top window bar */}
                <div className="mb-2.5 flex items-center justify-between border-b-2 border-[#1C2541] pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full border border-[#1C2541] bg-[#FF603D]" />
                    <span className="h-3 w-3 rounded-full border border-[#1C2541] bg-[#D8F13D]" />
                    <span className="h-3 w-3 rounded-full border border-[#1C2541] bg-[#B7A2FF]" />
                  </div>
                  <span className="font-mono text-[11px] font-bold tracking-wider text-[#1C2541]">
                    vibe_studio.tsx
                  </span>
                </div>

                {/* Generated Creative Tech Illustration */}
                <div className="relative overflow-hidden border border-[#1C2541]/25 bg-[#F5EBDD]">
                  {!imgError ? (
                    <img
                      src={heroVibeCodingImg}
                      alt="Floating laptop with colorful code editor, AI UI wireframes, coding brackets, and hand-drawn lightning illustrations"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-auto w-full object-cover aspect-[4/3]"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#F5EBDD] p-6 text-center">
                      <Zap className="h-12 w-12 text-[#2547D0]" />
                      <p className="mt-2 font-heading text-lg font-bold text-[#1C2541]">
                        WHAT THE CODE?! 2K26
                      </p>
                    </div>
                  )}
                </div>

                {/* Floating Parallax Element 1: AI Assistant Card (Bottom-Left) */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: floatSlowY }}
                  className="mt-3 border-2 border-[#1C2541] bg-[#B7A2FF] p-3 shadow-[4px_4px_0_#1C2541] sm:absolute sm:-bottom-7 sm:-left-6 sm:mt-0 sm:w-[238px]"
                >
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider text-[#1C2541] uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-[#2547D0]" aria-hidden="true" />
                    <span>AI Co-Builder</span>
                  </div>
                  <p className="mt-1 font-body text-xs leading-snug font-semibold text-[#1C2541]">
                    &ldquo;Create a campus event showcase with interactive stages.&rdquo;
                  </p>
                </motion.div>

                {/* Floating Parallax Element 2: Terminal Chip (Top-Right) */}
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: floatFastY }}
                  className="hidden border-2 border-[#1C2541] bg-[#1C2541] px-3.5 py-2 text-[#D8F13D] shadow-[4px_4px_0_#FF603D] sm:flex sm:items-center sm:gap-2 sm:absolute sm:-top-5 sm:-right-5"
                >
                  <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold tracking-tight">
                    {"{ vibe: 'enabled' }"}
                  </span>
                </motion.div>

                {/* Floating SVG Lightning Bolt */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { rotate: [-4, 6, -4], y: [0, -6, 0] }
                  }
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute -right-4 bottom-8 hidden sm:block"
                >
                  <svg width="46" height="58" viewBox="0 0 46 58" fill="none">
                    <path
                      d="M26 2L4 32H22L18 56L42 24H24L26 2Z"
                      fill="#D8F13D"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </AuroraBackground>

      {/* SECTION C: TYPOGRAPHIC MARQUEE */}
      <div className="border-b-2 border-[#1C2541] bg-[#FF603D] py-4 text-[#F5EBDD]">
        <Marquee durationSeconds={22} repeat={4}>
          <span className="mx-5 font-display text-2xl tracking-wide text-[#F5EBDD] uppercase sm:text-3xl">
            THINK BIG.
          </span>
          <span className="font-display text-2xl text-[#D8F13D]">⚡</span>
          <span className="mx-5 font-display text-2xl tracking-wide text-[#1C2541] uppercase sm:text-3xl">
            BUILD SMART.
          </span>
          <span className="font-display text-2xl text-[#D8F13D]">✦</span>
          <span className="mx-5 font-display text-2xl tracking-wide text-[#F5EBDD] uppercase sm:text-3xl">
            CREATE WITH AI.
          </span>
          <span className="font-display text-2xl text-[#D8F13D]">{"{ }"}</span>
          <span className="mx-5 font-display text-2xl tracking-wide text-[#D8F13D] uppercase sm:text-3xl">
            HACK THE LIMITS.
          </span>
          <span className="font-display text-2xl text-[#1C2541]">★</span>
          <span className="mx-5 font-display text-2xl tracking-wide text-[#F5EBDD] uppercase sm:text-3xl">
            VIBE CODE.
          </span>
          <span className="font-display text-2xl text-[#D8F13D]">⚡</span>
        </Marquee>
      </div>
    </section>
  );
}
