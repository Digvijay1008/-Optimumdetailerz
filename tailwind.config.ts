import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0F1215",
        carbon: "#161A1F",
        elevated: "#1E2329",
        chalk: "#EEEDE8",
        "chalk-ink": "#14171A",
        "chalk-muted": "#525861",
        "soft-white": "#F4F3EF",
        silver: "#A8AEB6",
        "muted-silver": "#7E858F",
        orange: {
          brand: "#C45A2C",
          hover: "#B04E23",
        },
        gold: {
          brand: "#C5A56A",
          muted: "rgba(197, 165, 106, 0.35)",
        },
      },
      fontFamily: {
        display: ["var(--font-outfit)", "sans-serif"],
        body: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      borderRadius: {
        sm: "2px",
        DEFAULT: "2px",
        md: "4px",
        lg: "8px",
      },
      maxWidth: {
        container: "var(--site-max-width)",
      },
      boxShadow: {
        "glow-orange": "0 0 35px -5px rgba(255, 92, 0, 0.25)",
        "glow-subtle": "0 0 40px -10px rgba(255, 255, 255, 0.05)",
        "hairline-t": "inset 0 1px 0 0 rgba(255, 255, 255, 0.1)",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      fontSize: {
        "hero-display": ["clamp(48px, 6vw, 82px)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "hero-editorial": ["clamp(40px, 5vw, 68px)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display": ["clamp(56px, 5vw, 88px)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "h2": ["clamp(42px, 4vw, 68px)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "h3": ["clamp(24px, 2vw, 34px)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "marquee": "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
