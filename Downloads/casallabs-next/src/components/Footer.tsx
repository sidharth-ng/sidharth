import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/7 bg-[#111] px-5 md:px-20 pt-12 pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-8 mb-10">
          <div>
            <span className="font-display text-xl font-extrabold tracking-widest text-[#F5F5F0]">
              CASALABS
            </span>
            <p className="text-sm text-[#555550] mt-2 font-body">
              Premium App Development Agency
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-sm text-[#A0A09A] mb-2 font-body">Want to work together?</p>
            <Link
              href="mailto:hello@casalabs.dev"
              className="font-display text-2xl font-extrabold text-[#F5F5F0] hover:text-[#FF4D00] transition-colors"
            >
              Let&apos;s Connect!
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#555550] font-body">
          <span>© 2026 CASALABS — All rights reserved.</span>
          <div className="flex gap-5">
            {[
              { label: "Instagram", href: "https://instagram.com/" },
              { label: "LinkedIn", href: "https://linkedin.com/" },
              { label: "Email", href: "mailto:hello@casalabs.dev" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                className="hover:text-[#F5F5F0] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
