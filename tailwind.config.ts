import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#ffffff",
        mist: "#f7f7f5",
        ink: "#0b0c0e",
        body: "#3d4046",
        muted: "#6b7078",
        line: "#e8e7e3",
        "line-strong": "#d7d6d1",
        accent: "#2444e5",
        "accent-soft": "#eef1fd",
        "accent-line": "#c8d2fa",
      },
      fontFamily: {
        sans: ["var(--font-figtree)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { shell: "1180px" },
      transitionTimingFunction: { out: "cubic-bezier(0.22,1,0.36,1)" },
    },
  },
  plugins: [],
};

export default config;
