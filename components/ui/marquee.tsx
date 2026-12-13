"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  repeat?: number;
  duration?: number;
  fontSize?: "sm" | "md" | "lg" | "xl" | "2xl";
}

const fontSizeClasses = {
  sm: "text-3xl sm:text-4xl",
  md: "text-4xl sm:text-5xl md:text-6xl",
  lg: "text-5xl sm:text-6xl md:text-7xl",
  xl: "text-6xl sm:text-7xl md:text-8xl",
  "2xl": "text-6xl sm:text-8xl md:text-9xl",
};

export const Marquee = React.forwardRef<HTMLDivElement, MarqueeProps>(
  ({ className, text, repeat = 4, duration = 26, fontSize = "lg", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("relative w-full overflow-hidden py-6 bg-transparent select-none", className)}
        {...props}
      >
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#2329A8] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#2329A8] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, ease: "linear", duration }}
        >
          {[...Array(repeat * 2)].map((_, index) => (
            <div key={index} className="flex items-center mx-4">
              <span
                className={cn(
                  fontSizeClasses[fontSize],
                  "font-extrabold px-4 uppercase tracking-tight text-[#F2E7E1]/20"
                )}
              >
                {text}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    );
  }
);

Marquee.displayName = "Marquee";
