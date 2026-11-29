import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { ShutterText } from "../ui/shutter-text";
import { Spotlight } from "../ui/spotlight";

const ORGANIZERS = [
  {
    initial: "S",
    name: "SRUJAN",
    phoneDisplay: "9663341218",
    whatsappUrl: "https://wa.me/919663341218",
    telUrl: "tel:+919663341218",
    cardBg: "bg-[#F5EBDD]",
    initialBg: "bg-[#2547D0] text-[#D8F13D]",
    shadow: "shadow-[8px_8px_0_#2547D0]",
    spotlight: "rgba(37, 71, 208, 0.14)",
  },
  {
    initial: "Z",
    name: "ZEESHAN",
    phoneDisplay: "7483462669",
    whatsappUrl: "https://wa.me/917483462669",
    telUrl: "tel:+917483462669",
    cardBg: "bg-[#B7A2FF]/35",
    initialBg: "bg-[#FF603D] text-[#F5EBDD]",
    shadow: "shadow-[8px_8px_0_#FF603D]",
    spotlight: "rgba(255, 96, 61, 0.16)",
  },
];

export function OrganizersSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative bg-[#FFFFFF] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#1C2541] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-[#2547D0] uppercase">
              05 / ORGANIZERS
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[0.92] tracking-tight text-[#1C2541] uppercase sm:text-5xl lg:text-6xl">
              <ShutterText
                text="LET'S"
                sliceColors={["#2547D0", "#FF603D", "#D8F13D"]}
              />{" "}
              <span className="text-[#FF603D]">
                <ShutterText
                  text="CONNECT."
                  sliceColors={["#D8F13D", "#2547D0", "#B7A2FF"]}
                />
              </span>
            </h2>
          </div>

          <p className="max-w-sm font-body text-sm font-medium text-[#1C2541]/80 md:text-right">
            Questions about the workshop venue, schedule, or Developers Club at JCET?
            Reach out directly to our student coordinators.
          </p>
        </div>

        {/* Two Editorial Contact Blocks */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {ORGANIZERS.map((org, idx) => (
            <motion.div
              key={org.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <Spotlight
                spotlightColor={org.spotlight}
                className={`border-2 border-[#1C2541] ${org.cardBg} p-6 ${org.shadow} sm:p-8`}
              >
                <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-5">
                    {/* Large Geometric Monogram */}
                    <div
                      className={`relative flex h-20 w-20 shrink-0 items-center justify-center border-2 border-[#1C2541] ${org.initialBg} font-display text-5xl shadow-[4px_4px_0_#1C2541] sm:h-24 sm:w-24 sm:text-6xl`}
                    >
                      {org.initial}
                      <span
                        aria-hidden="true"
                        className="absolute -top-2 -right-2 h-4 w-4 border-2 border-[#1C2541] bg-[#D8F13D]"
                      />
                    </div>

                    <div>
                      <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#2547D0] uppercase">
                        COORDINATOR
                      </p>
                      <h3 className="mt-1 font-display text-3xl tracking-tight text-[#1C2541] uppercase sm:text-4xl">
                        {org.name}
                      </h3>
                      <a
                        href={org.telUrl}
                        className="mt-1 inline-flex items-center gap-2 font-mono text-lg font-bold text-[#1C2541] tabular-nums underline-offset-4 hover:text-[#2547D0] hover:underline sm:text-xl"
                      >
                        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{org.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#1C2541] pt-5">
                  <a
                    href={org.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-2.5 border-2 border-[#1C2541] bg-[#D8F13D] px-5 py-2.5 font-heading text-sm font-bold tracking-wider text-[#1C2541] uppercase shadow-[4px_4px_0_#1C2541] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#2547D0] hover:text-[#F5EBDD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2547D0]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp +91 {org.phoneDisplay}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={org.telUrl}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs font-bold tracking-wider text-[#1C2541] uppercase underline-offset-4 hover:text-[#FF603D] hover:underline"
                  >
                    <span>Call Direct</span>
                    <span>&rarr;</span>
                  </a>
                </div>
              </Spotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
