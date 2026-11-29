import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { ShutterText } from "../ui/shutter-text";
import { ScrollSwapText } from "../ui/scroll-swap-text";
import { cn } from "../../lib/utils";

const STAGES = [
  {
    num: "01",
    tag: "01 – THINK",
    title: "THINK",
    shortDesc: "Start with an idea.",
    longDesc:
      "Every meaningful project begins with curiosity. Pinpoint an everyday campus challenge or a fun concept you want to see in the world.",
    accent: "#D8F13D",
  },
  {
    num: "02",
    tag: "02 – PROMPT",
    title: "PROMPT",
    shortDesc: "Describe your idea to AI.",
    longDesc:
      "Translate your rough concept into clear instructions—shape the tone, layout, and user flow using plain everyday language.",
    accent: "#FF603D",
  },
  {
    num: "03",
    tag: "03 – BUILD",
    title: "BUILD",
    shortDesc: "Generate and develop your application.",
    longDesc:
      "Watch AI turn your prompts into structured interface components, interactive logic, and expressive styling as you refine on the fly.",
    accent: "#B7A2FF",
  },
  {
    num: "04",
    tag: "04 – CREATE",
    title: "CREATE",
    shortDesc: "Bring your idea to life.",
    longDesc:
      "Test your mini application, polish the visual rhythm, and experience the thrill of shipping something uniquely yours.",
    accent: "#D8F13D",
  },
];

function StageVisual({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="relative border-2 border-[#1C2541] bg-[#F5EBDD] p-5 shadow-[8px_8px_0_#1C2541]">
      <div className="mb-3 flex items-center justify-between border-b-2 border-[#1C2541] pb-2">
        <span className="font-mono text-xs font-bold tracking-wider text-[#1C2541]">
          STAGE_0{activeIndex + 1} // {STAGES[activeIndex].title}
        </span>
        <span className="font-hand text-lg font-bold text-[#FF603D]">
          conceptual flow
        </span>
      </div>

      <svg
        viewBox="0 0 360 190"
        className="h-auto w-full"
        role="img"
        aria-label={`Conceptual illustration for stage ${STAGES[activeIndex].title}`}
      >
        {/* Background grid */}
        <rect x="4" y="4" width="352" height="182" fill="#FFFFFF" stroke="#1C2541" strokeWidth="2.5" />
        {/* Stage 0: THINK - Spark & geometric bulb */}
        {activeIndex === 0 && (
          <g>
            <circle cx="180" cy="88" r="46" fill="#D8F13D" stroke="#1C2541" strokeWidth="3" />
            <path
              d="M180 20V34M180 142V156M112 88H126M234 88H248M132 40L142 50M218 126L228 136M228 40L218 50M142 126L132 136"
              stroke="#1C2541"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M178 62L162 92H180L174 116L198 84H180L178 62Z"
              fill="#FF603D"
              stroke="#1C2541"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Stage 1: PROMPT - Conversational structured blocks */}
        {activeIndex === 1 && (
          <g>
            <rect x="34" y="34" width="210" height="44" fill="#FF603D" stroke="#1C2541" strokeWidth="2.5" />
            <rect x="48" y="49" width="140" height="12" fill="#F5EBDD" />
            <rect x="116" y="96" width="210" height="54" fill="#B7A2FF" stroke="#1C2541" strokeWidth="2.5" />
            <rect x="132" y="112" width="160" height="10" fill="#1C2541" />
            <rect x="132" y="130" width="110" height="10" fill="#D8F13D" />
          </g>
        )}

        {/* Stage 2: BUILD - Modular blocks assembling */}
        {activeIndex === 2 && (
          <g>
            <rect x="36" y="30" width="132" height="130" fill="#2547D0" stroke="#1C2541" strokeWidth="2.5" />
            <rect x="50" y="46" width="104" height="24" fill="#D8F13D" stroke="#1C2541" strokeWidth="2" />
            <rect x="50" y="82" width="104" height="62" fill="#F5EBDD" stroke="#1C2541" strokeWidth="2" />
            <rect x="188" y="30" width="136" height="58" fill="#B7A2FF" stroke="#1C2541" strokeWidth="2.5" />
            <rect x="188" y="102" width="136" height="58" fill="#FF603D" stroke="#1C2541" strokeWidth="2.5" />
          </g>
        )}

        {/* Stage 3: CREATE - Launched interactive experience */}
        {activeIndex === 3 && (
          <g>
            <rect x="52" y="24" width="256" height="142" fill="#D8F13D" stroke="#1C2541" strokeWidth="2.5" />
            <rect x="52" y="24" width="256" height="26" fill="#1C2541" />
            <circle cx="70" cy="37" r="4.5" fill="#FF603D" />
            <circle cx="84" cy="37" r="4.5" fill="#D8F13D" />
            <circle cx="98" cy="37" r="4.5" fill="#B7A2FF" />
            <polygon
              points="180,68 192,94 220,97 199,115 205,142 180,128 155,142 161,115 140,97 168,94"
              fill="#FF603D"
              stroke="#1C2541"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0.05, 0.9], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (value < 0.25) setActiveIndex(0);
    else if (value < 0.5) setActiveIndex(1);
    else if (value < 0.75) setActiveIndex(2);
    else setActiveIndex(3);
  });

  return (
    <section
      ref={sectionRef}
      className="relative border-b-2 border-[#1C2541] bg-[#2547D0] text-[#F5EBDD] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Top Heading */}
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#F5EBDD]/25 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#D8F13D] uppercase">
              03 / THE BUILDING PROCESS
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[0.92] tracking-tight text-[#F5EBDD] uppercase sm:text-5xl lg:text-6xl">
              <ShutterText
                text="FROM IDEA"
                sliceColors={["#D8F13D", "#FF603D", "#B7A2FF"]}
              />
              <br />
              <span className="text-[#D8F13D]">
                <ShutterText
                  text="TO REALITY."
                  sliceColors={["#FF603D", "#F5EBDD", "#B7A2FF"]}
                />
              </span>
            </h2>
          </div>

          <p className="max-w-sm font-body text-sm text-[#F5EBDD]/85 md:text-right">
            Conceptual learning stages designed to guide complete beginners from raw spark
            to working software.
          </p>
        </div>

        {/* Desktop Sticky Scroll Storytelling + Mobile Vertical Timeline */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Sticky Visual Console on Desktop */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="mb-5 flex items-baseline gap-4">
              <ScrollSwapText
                items={STAGES.map((s) => s.num)}
                activeIndex={activeIndex}
                className="font-display text-6xl leading-none text-[#D8F13D] sm:text-7xl"
              />
              <div>
                <p className="font-mono text-xs tracking-widest text-[#F5EBDD]/75 uppercase">
                  ACTIVE STAGE
                </p>
                <ScrollSwapText
                  items={STAGES.map((s) => s.title)}
                  activeIndex={activeIndex}
                  className="font-display text-2xl tracking-wide text-[#F5EBDD] uppercase sm:text-3xl"
                />
              </div>
            </div>

            <StageVisual activeIndex={activeIndex} />

            {/* Interactive stage quick-selector pills */}
            <div className="mt-5 grid grid-cols-4 gap-2">
              {STAGES.map((stage, idx) => (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "cursor-pointer border-2 border-[#1C2541] py-2 font-mono text-xs font-bold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8F13D]",
                    activeIndex === idx
                      ? "bg-[#D8F13D] text-[#1C2541] shadow-[3px_3px_0_#1C2541]"
                      : "bg-[#1C2541]/40 text-[#F5EBDD] hover:bg-[#1C2541]/70"
                  )}
                >
                  {stage.num}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Scroll-Progress Rail + 4 Stage Blocks */}
          <div className="relative pl-8 sm:pl-12 lg:col-span-7">
            {/* Vertical Background Track */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-1 bg-[#F5EBDD]/20 sm:left-4"
            />
            {/* Animated Scroll Progress Line */}
            <motion.div
              aria-hidden="true"
              style={
                shouldReduceMotion
                  ? { scaleY: 1, originY: 0 }
                  : { scaleY: lineScaleY, originY: 0 }
              }
              className="absolute top-2 bottom-2 left-3 w-1 bg-[#D8F13D] sm:left-4"
            />

            <div className="space-y-8 lg:space-y-14">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.div
                    key={stage.num}
                    onViewportEnter={() => setActiveIndex(idx)}
                    viewport={{ amount: 0.55 }}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "relative cursor-pointer border-2 border-[#1C2541] p-6 transition-all duration-200 sm:p-8 lg:min-h-[210px]",
                      isActive
                        ? "bg-[#F5EBDD] text-[#1C2541] shadow-[8px_8px_0_#D8F13D]"
                        : "bg-[#1C2541]/30 text-[#F5EBDD] hover:bg-[#1C2541]/45"
                    )}
                  >
                    {/* Node dot on progress line */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-8 -left-[27px] h-4 w-4 border-2 border-[#1C2541] transition-colors sm:-left-[39px]",
                        isActive ? "bg-[#D8F13D] scale-125" : "bg-[#F5EBDD]"
                      )}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-xs font-bold tracking-[0.16em] uppercase",
                          isActive ? "text-[#2547D0]" : "text-[#D8F13D]"
                        )}
                      >
                        {stage.tag}
                      </span>
                      <span
                        className={cn(
                          "font-display text-3xl leading-none",
                          isActive ? "text-[#FF603D]" : "text-[#F5EBDD]/40"
                        )}
                      >
                        {stage.num}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                      {stage.shortDesc}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 font-body text-sm leading-relaxed sm:text-base",
                        isActive ? "text-[#1C2541]/85" : "text-[#F5EBDD]/80"
                      )}
                    >
                      {stage.longDesc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
