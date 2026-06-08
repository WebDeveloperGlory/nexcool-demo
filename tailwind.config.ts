import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    black: "#0a0c10",
                    charcoal: "#0f1117",
                    surface: "#161b27",
                    card: "#1c2333",
                    border: "#252d3d",
                    muted: "#6b7a99",
                    steel: "#3b82f6",
                    "steel-light": "#60a5fa",
                    "steel-dark": "#1d4ed8",
                    ice: "#e8f1ff",
                    white: "#f4f7ff",
                    success: "#22c55e",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "system-ui", "sans-serif"],
                display: ["var(--font-sora)", "system-ui", "sans-serif"],
            },
            backgroundImage: {
                "grid-pattern":
                    "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
                "hero-gradient":
                    "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.15) 0%, transparent 70%)",
                "card-shine":
                    "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%)",
            },
            backgroundSize: {
                "grid-pattern": "48px 48px",
            },
            boxShadow: {
                "steel-glow": "0 0 40px rgba(59,130,246,0.15)",
                "card": "0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.3)",
                "card-hover": "0 4px 6px rgba(0,0,0,0.4), 0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(59,130,246,0.2)",
            },
            animation: {
                "fade-up": "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both",
                "fade-in": "fadeIn 0.4s ease both",
                "slide-in": "slideIn 0.5s cubic-bezier(0.16,1,0.3,1) both",
                "pulse-slow": "pulse 3s ease-in-out infinite",
            },
            keyframes: {
                fadeUp: {
                    from: { opacity: "0", transform: "translateY(24px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                fadeIn: {
                    from: { opacity: "0" },
                    to: { opacity: "1" },
                },
                slideIn: {
                    from: { opacity: "0", transform: "translateX(-16px)" },
                    to: { opacity: "1", transform: "translateX(0)" },
                },
            },
        },
    },
    plugins: [],
};

export default config;