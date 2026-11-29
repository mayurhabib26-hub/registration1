import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X, Lock } from "lucide-react";
import { cn } from "../../lib/utils";

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { label: "ABOUT", target: "#about" },
  { label: "EXPERIENCE", target: "#experience" },
  { label: "EVENT", target: "#event" },
  { label: "CONTACT", target: "#contact" },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 36);
  });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b-2 border-[#1C2541] bg-[#F5EBDD]/92 backdrop-blur-md py-3"
          : "border-b border-[#1C2541]/15 bg-[#F5EBDD]/75 backdrop-blur-xs py-4"
      )}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Left: Developers Club & JCET Branding */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, "#top")}
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2547D0]"
        >
          <span className="flex h-8 w-8 items-center justify-center border-2 border-[#1C2541] bg-[#2547D0] font-display text-xs text-[#D8F13D] shadow-[2px_2px_0_#1C2541] transition-transform duration-200 group-hover:-translate-y-0.5">
            DC
          </span>
          <span className="font-heading text-sm font-bold tracking-tight text-[#1C2541] sm:text-base">
            Developers Club <span className="text-[#2547D0]">|</span> JCET
          </span>
        </a>

        {/* Right: Desktop Links + Lime Pill */}
        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="Primary Navigation" className="flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.target}
                href={item.target}
                onClick={(e) => handleLinkClick(e, item.target)}
                className="group relative font-heading text-xs font-bold tracking-[0.14em] text-[#1C2541] whitespace-nowrap shrink-0 transition-colors hover:text-[#2547D0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2547D0]"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#FF603D] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <a
            href="#registration-closed"
            onClick={(e) => handleLinkClick(e, "#registration-closed")}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C2541] bg-[#D8F13D] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#1C2541] whitespace-nowrap shrink-0 shadow-[2px_2px_0_#1C2541] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2547D0]"
          >
            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>REGISTRATION CLOSED.</span>
          </a>
        </div>

        {/* Mobile Right: Compact Status + Toggle */}
        <div className="flex items-center gap-2.5 md:hidden">
          <a
            href="#registration-closed"
            onClick={(e) => handleLinkClick(e, "#registration-closed")}
            className="inline-flex items-center gap-1 rounded-full border-2 border-[#1C2541] bg-[#D8F13D] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide text-[#1C2541] whitespace-nowrap shrink-0"
          >
            <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
            <span>CLOSED</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center border-2 border-[#1C2541] bg-[#F5EBDD] text-[#1C2541] shadow-[2px_2px_0_#1C2541]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t-2 border-[#1C2541] bg-[#F5EBDD] px-5 py-5 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.target}
                  href={item.target}
                  onClick={(e) => handleLinkClick(e, item.target)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#1C2541]/15 py-2 font-heading text-base font-bold tracking-wider text-[#1C2541]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#2547D0]">→</span>
                </a>
              ))}
              <a
                href="#registration-closed"
                onClick={(e) => handleLinkClick(e, "#registration-closed")}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#1C2541] bg-[#D8F13D] px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-[#1C2541] shadow-[3px_3px_0_#1C2541]"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>REGISTRATION CLOSED.</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
