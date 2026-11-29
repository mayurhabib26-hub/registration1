/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { Navbar } from "./components/sections/Navbar";
import { HeroSection } from "./components/sections/HeroSection";
import { VibeCodingSection } from "./components/sections/VibeCodingSection";
import { HighlightsSection } from "./components/sections/HighlightsSection";
import { ProcessSection } from "./components/sections/ProcessSection";
import { EventDetailsSection } from "./components/sections/EventDetailsSection";
import { RegistrationClosedSection } from "./components/sections/RegistrationClosedSection";
import { OrganizersSection } from "./components/sections/OrganizersSection";
import { MotionFooter } from "./components/ui/motion-footer";

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = (selector: string) => {
    if (selector === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const element = document.querySelector(selector) as HTMLElement | null;
    if (!element) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset: -64 });
    } else {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5EBDD] text-[#1C2541]">
        <Navbar onNavigate={scrollToTarget} />
        <main>
          <HeroSection />
          <VibeCodingSection />
          <HighlightsSection />
          <ProcessSection />
          <EventDetailsSection />
          <RegistrationClosedSection />
          <OrganizersSection />
        </main>
        <MotionFooter
          onBackToTop={() => scrollToTarget("#top")}
          onNavigate={scrollToTarget}
        />
      </div>
    </MotionConfig>
  );
}
