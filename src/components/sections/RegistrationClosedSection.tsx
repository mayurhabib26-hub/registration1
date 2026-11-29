import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Lock, ShieldAlert } from "lucide-react";
import { ShutterText } from "../ui/shutter-text";
import closedGateSealImg from "../../assets/images/closed_gate_seal_1795942887072.jpg";

export function RegistrationClosedSection() {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="registration-closed"
      className="relative overflow-hidden border-b-2 border-[#1C2541] bg-[#FF603D] py-16 text-[#1C2541] sm:py-24 lg:py-28"
    >
      {/* Acid Yellow top hazard tape stripe */}
      <div
        aria-hidden="true"
        className="h-4 w-full border-b-2 border-[#1C2541] opacity-95"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #D8F13D, #D8F13D 14px, #1C2541 14px, #1C2541 28px)",
        }}
      />

      <div className="mx-auto max-w-[1360px] px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* LEFT: Monumental Announcement + Terminal Status Panel */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border-2 border-[#1C2541] bg-[#D8F13D] px-4 py-1.5 font-mono text-xs font-bold tracking-[0.16em] text-[#1C2541] uppercase shadow-[4px_4px_0_#1C2541]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>OFFICIAL NOTICE</span>
            </div>

            <h2 className="mt-6 font-display text-4xl leading-[0.9] tracking-tight text-[#F5EBDD] uppercase sm:text-6xl lg:text-[4.5rem]">
              <ShutterText
                text="SORRY,"
                sliceColors={["#D8F13D", "#1C2541", "#2547D0"]}
              />
              <br />
              <ShutterText
                text="YOU MISSED"
                sliceColors={["#1C2541", "#D8F13D", "#B7A2FF"]}
              />
              <br />
              <ShutterText
                text="THE WINDOW!"
                sliceColors={["#D8F13D", "#2547D0", "#1C2541"]}
              />
            </h2>

            {/* Acid Yellow Stamped Sub-headline */}
            <div className="mt-6 inline-block border-2 border-[#1C2541] bg-[#D8F13D] px-5 py-2.5 shadow-[6px_6px_0_#1C2541] -rotate-1">
              <p className="font-display text-2xl tracking-wide text-[#1C2541] uppercase sm:text-3xl">
                REGISTRATION CLOSED.
              </p>
            </div>

            <div className="mt-7 max-w-xl space-y-3 font-body text-base leading-relaxed font-medium text-[#1C2541] sm:text-lg">
              <p className="font-semibold text-[#F5EBDD]">
                Registrations for WHAT THE CODE?! 2K26 are officially closed. Thank you to
                everyone who showed interest in this experience.
              </p>
              <p className="font-heading text-lg font-bold text-[#1C2541]">
                To everyone who registered, get ready to think, build, experiment, and
                create!
              </p>
            </div>

            {/* Requested Terminal-Inspired Status Panel */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="mt-8 max-w-lg border-2 border-[#1C2541] bg-[#1C2541] p-5 text-[#F5EBDD] shadow-[8px_8px_0_#D8F13D]"
            >
              <div className="flex items-center justify-between border-b border-[#F5EBDD]/20 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#D8F13D]">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>EVENT GATEWAY</span>
                </div>
                {/* Animated status bar indicator */}
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <motion.span
                    animate={
                      shouldReduceMotion ? undefined : { opacity: [0.35, 1, 0.35] }
                    }
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="h-2.5 w-6 bg-[#FF603D]"
                  />
                  <span className="font-mono text-[10px] tracking-widest text-[#FF603D] uppercase">
                    LOCKED
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2 font-mono text-sm sm:text-base">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="text-[#B7A2FF]">EVENT:</span>
                  <span className="font-bold text-[#F5EBDD]">WHAT THE CODE?! 2K26</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="text-[#B7A2FF]">STATUS:</span>
                  <span className="font-bold text-[#D8F13D]">REGISTRATION_CLOSED</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="text-[#B7A2FF]">REGISTRATION:</span>
                  <span className="font-bold text-[#FF603D]">CLOSED</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Illustrated Sealed Gate / Padlock Visual */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none"
          >
            <div className="relative border-2 border-[#1C2541] bg-[#F5EBDD] p-4 shadow-[12px_12px_0_#1C2541]">
              <div className="mb-3 flex items-center justify-between border-b-2 border-[#1C2541] pb-2">
                <span className="font-mono text-xs font-bold tracking-wider text-[#1C2541] uppercase">
                  SEALED_ENTRY_2K26
                </span>
                <span className="font-hand text-lg font-bold text-[#2547D0]">
                  see you next edition!
                </span>
              </div>

              <div className="overflow-hidden border-2 border-[#1C2541] bg-[#FF603D]">
                {!imgError ? (
                  <img
                    src={closedGateSealImg}
                    alt="Bold architectural padlock sealing a yellow hazard-striped event envelope"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-auto w-full object-cover aspect-square"
                  />
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center bg-[#FF603D] p-8 text-[#1C2541]">
                    <Lock className="h-20 w-20" />
                    <p className="mt-4 font-display text-2xl uppercase">
                      REGISTRATION CLOSED
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
