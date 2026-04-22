"use client";

import Reveal from "@/components/Reveal";

const steps = [
  {
    num: "01",
    title: "Discovery Call",
    desc: "We deep-dive into your idea, define scope, validate assumptions, and create a precise technical roadmap — all in one focused session.",
    arrow: "→",
  },
  {
    num: "02",
    title: "Design Sprint",
    desc: "High-fidelity Figma designs crafted within days. Every screen, every interaction, every edge case resolved before a single line of code.",
    arrow: "→",
  },
  {
    num: "03",
    title: "Build & Ship",
    desc: "Agile 2-week sprints with daily updates. We build fast, test rigorously, and iterate based on your feedback until it's launch-ready.",
    arrow: "→",
  },
  {
    num: "04",
    title: "Launch & Scale",
    desc: "App Store submission, server setup, monitoring, and post-launch support included. We don't disappear after deployment.",
    arrow: "✓",
    isLast: true,
  },
];

export default function Process() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-20 py-24 md:py-36" id="process">
      <div className="mb-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#F5F5F0]">
          From idea to App Store. Our exact process.
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/7 rounded-2xl overflow-hidden bg-[#161616]">
        {steps.map((step, i) => (
          <Reveal key={step.num} delay={i * 0.1}>
            <div className="relative p-8 md:p-9 border-b lg:border-b-0 lg:border-r border-white/7 last:border-0 hover:bg-[#1e1e1e] transition-colors group h-full">
              {/* Step number */}
              <div className="font-display text-xs font-extrabold tracking-[0.15em] text-[#FF4D00] mb-5">
                {step.num}
              </div>

              {/* Arrow */}
              <div
                className={`absolute top-8 right-5 text-lg transition-all duration-300 group-hover:translate-x-1 ${
                  step.isLast ? "text-[#FF4D00]" : "text-[#555550] group-hover:text-[#FF4D00]"
                }`}
              >
                {step.arrow}
              </div>

              <h3 className="font-display text-base font-bold text-[#F5F5F0] mb-3">
                {step.title}
              </h3>
              <p className="font-body text-sm text-[#A0A09A] leading-relaxed">
                {step.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
