"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/Reveal";

const services = [
  {
    icon: "📱",
    name: "Mobile App Development",
    desc: "Cross-platform Flutter or native iOS/Android apps. Pixel-perfect UI, optimised performance, ready for App Store and Play Store.",
    tags: ["Flutter", "Swift", "Kotlin"],
  },
  {
    icon: "🌐",
    name: "Web & SaaS Development",
    desc: "Modern Next.js or React web applications with scalable backends, authentication, payments, and real-time features built in.",
    tags: ["Next.js", "React", "Node.js"],
  },
  {
    icon: "🤖",
    name: "AI & Automation",
    desc: "Custom AI integrations, chatbots, recommendation engines, and intelligent automation workflows powered by OpenAI and custom models.",
    tags: ["OpenAI", "LangChain", "Python"],
  },
  {
    icon: "🎨",
    name: "UI/UX Design",
    desc: "Research-driven design that converts. Full Figma prototypes, design systems, and component libraries delivered before dev starts.",
    tags: ["Figma", "Prototyping", "Design System"],
  },
];

export default function Services() {
  return (
    <section
      className="max-w-7xl mx-auto px-5 md:px-20 py-24 md:py-36"
      id="services"
    >
      <div className="mb-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#F5F5F0]">
          One team. The full stack. Zero handoffs.
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {services.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.1}>
            <Card className="h-full group">
              <CardContent className="p-8 flex flex-col h-full">
                <div className="text-3xl mb-5">{s.icon}</div>
                <h3 className="font-display text-lg font-bold text-[#F5F5F0] mb-3">
                  {s.name}
                </h3>
                <p className="font-body text-sm text-[#A0A09A] leading-relaxed mb-6 flex-1">
                  {s.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="surface"
                      className="group-hover:border-[rgba(255,77,0,0.2)] group-hover:text-[#A0A09A] transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
