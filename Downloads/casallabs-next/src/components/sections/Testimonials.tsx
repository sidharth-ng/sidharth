"use client";

import { Card, CardContent } from "@/components/ui/card";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    initials: "MV",
    name: "Michiel V.",
    role: "Founder, Amsterdam 🇳🇱",
    text: "CasaLabs delivered our dating app in under 6 weeks. The UI was stunning and backend rock-solid. Couldn't recommend more highly.",
  },
  {
    initials: "SK",
    name: "Sophie K.",
    role: "CEO, London 🇬🇧",
    text: "Fast, professional, and genuinely talented. They turned my messy Notion doc into a shipped product. Incredible team.",
  },
  {
    initials: "RP",
    name: "Raj P.",
    role: "CTO, Bangalore 🇮🇳",
    text: "Our SaaS MVP launched in 45 days. The AI integration they built saved us months of R&D. Top-tier execution.",
  },
  {
    initials: "EK",
    name: "Elena K.",
    role: "Founder, Athens 🇬🇷",
    text: "From wireframe to App Store in 8 weeks. CasaLabs handled everything — design, dev, and deployment. Zero handoffs, all accountability.",
  },
];

export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-20 py-24 md:py-36">
      <div className="mb-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#F5F5F0]">
          Real clients. Real results.
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <Card className="h-full cursor-default">
              <CardContent className="p-7 flex flex-col h-full">
                <div className="text-[#FF4D00] tracking-[3px] text-sm mb-4">★★★★★</div>
                <p className="font-body text-sm text-[#A0A09A] leading-relaxed flex-1 mb-6">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[rgba(255,77,0,0.12)] border border-[rgba(255,77,0,0.4)] flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-xs font-bold text-[#FF4D00]">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-[#F5F5F0]">
                      {t.name}
                    </div>
                    <div className="font-body text-xs text-[#555550]">{t.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
