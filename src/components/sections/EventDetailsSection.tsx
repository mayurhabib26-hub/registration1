import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { ShutterText } from "../ui/shutter-text";

const EVENT_ROWS = [
  {
    index: "01",
    label: "DATE",
    value: "Tuesday, 1 December 2026.",
    icon: Calendar,
    accent: "bg-[#D8F13D]",
  },
  {
    index: "02",
    label: "TIME",
    value: "10:30 AM – 4:30 PM.",
    icon: Clock,
    accent: "bg-[#FF603D] text-[#F5EBDD]",
  },
  {
    index: "03",
    label: "VENUE",
    value: "Lab 112, Jain College of Engineering and Technology, Hubballi.",
    icon: MapPin,
    accent: "bg-[#B7A2FF]",
  },
];

export function EventDetailsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="event"
      className="relative border-b-2 border-[#1C2541] bg-[#F5EBDD] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 gap-8 border-b-2 border-[#1C2541] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#2547D0] uppercase">
              04 / SCHEDULE &amp; VENUE
            </p>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-tight text-[#1C2541] uppercase sm:text-6xl lg:text-[4.75rem]">
              <ShutterText
                text="THE"
                sliceColors={["#2547D0", "#FF603D", "#D8F13D"]}
              />
              <br />
              <span className="text-[#2547D0]">
                <ShutterText
                  text="DETAILS."
                  sliceColors={["#FF603D", "#D8F13D", "#B7A2FF"]}
                />
              </span>
            </h2>
          </div>

          {/* Right Oversized Date Block */}
          <div className="flex flex-col items-start lg:col-span-6 lg:items-end lg:text-right">
            <div className="inline-flex flex-col border-2 border-[#1C2541] bg-[#FFFFFF] px-6 py-5 shadow-[8px_8px_0_#1C2541] sm:px-8 sm:py-6">
              <span className="font-mono text-xs font-bold tracking-[0.22em] text-[#FF603D] uppercase">
                TUESDAY
              </span>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-display text-5xl leading-none text-[#2547D0] tabular-nums sm:text-6xl">
                  01
                </span>
                <span className="font-display text-2xl leading-none text-[#1C2541] uppercase sm:text-3xl">
                  DECEMBER
                </span>
              </div>
              <span className="mt-1 font-display text-2xl leading-none tracking-wider text-[#1C2541] tabular-nums sm:text-3xl">
                2026
              </span>
            </div>
          </div>
        </div>

        {/* Three Structured Editorial Rows */}
        <div className="divide-y-2 divide-[#1C2541] border-b-2 border-[#1C2541]">
          {EVENT_ROWS.map((row, idx) => {
            const Icon = row.icon;
            return (
              <motion.div
                key={row.label}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group grid grid-cols-1 items-center gap-4 py-7 transition-colors hover:bg-[#FFFFFF]/65 sm:px-4 md:grid-cols-12 md:gap-6 md:py-9"
              >
                <div className="flex items-center gap-4 md:col-span-4">
                  <span className="font-display text-3xl text-[#1C2541]/30 tabular-nums sm:text-4xl">
                    {row.index}
                  </span>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center border-2 border-[#1C2541] ${row.accent} shadow-[3px_3px_0_#1C2541] transition-transform duration-200 group-hover:-translate-y-0.5`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-sm font-bold tracking-[0.16em] text-[#2547D0] uppercase">
                    {row.label}
                  </span>
                </div>

                <div className="md:col-span-8">
                  <p className="font-heading text-xl font-bold tracking-tight text-[#1C2541] sm:text-2xl lg:text-3xl">
                    {row.value}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
