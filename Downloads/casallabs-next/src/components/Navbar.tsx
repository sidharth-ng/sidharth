"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop */}
      <nav
        className={cn(
          "fixed top-5 left-1/2 -translate-x-1/2 z-50 hidden md:flex",
          "w-[calc(100%-48px)] max-w-6xl h-[68px]",
          "items-center justify-between px-6",
          "rounded-2xl border backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "bg-[rgba(10,10,10,0.95)] border-white/10 shadow-[0_4px_40px_rgba(0,0,0,0.6)]"
            : "bg-[rgba(10,10,10,0.75)] border-white/7"
        )}
      >
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display text-lg font-extrabold tracking-widest text-[#F5F5F0]">
            CASALABS
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {[
            { label: "Instagram", href: "https://instagram.com/" },
            { label: "LinkedIn", href: "https://linkedin.com/" },
            { label: "Email", href: "mailto:hello@casalabs.dev" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              className="px-3 py-1.5 rounded-full text-sm text-[#A0A09A] hover:text-[#F5F5F0] hover:bg-white/5 transition-colors font-body"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Button asChild size="default">
          <Link href="#contact">Let&apos;s Build!</Link>
        </Button>
      </nav>

      {/* Mobile */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex md:hidden h-[60px] items-center justify-between px-5 bg-[rgba(10,10,10,0.95)] border-b border-white/7 backdrop-blur-xl">
        <span className="font-display text-base font-extrabold tracking-widest text-[#F5F5F0]">
          CASALABS
        </span>
        <Button asChild size="sm">
          <Link href="#contact">Let&apos;s Build!</Link>
        </Button>
      </nav>
    </>
  );
}
