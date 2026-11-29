import React from "react";
import { cn } from "../../lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  durationSeconds?: number;
  repeat?: number;
}

export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
  durationSeconds = 26,
  repeat = 4,
}: MarqueeProps) {
  return (
    <div
      className={cn("group flex overflow-hidden select-none", className)}
      style={{ "--marquee-duration": `${durationSeconds}s` } as React.CSSProperties}
    >
      <div
        className={cn(
          "flex shrink-0 items-center",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover && "pause-on-hover"
        )}
      >
        {Array.from({ length: repeat }).map((_, idx) => (
          <div key={idx} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "flex shrink-0 items-center",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          pauseOnHover && "pause-on-hover"
        )}
      >
        {Array.from({ length: repeat }).map((_, idx) => (
          <div key={`dup-${idx}`} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
