"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-5 md:px-20 pt-28 pb-20">
      {/* Background glow */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl">
        <motion.div {...fadeUp(0.15)}>
          <span className="inline-flex items-center gap-2 bg-[#161616] border border-white/7 rounded-full px-4 py-2 text-sm text-[#A0A09A] font-body mb-8">
            Trusted by founders in 🇳🇱 🇬🇷 🇦🇺 🇮🇳 🇬🇧
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.25)}
          className="font-display text-5xl md:text-7xl font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F5F5F0] mb-6"
        >
          Your app idea,{" "}
          <em className="not-italic text-[#FF4D00]">launch-ready</em>
          <br />
          in 60 days.
        </motion.h1>

        <motion.p
          {...fadeUp(0.35)}
          className="font-body text-lg md:text-xl text-[#A0A09A] max-w-xl mx-auto mb-10 leading-relaxed"
        >
          We design, build, and ship production-ready mobile apps and SaaS
          products — so you can start acquiring users, not managing developers.
        </motion.p>

        <motion.div
          {...fadeUp(0.45)}
          className="flex items-center justify-center gap-3 flex-wrap"
        >
          <Button asChild size="lg">
            <Link href="#contact">Book a Free Strategy Call</Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link href="#process">See How We Build</Link>
          </Button>
        </motion.div>
      </div>

      {/* Device Mockups */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-5xl h-[420px] mt-16 hidden lg:block"
      >
        {/* Laptop */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[62%] z-20">
          <div className="w-full aspect-[16/10] bg-[#161616] rounded-t-xl border-2 border-[#2a2a2a] overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
            {/* Laptop screen UI */}
            <div className="w-full h-full bg-[#0a0a0a] flex flex-col">
              <div className="h-5 bg-[#111] border-b border-[#1a1a1a] flex-shrink-0" />
              <div className="flex flex-1">
                <div className="w-[20%] bg-[#0d0d0d] border-r border-[#1a1a1a] flex flex-col gap-2 p-2">
                  {[true, false, false, false].map((active, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-sm ${active ? "bg-[rgba(255,77,0,0.6)]" : "bg-[#1e1e1e]"}`}
                    />
                  ))}
                </div>
                <div className="flex-1 flex flex-col gap-2 p-2">
                  <div className="flex-1 rounded bg-gradient-to-br from-[#181818] to-[#111]" />
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className={`flex-1 h-4 rounded ${i === 0 ? "bg-[rgba(255,77,0,0.15)]" : "bg-[#181818]"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-[110%] h-3 -ml-[5%] bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a] rounded-b" />
          <div className="w-[30%] h-2 mx-auto bg-[#1e1e1e] rounded-b-lg" />
        </div>

        {/* Tablet */}
        <div className="absolute left-[2%] bottom-[60px] w-[22%] z-30">
          <div className="w-full aspect-[3/4] bg-[#161616] rounded-2xl border-[2.5px] border-[#252525] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
            <div className="w-full h-full bg-[#0f0f0f] p-2 flex flex-col gap-1.5">
              <div className="h-1.5 w-[60%] bg-[#1e1e1e] rounded" />
              <div className="grid grid-cols-2 gap-1 flex-1">
                <div className="row-span-2 bg-gradient-to-br from-[#1e1e1e] to-[#161616] rounded" />
                <div className="bg-[#181818] rounded" />
                <div className="bg-[#181818] rounded" />
              </div>
              <div className="flex flex-col gap-1">
                {[100, 75, 55].map((w, i) => (
                  <div key={i} className="h-1 bg-[#1d1d1d] rounded" style={{ width: `${w}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div className="absolute right-[2%] bottom-[40px] w-[11%] z-30 flex flex-col items-center gap-1.5">
          <div className="w-full aspect-[9/19] bg-[#161616] rounded-[18px] border-2 border-[#252525] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
            <div className="w-full h-full bg-[#0f0f0f] p-1.5 flex flex-col gap-1">
              <div className="h-1 w-1/2 mx-auto bg-[#1a1a1a] rounded-full" />
              <div className="h-[35%] bg-gradient-to-br from-[rgba(255,77,0,0.2)] to-[#181818] rounded" />
              <div className="flex gap-1">
                <div className="flex-1 h-6 bg-[#1a1a1a] rounded" />
                <div className="flex-1 h-6 bg-[#1a1a1a] rounded" />
              </div>
              {[100, 80, 60].map((w, i) => (
                <div key={i} className="h-1 bg-[#1d1d1d] rounded" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
          <div className="w-7 h-1 bg-[#2a2a2a] rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
