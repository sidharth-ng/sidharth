"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 md:px-20 py-28 md:py-40"
    >
      {/* Background glows */}
      <div className="absolute inset-0 bg-cta-glow pointer-events-none" />
      <div className="absolute top-[-60px] left-[10%] w-60 h-60 rounded-full bg-[radial-gradient(circle,rgba(255,77,0,0.08),transparent)] animate-orb-float pointer-events-none" />
      <div className="absolute bottom-[-40px] right-[15%] w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(255,77,0,0.06),transparent)] animate-orb-float-delayed pointer-events-none" />

      <Reveal>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="font-display text-xs font-extrabold tracking-[0.25em] text-[#FF4D00] mb-5">
            BUILD WITH US
          </div>

          <h2 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#F5F5F0] mb-5">
            Your idea is good.
            <br />
            Let&apos;s make sure it gets built right.
          </h2>

          <p className="font-body text-base md:text-lg text-[#A0A09A] max-w-lg mx-auto mb-10 leading-relaxed">
            Most app ideas die in a Notion doc. Share yours — and get a clear
            scope, timeline, and quote in 24 hours. Free, no pressure.
          </p>

          <Button asChild size="lg" className="text-base px-10 py-6 h-auto">
            <Link href="mailto:hello@casalabs.dev">Let&apos;s Build!</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
