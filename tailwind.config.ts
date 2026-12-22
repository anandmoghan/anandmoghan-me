import type { Config } from "tailwindcss";

// Colours point at CSS variables so utility classes follow the shared tokens
// (tokens.css of @anandmoghan/global-design) and the light/dark theme.
// Wraps a CSS variable so opacity modifiers (bg-background/80, hover:bg-muted/20)
// work; Tailwind 3 cannot apply them to a bare var().
const withAlpha = (variable: string) =>
  `color-mix(in srgb, var(${variable}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./node_modules/@anandmoghan/global-design/react/**/*.{ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Role names from the shared tokens. `accent` is the fill
        // (bg-accent, border-accent, ring-accent), `accent-ink` is the text-safe colour.
        paper: withAlpha("--paper"),
        ink: {
          DEFAULT: withAlpha("--ink"),
          2: withAlpha("--ink-2"),
          3: withAlpha("--ink-3"),
        },
        surface: withAlpha("--surface"),
        "surface-2": withAlpha("--surface-2"),
        rule: withAlpha("--rule"),
        "rule-strong": withAlpha("--rule-strong"),
        danger: withAlpha("--danger"),
        // Short names used by the shared components.
        background: withAlpha("--paper"),
        foreground: withAlpha("--ink"),
        subtle: withAlpha("--surface-2"),
        muted: {
          DEFAULT: withAlpha("--ink-3"),
          foreground: withAlpha("--ink"),
        },
        border: withAlpha("--rule"),
        accent: {
          DEFAULT: withAlpha("--accent-fill"),
          ink: withAlpha("--accent-ink"),
          foreground: withAlpha("--on-accent"),
        },
        destructive: {
          DEFAULT: withAlpha("--danger"),
          foreground: withAlpha("--on-danger"),
        },
        success: {
          DEFAULT: withAlpha("--ok"),
          foreground: withAlpha("--paper"),
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        serif: ['var(--font-serif)'],
        mono: ['var(--font-mono)'],
      },
      boxShadow: {
        // Only things that float (sheets, menus) carry a shadow.
        float: "var(--shadow-float)",
      },
      // One 2px radius for every surface; `rounded-full` stays round for dots only.
      borderRadius: {
        DEFAULT: "var(--r)",
        sm: "var(--r)",
        md: "var(--r)",
        lg: "var(--r)",
        xl: "var(--r)",
        "2xl": "var(--r)",
        "3xl": "var(--r)",
      },
    },
  },
  plugins: [],
};

export default config;
