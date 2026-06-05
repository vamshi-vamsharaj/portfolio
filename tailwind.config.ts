import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./providers/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:      "#fafafa",
        bg2:     "#f5f5f7",
        surface: "#ffffff",
        accent: {
          DEFAULT: "#4f46e5",
          soft:    "rgba(79,70,229,0.08)",
          glow:    "rgba(79,70,229,0.15)",
        },
        text: {
          1: "#0a0a0a",
          2: "#3a3a3c",
          3: "#86868b",
        },
        emerald: { DEFAULT: "#059669" },
        violet:  { DEFAULT: "#7c3aed" },
        indigo:  { DEFAULT: "#4f46e5" },
        cyan:    { DEFAULT: "#0891b2" },
      },
      fontFamily: {
        // Must match exact Google Font names
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans:  ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:  ['"Geist Mono"', 'monospace'],
      },
      borderRadius: {
        sm:      "10px",
        DEFAULT: "16px",
        lg:      "24px",
      },
      boxShadow: {
        sm:     "0 1px 3px rgba(0,0,0,0.06),0 1px 2px rgba(0,0,0,0.04)",
        DEFAULT:"0 4px 16px rgba(0,0,0,0.06),0 2px 6px rgba(0,0,0,0.04)",
        lg:     "0 20px 60px rgba(0,0,0,0.08),0 8px 24px rgba(0,0,0,0.05)",
        xl:     "0 40px 100px rgba(0,0,0,0.10),0 16px 40px rgba(0,0,0,0.06)",
        accent: "0 8px 24px rgba(79,70,229,0.35)",
      },
      animation: {
        "float1": "float1 6s ease-in-out infinite",
        "float2": "float2 7s ease-in-out infinite 1s",
        "float3": "float3 5s ease-in-out infinite 0.5s",
        "blink":  "blink 2s ease-in-out infinite",
        "pulse-glow": "pulse 8s ease-in-out infinite",
        "bounce-scroll": "bounce 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
