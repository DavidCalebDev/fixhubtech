import type { Config } from "tailwindcss";
import { withUt } from "uploadthing/tw";

const config = withUt({
    darkMode: ["class"],
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./features/**/*.{ts,tsx}",
        "./lib/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                brand: {
                    ink: "#171622",
                    paper: "#fbf8f3",
                    blue: "#4857f5",
                    purple: "#a58cff",
                    lavender: "#f0edff",
                    lavenderDeep: "#e9e7ff",
                    yellow: "#ffdf69",
                    pink: "#ffc8d8",
                    mint: "#bcebdc",
                    muted: "#706e7a",
                    line: "#e8e2dc",
                    indigo: "#4857f5",
                    cyan: "#329b81",
                    violet: "#a58cff",
                    navy: "#171622",
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 6px)",
                sm: "calc(var(--radius) - 12px)",
            },
            fontFamily: {
                sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
                display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
            },
            boxShadow: {
                pill: "0 7px 0 #d6d4fa",
                "pill-hover": "0 10px 0 #d6d4fa",
                "pill-light": "0 7px 0 #e8e3dc",
                "pill-dark": "0 7px 0 #d8d2ca",
                "card-soft": "0 18px 45px rgba(59, 50, 114, 0.05)",
                "card-hover": "0 18px 38px rgba(36, 32, 58, 0.08)",
            },
            keyframes: {
                "fade-in": {
                    "0%": { opacity: "0", transform: "translateY(16px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "slide-up": {
                    "0%": { opacity: "0", transform: "translateY(24px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "glow-pulse": {
                    "0%, 100%": { opacity: "0.4" },
                    "50%": { opacity: "0.8" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
            },
            animation: {
                "fade-in": "fade-in 0.6s ease-out forwards",
                "slide-up": "slide-up 0.8s ease-out forwards",
                "glow-pulse": "glow-pulse 3s ease-in-out infinite",
                shimmer: "shimmer 2s ease-in-out infinite",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
            },
            maxWidth: {
                container: "1160px",
            },
        },
    },
    plugins: [],
});

export default config;
