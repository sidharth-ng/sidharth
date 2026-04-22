import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#FF4D00",
          dim: "rgba(255,77,0,0.12)",
          glow: "rgba(255,77,0,0.35)",
        },
        surface: "#111111",
        card: "#161616",
        "card-hover": "#1E1E1E",
        border: "rgba(255,255,255,0.07)",
        "border-hover": "rgba(255,77,0,0.4)",
        muted: "#555550",
      },
      fontFamily: {
        display: ["var(--font-syne)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      borderRadius: {
        pill: "999px",
        xl: "20px",
        "2xl": "28px",
      },
      keyframes: {
        "marquee-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "marquee-scroll-reverse": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "orb-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
      animation: {
        "marquee": "marquee-scroll 18s linear infinite",
        "marquee-reverse": "marquee-scroll-reverse 22s linear infinite",
        "fade-up": "fade-up 1s cubic-bezier(0.16,1,0.3,1) both",
        "orb-float": "orb-float 6s ease-in-out infinite",
        "orb-float-delayed": "orb-float 6s ease-in-out -3s infinite",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,77,0,0.10) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 80% 60%, rgba(255,77,0,0.05) 0%, transparent 60%)",
        "cta-glow":
          "radial-gradient(ellipse at 50% 50%, rgba(255,77,0,0.12) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};
export default config;
