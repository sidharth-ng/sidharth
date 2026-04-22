"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  text: string;
  direction?: "forward" | "reverse";
}

export default function Marquee({ text, direction = "forward" }: MarqueeProps) {
  const items = Array(10).fill(text);

  return (
    <div
      className={cn(
        "flex overflow-hidden border-t border-b border-white/7 py-3.5 gap-0",
        direction === "reverse" ? "bg-[#0A0A0A]" : "bg-[#111111]"
      )}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "flex items-center whitespace-nowrap flex-shrink-0 min-w-full",
            direction === "forward" ? "animate-marquee" : "animate-marquee-reverse"
          )}
          style={{ willChange: "transform" }}
        >
          {items.map((item, idx) => (
            <span key={idx} className="flex items-center">
              <span className="font-display text-xs font-bold tracking-[0.2em] text-[#555550] px-6">
                {item}
              </span>
              <span className="text-[#FF4D00] text-base">·</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
