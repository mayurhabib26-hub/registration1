import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Spotlight } from "../ui/spotlight";
import { ShutterText } from "../ui/shutter-text";

export function HighlightsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative border-b-2 border-[#1C2541] bg-[#FFFFFF] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b-2 border-[#1C2541] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#FF603D] uppercase">
              02 / THE EXPERIENCE
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[0.94] tracking-tight text-[#1C2541] uppercase sm:text-5xl lg:text-6xl">
              <ShutterText
                text="WHAT'S THE"
                sliceColors={["#2547D0", "#FF603D", "#D8F13D"]}
              />
              <br />
              <span className="text-[#2547D0]">
                <ShutterText
                  text="BIG IDEA?"
                  sliceColors={["#D8F13D", "#B7A2FF", "#FF603D"]}
                />
              </span>
            </h2>
          </div>

          <p className="max-w-sm font-hand text-2xl font-bold leading-snug text-[#1C2541] md:text-right">
            Four hands-on creative pillars—built for curious first-time makers.
          </p>
        </div>

        {/* Asymmetric 12-Col Composition: 1 oversized, 2 medium, 1 wide horizontal */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {/* 01 - OVERSIZED FEATURE PANEL (Left 7 cols, tall) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <Spotlight
              size={440}
              spotlightColor="rgba(37, 71, 208, 0.16)"
              className="h-full border-2 border-[#1C2541] bg-[#F5EBDD] p-6 shadow-[8px_8px_0_#2547D0] sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-5xl leading-none text-[#2547D0] sm:text-6xl">
                      01
                    </span>
                    <span className="border-2 border-[#1C2541] bg-[#D8F13D] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#1C2541] uppercase">
                      CORE OUTCOME
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-2xl font-bold tracking-tight text-[#1C2541] uppercase sm:text-3xl">
                    01 – BUILD YOUR FIRST APP
                  </h3>
                  <p className="mt-3 max-w-xl font-body text-base leading-relaxed text-[#1C2541]/85 sm:text-lg">
                    Discover how to turn your idea into a functional application using AI.
                  </p>
                </div>

                {/* Custom Editorial Wireframe SVG Graphic */}
                <div className="border-2 border-[#1C2541] bg-[#FFFFFF] p-4">
                  <svg
                    viewBox="0 0 480 175"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Modular app layout wireframe illustration"
                  >
                    <rect
                      x="6"
                      y="6"
                      width="468"
                      height="163"
                      fill="#F5EBDD"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="6"
                      y="6"
                      width="468"
                      height="28"
                      fill="#2547D0"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <circle cx="24" cy="20" r="5" fill="#FF603D" stroke="#1C2541" strokeWidth="1.5" />
                    <circle cx="40" cy="20" r="5" fill="#D8F13D" stroke="#1C2541" strokeWidth="1.5" />
                    <circle cx="56" cy="20" r="5" fill="#B7A2FF" stroke="#1C2541" strokeWidth="1.5" />
                    {/* App modules */}
                    <rect
                      x="24"
                      y="50"
                      width="190"
                      height="100"
                      fill="#FFFFFF"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <rect x="38" y="64" width="90" height="14" fill="#FF603D" />
                    <rect x="38" y="88" width="150" height="8" fill="#1C2541" opacity="0.2" />
                    <rect x="38" y="104" width="120" height="8" fill="#1C2541" opacity="0.2" />
                    <rect
                      x="38"
                      y="122"
                      width="72"
                      height="18"
                      fill="#D8F13D"
                      stroke="#1C2541"
                      strokeWidth="2"
                    />
                    <rect
                      x="232"
                      y="50"
                      width="224"
                      height="44"
                      fill="#B7A2FF"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="232"
                      y="106"
                      width="105"
                      height="44"
                      fill="#D8F13D"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="351"
                      y="106"
                      width="105"
                      height="44"
                      fill="#FF603D"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </div>
            </Spotlight>
          </motion.div>

          {/* 02 - MEDIUM PANEL (Right 5 cols, Tangerine accent) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <Spotlight
              size={340}
              spotlightColor="rgba(255, 96, 61, 0.2)"
              className="h-full border-2 border-[#1C2541] bg-[#FF603D] p-6 text-[#F5EBDD] shadow-[8px_8px_0_#1C2541] sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <span className="font-display text-5xl leading-none text-[#D8F13D]">
                    02
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#F5EBDD] uppercase">
                    02 – AI-POWERED BUILDING
                  </h3>
                  <p className="mt-3 font-body text-base leading-relaxed text-[#F5EBDD]/95">
                    Explore modern AI tools and learn how they help you build software.
                  </p>
                </div>

                {/* Geometric AI Node Diagram */}
                <div className="border-2 border-[#1C2541] bg-[#F5EBDD] p-4 text-[#1C2541]">
                  <svg
                    viewBox="0 0 320 90"
                    className="h-auto w-full"
                    role="img"
                    aria-label="AI-powered building workflow nodes"
                  >
                    <line
                      x1="48"
                      y1="45"
                      x2="272"
                      y2="45"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                    <rect
                      x="18"
                      y="22"
                      width="68"
                      height="46"
                      fill="#D8F13D"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <text
                      x="52"
                      y="50"
                      textAnchor="middle"
                      fill="#1C2541"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      YOU
                    </text>
                    <polygon
                      points="160,12 194,45 160,78 126,45"
                      fill="#2547D0"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <text
                      x="160"
                      y="50"
                      textAnchor="middle"
                      fill="#F5EBDD"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      AI
                    </text>
                    <rect
                      x="234"
                      y="22"
                      width="68"
                      height="46"
                      fill="#B7A2FF"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <text
                      x="268"
                      y="50"
                      textAnchor="middle"
                      fill="#1C2541"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      CODE
                    </text>
                  </svg>
                </div>
              </div>
            </Spotlight>
          </motion.div>

          {/* 03 - MEDIUM PANEL (Left 5 cols, Lavender accent) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <Spotlight
              size={340}
              spotlightColor="rgba(183, 162, 255, 0.35)"
              className="h-full border-2 border-[#1C2541] bg-[#B7A2FF] p-6 text-[#1C2541] shadow-[8px_8px_0_#1C2541] sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-5xl leading-none text-[#1C2541]">
                      03
                    </span>
                    <span className="font-hand text-xl font-bold text-[#2547D0]">
                      craft great prompts!
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#1C2541] uppercase">
                    03 – PRACTICAL AI SKILLS
                  </h3>
                  <p className="mt-3 font-body text-base leading-relaxed text-[#1C2541]/90">
                    Learn useful AI prompting and application development techniques.
                  </p>
                </div>

                {/* Tactile Prompt Stack SVG */}
                <div className="space-y-2 border-2 border-[#1C2541] bg-[#F5EBDD] p-4 font-mono text-xs font-bold text-[#1C2541]">
                  <div className="flex items-center justify-between border border-[#1C2541] bg-[#FFFFFF] px-3 py-2">
                    <span>01. Context + Goal</span>
                    <span className="text-[#2547D0]">✓</span>
                  </div>
                  <div className="flex items-center justify-between border border-[#1C2541] bg-[#D8F13D] px-3 py-2">
                    <span>02. Visual Direction</span>
                    <span className="text-[#1C2541]">✓</span>
                  </div>
                  <div className="flex items-center justify-between border border-[#1C2541] bg-[#FFFFFF] px-3 py-2">
                    <span>03. Iterate &amp; Polish</span>
                    <span className="text-[#FF603D]">→</span>
                  </div>
                </div>
              </div>
            </Spotlight>
          </motion.div>

          {/* 04 - WIDE HORIZONTAL PANEL (Right 7 cols, Cobalt + Acid Yellow) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="lg:col-span-7"
          >
            <Spotlight
              size={440}
              spotlightColor="rgba(216, 241, 61, 0.25)"
              className="h-full border-2 border-[#1C2541] bg-[#2547D0] p-6 text-[#F5EBDD] shadow-[8px_8px_0_#D8F13D] sm:p-8"
            >
              <div className="grid h-full grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <span className="font-display text-5xl leading-none text-[#D8F13D]">
                    04
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-bold tracking-tight text-[#F5EBDD] uppercase sm:text-3xl">
                    04 – REAL-WORLD MINI PROJECTS
                  </h3>
                  <p className="mt-3 font-body text-base leading-relaxed text-[#F5EBDD]/90">
                    Experience the process of creating functional mini applications.
                  </p>
                </div>

                {/* Stacked Mini-App Screens Illustration */}
                <div className="md:col-span-5">
                  <svg
                    viewBox="0 0 220 170"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Layered mini-project interfaces illustration"
                  >
                    <rect
                      x="18"
                      y="24"
                      width="130"
                      height="118"
                      fill="#B7A2FF"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="46"
                      y="12"
                      width="130"
                      height="118"
                      fill="#D8F13D"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="74"
                      y="38"
                      width="130"
                      height="118"
                      fill="#F5EBDD"
                      stroke="#1C2541"
                      strokeWidth="2.5"
                    />
                    <rect x="86" y="52" width="106" height="22" fill="#FF603D" stroke="#1C2541" strokeWidth="2" />
                    <rect x="86" y="84" width="60" height="56" fill="#2547D0" stroke="#1C2541" strokeWidth="2" />
                    <rect x="154" y="84" width="38" height="24" fill="#D8F13D" stroke="#1C2541" strokeWidth="2" />
                    <rect x="154" y="116" width="38" height="24" fill="#B7A2FF" stroke="#1C2541" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </Spotlight>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
