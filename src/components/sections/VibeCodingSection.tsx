import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowRight, Lightbulb, MessageSquareCode, Cpu, LayoutGrid } from "lucide-react";
import { ShutterText } from "../ui/shutter-text";
import { ContainerTextScroll } from "../ui/container-text-scroll";
import { cn } from "../../lib/utils";
import vibeIdeaToAppImg from "../../assets/images/vibe_idea_to_app_1795942886037.jpg";

const PIPELINE_STEPS = [
  {
    id: "IDEA",
    num: "01",
    label: "IDEA",
    title: "Start with a plain human thought",
    detail:
      "You notice a problem on campus—like tracking lab schedules or sharing study notes—and sketch what it should do.",
    badgeBg: "bg-[#D8F13D]",
    icon: Lightbulb,
  },
  {
    id: "PROMPT",
    num: "02",
    label: "PROMPT",
    title: "Describe the vision in natural language",
    detail:
      "Instead of memorizing syntax, you tell the AI the layout, vibe, features, and behavior you want to see.",
    badgeBg: "bg-[#FF603D] text-[#F5EBDD]",
    icon: MessageSquareCode,
  },
  {
    id: "AI",
    num: "03",
    label: "AI",
    title: "Collaborate & iterate in real time",
    detail:
      "AI structures components, styles the interface, wires logic, and refines every detail based on your feedback.",
    badgeBg: "bg-[#B7A2FF]",
    icon: Cpu,
  },
  {
    id: "APP",
    num: "04",
    label: "APP",
    title: "Watch a working application emerge",
    detail:
      "What lived in your notebook minutes ago is now a live, interactive web application ready to share.",
    badgeBg: "bg-[#2547D0] text-[#F5EBDD]",
    icon: LayoutGrid,
  },
];

export function VibeCodingSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const current = PIPELINE_STEPS[activeStep];

  return (
    <section
      id="about"
      className="relative border-b-2 border-[#1C2541] bg-[#F5EBDD] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT: Editorial Typography */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#2547D0] uppercase">
              01 / THE IDEA
            </p>

            <h2 className="mt-4 font-display text-4xl leading-[0.94] tracking-tight text-[#1C2541] uppercase sm:text-5xl lg:text-[3.75rem]">
              <span className="block">
                <ShutterText
                  text="DON'T JUST"
                  sliceColors={["#2547D0", "#FF603D", "#D8F13D"]}
                />
              </span>
              <span className="mt-1 block text-[#2547D0]">
                <ShutterText
                  text="DREAM IT."
                  sliceColors={["#FF603D", "#D8F13D", "#B7A2FF"]}
                />
              </span>
              <span className="mt-1 inline-block bg-[#D8F13D] px-2.5 py-0.5 text-[#1C2541] border-2 border-[#1C2541]">
                BUILD IT.
              </span>
            </h2>

            <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-[#1C2541]/90 sm:text-lg">
              Vibe coding is about turning your ideas into working applications using AI.
              Learn how to describe what you want, collaborate with AI tools, generate
              code, and bring your imagination to life.
            </p>

            {/* Handwritten annotation & SVG hand-drawn arrow */}
            <div className="mt-8 flex items-start gap-4 border-t-2 border-[#1C2541]/20 pt-6">
              <div className="flex-1">
                <p className="font-hand text-2xl font-bold leading-snug text-[#FF603D]">
                  Think in ideas, not semicolons.
                </p>
                <p className="mt-1 font-body text-sm text-[#1C2541]/75">
                  Click any stage in the transformation pipeline to inspect how an idea
                  evolves into software.
                </p>
              </div>
              <svg
                width="64"
                height="40"
                viewBox="0 0 64 40"
                fill="none"
                aria-hidden="true"
                className="hidden shrink-0 text-[#2547D0] lg:block"
              >
                <path
                  d="M4 28C18 12 38 10 56 20M56 20L46 11M56 20L45 27"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* RIGHT: ContainerTextScroll with IDEA -> PROMPT -> AI -> APP */}
          <div className="lg:col-span-7">
            <ContainerTextScroll
              header={
                <div className="flex flex-wrap items-center justify-between gap-2 border-2 border-[#1C2541] bg-[#FFFFFF] px-4 py-3 shadow-[4px_4px_0_#1C2541]">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    {PIPELINE_STEPS.map((step, idx) => {
                      const isActive = idx === activeStep;
                      return (
                        <React.Fragment key={step.id}>
                          <button
                            type="button"
                            onClick={() => setActiveStep(idx)}
                            className={cn(
                              "cursor-pointer border-2 border-[#1C2541] px-2.5 py-1 font-mono text-xs font-bold tracking-wider transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2547D0]",
                              isActive
                                ? `${step.badgeBg} shadow-[2px_2px_0_#1C2541] -translate-y-0.5`
                                : "bg-[#F5EBDD] text-[#1C2541] hover:bg-[#D8F13D]/60"
                            )}
                          >
                            {step.label}
                          </button>
                          {idx < PIPELINE_STEPS.length - 1 && (
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 text-[#1C2541]/60"
                              aria-hidden="true"
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                  <span className="font-hand text-lg font-bold text-[#2547D0]">
                    interactive flow
                  </span>
                </div>
              }
            >
              <div className="border-2 border-[#1C2541] bg-[#FFFFFF] p-4 shadow-[10px_10px_0_#1C2541] sm:p-6">
                {/* Visual Illustration */}
                <div className="relative overflow-hidden border-2 border-[#1C2541] bg-[#F5EBDD]">
                  {!imgError ? (
                    <img
                      src={vibeIdeaToAppImg}
                      alt="Illustration showing a hand-drawn lightbulb idea transforming through prompt cards into a modern application interface"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-auto w-full object-cover aspect-[4/3]"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#F5EBDD] p-8 font-heading text-xl font-bold text-[#2547D0]">
                      IDEA &rarr; PROMPT &rarr; AI &rarr; APP
                    </div>
                  )}

                  {/* Top-left stage stamp */}
                  <div className="absolute top-3 left-3 border-2 border-[#1C2541] bg-[#D8F13D] px-3 py-1 font-mono text-xs font-bold text-[#1C2541] shadow-[3px_3px_0_#1C2541]">
                    STAGE {current.num} · {current.label}
                  </div>
                </div>

                {/* Active Stage Details Strip */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 flex flex-col gap-3 border-t-2 border-[#1C2541] pt-4 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#1C2541]",
                          current.badgeBg
                        )}
                      >
                        <current.icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-[#1C2541]">
                          {current.title}
                        </h3>
                        <p className="mt-1 font-body text-sm leading-relaxed text-[#1C2541]/80">
                          {current.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </ContainerTextScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
