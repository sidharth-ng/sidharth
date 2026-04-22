"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import Reveal from "@/components/Reveal";

const projects = [
  {
    tag: "Mobile App",
    name: "Spark — Dating App",
    desc: "Flutter-based dating app with real-time matching, video profiles, and AI-powered compatibility scoring.",
    tech: ["Flutter", "Firebase", "OpenAI"],
    bgClass: "from-[#1a0a05] via-[#2a1205] to-[#1a0a05]",
    preview: "dating",
  },
  {
    tag: "SaaS",
    name: "Vitalize — Health SaaS",
    desc: "AI-powered wellness dashboard with wearable integrations and personalised health insights.",
    tech: ["Next.js", "Node.js", "ML"],
    bgClass: "from-[#0a1a12] via-[#051a0f] to-[#0a1a12]",
    preview: "health",
  },
  {
    tag: "EdTech",
    name: "Learnify — LMS Platform",
    desc: "Full-stack learning management system with live classes, quizzes, and certificate generation.",
    tech: ["React", "Django", "WebRTC"],
    bgClass: "from-[#0a0a1a] via-[#05051a] to-[#0a0a1a]",
    preview: "edtech",
  },
];

function DatingPreview() {
  return (
    <div className="w-[55%]">
      <div className="bg-[#111] rounded-2xl border border-[#2a2a2a] p-3 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
        <div className="bg-[#1a1a1a] rounded-xl p-2.5 flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-[rgba(255,77,0,0.12)] border border-[rgba(255,77,0,0.4)] flex-shrink-0" />
          <div className="flex flex-col gap-1 flex-1">
            <div className="h-1.5 w-[70%] bg-[#2a2a2a] rounded" />
            <div className="h-1 w-[45%] bg-[#222] rounded" />
          </div>
        </div>
        <div className="flex gap-2 justify-center">
          <div className="w-9 h-9 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-[#666] text-sm">✕</div>
          <div className="w-9 h-9 rounded-full bg-[rgba(255,77,0,0.2)] border border-[rgba(255,77,0,0.4)] flex items-center justify-center text-[#FF4D00] text-sm">♥</div>
        </div>
      </div>
    </div>
  );
}

function HealthPreview() {
  return (
    <div className="w-[80%]">
      <div className="bg-[#111] rounded-xl border border-[#1e1e1e] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
        <div className="h-5 bg-[#111] border-b border-[#1a1a1a]" />
        <div className="p-2 flex flex-col gap-1.5">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`flex-1 h-5 rounded ${i === 0 ? "border border-[rgba(255,77,0,0.3)] bg-transparent" : "bg-[#161616]"}`} />
            ))}
          </div>
          <div className="h-10 bg-[#111] rounded border border-[#1e1e1e] relative overflow-hidden">
            <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-t from-[rgba(255,77,0,0.2)] to-transparent"
              style={{ clipPath: "polygon(0 60%,15% 40%,30% 55%,50% 20%,70% 35%,85% 10%,100% 25%,100% 100%,0 100%)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function EdtechPreview() {
  return (
    <div className="w-[65%]">
      <div className="bg-[#111] rounded-xl border border-[#2a2a2a] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
        <div className="h-12 bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1e]" />
        <div className="p-2 flex flex-col gap-1.5">
          <div className="h-1.5 bg-[#2a2a2a] rounded w-[80%]" />
          <div className="h-1 bg-[#222] rounded w-[55%]" />
          <div className="h-1 bg-[#1e1e1e] rounded w-full mt-1">
            <div className="h-full w-[65%] bg-[#FF4D00] rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}

const previewMap: Record<string, React.ReactNode> = {
  dating: <DatingPreview />,
  health: <HealthPreview />,
  edtech: <EdtechPreview />,
};

export default function Projects() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-20 py-24 md:py-36">
      <div className="mb-16">
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#F5F5F0]">
          Our best work. Shipped and live.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1}>
            <Card className="overflow-hidden h-full flex flex-col">
              {/* Visual */}
              <div className={`aspect-[4/3] relative flex items-center justify-center bg-gradient-to-br ${p.bgClass}`}>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,77,0,0.15),transparent_70%)]" />
                <div className="relative z-10">{previewMap[p.preview]}</div>
              </div>

              {/* Info */}
              <div className="p-5 flex flex-col flex-1">
                <Badge className="self-start mb-3">{p.tag}</Badge>
                <h3 className="font-display text-base font-bold text-[#F5F5F0] mb-2">{p.name}</h3>
                <p className="font-body text-sm text-[#A0A09A] leading-relaxed mb-4 flex-1">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <Badge key={t} variant="surface">{t}</Badge>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
