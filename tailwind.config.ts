import type { Config } from "tailwindcss";

/**
 * Дизайн-токены v2. Имена намеренно совпадают с v1: все десять демо-инструментов
 * (src/components/<app>/*Tool.tsx) собраны на этих же токенах и общих классах из
 * globals.css, поэтому смена значений перекрашивает их без правки их JSX.
 * Переименование токена = ручная правка ~65 мест, поэтому меняем только значения.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Дизайн-токены v3 «Список дел»: сосновая доска вместо slate, маркер
        // вместо indigo. Имена прежние — на них собраны десять демо-инструментов.
        // Текст: тёплый «меловой» белый, чистый #FFF на тёмном звенит.
        primary: "#F2F0E6",
        "primary-light": "#CBD3C8",
        secondary: "#93A39A",
        // Жёлтый маркер — всё интерактивное и то, что «сделано». Светлый,
        // поэтому текст на нём всегда тёмный (см. .btn-primary).
        accent: "#E9CF4A",
        "accent-hover": "#F3DC6B",

        // Холст и поверхности: тёмно-зелёная доска, а не нейтральный near-black.
        dark: "#0F1C18",
        surface: "#152620",
        "surface-2": "#1D3229",
        light: "#F2F0E6",

        success: "#5EDC9F",
        warning: "#E9A23B",

        // accent-blue — вторичные подсветки и рёбра графа.
        // accent-violet — имя историческое (~65 мест в демо), значение «деньги».
        "accent-blue": "#9DC3E6",
        "accent-violet": "#5EDC9F",

        "chart-1": "#D9BE3A",
        "chart-2": "#4FC38E",

        // Сырые slate-* (≈185 мест, только текст) переопределены под палитру,
        // чтобы не править JSX: холодный серо-синий на зелёном читался бы чужим.
        slate: {
          100: "#EEEDE4",
          200: "#DCDFD5",
          300: "#C3CBC0",
          400: "#9FAEA4",
          500: "#8A9B91",
        },
      },
      // Две гарнитуры с разными ролями: Unbounded — широкий заголовочный,
      // Onest — текст и интерфейс.
      fontFamily: {
        sans: ["var(--font-sans)", "var(--font-sans-cyr)", "system-ui", "sans-serif"],
        heading: [
          "var(--font-heading)",
          "var(--font-heading-cyr)",
          "var(--font-sans)",
          "var(--font-sans-cyr)",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tight: "-0.02em",
        tighter: "-0.03em",
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      /**
       * «Glow» из v1 переопределён в hairline-ring + сдержанная тень: несущий
       * приём Linear — 1px граница, а не свечение. Имена оставлены прежними,
       * чтобы инструменты подхватили новый вид автоматически.
       */
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 8px 24px -12px rgba(0,0,0,0.7)",
        "glow-sm": "0 0 0 1px rgba(255,255,255,0.05), 0 4px 12px -6px rgba(0,0,0,0.6)",
        card: "0 1px 2px rgba(0,0,0,0.4), 0 8px 24px -16px rgba(0,0,0,0.8)",
        "glow-accent":
          "0 0 0 1px rgba(233,207,74,0.5), 0 8px 28px -12px rgba(233,207,74,0.35)",
        "glow-accent-sm":
          "0 0 0 1px rgba(233,207,74,0.35), 0 2px 12px -6px rgba(233,207,74,0.25)",
        "glow-money":
          "0 0 0 1px rgba(94,220,159,0.35), 0 8px 28px -12px rgba(94,220,159,0.3)",
      },
      keyframes: {
        // Живой индикатор у бейджа «в работе» — единственная уместная петля.
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.35", transform: "scale(0.8)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        // Появление модалки: подъём со сжатием, как было у framer-motion.
        "modal-in": {
          from: { opacity: "0", transform: "translateY(24px) scale(0.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "dropdown-in": {
          from: { opacity: "0", transform: "translate(-50%, -8px) scale(0.97)" },
          to: { opacity: "1", transform: "translate(-50%, 0) scale(1)" },
        },
        // Шапка въезжает сверху один раз при загрузке.
        "header-in": {
          from: { opacity: "0", transform: "translateY(-72px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "header-line": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        // Импульс по связи графа: анимируем left/top, потому что проценты здесь
        // считаются от размера связи, а translate — от размера самой точки.
        "flow-dot-x": {
          "0%": { left: "0%", opacity: "0" },
          "15%, 85%": { opacity: "1" },
          "100%": { left: "100%", opacity: "0" },
        },
        "flow-dot-y": {
          "0%": { top: "0%", opacity: "0" },
          "15%, 85%": { opacity: "1" },
          "100%": { top: "100%", opacity: "0" },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
        "fade-up": "fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.2s ease-out both",
        "modal-in": "modal-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both",
        "dropdown-in": "dropdown-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) both",
        "header-in": "header-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "header-line": "header-line 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both",
        blink: "blink 0.9s step-end infinite",
        "flow-dot-x": "flow-dot-x 2.6s ease-in-out infinite",
        "flow-dot-y": "flow-dot-y 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
