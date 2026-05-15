import type { Config } from "tailwindcss";
import { nextui } from "@nextui-org/react";

const config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#0091FF",
        brandSecondary: "#47465A",
        brandAccent: "#877C99",
        brandText: "#E2ECF3",
        brandBg: "#04050c",
        modalColor: "#1e1f2270",
        cardColor: "#1e1f2270",
        cardBorderColor: "#1e1f22",
      },
    },
  },
  plugins: [nextui()],
} satisfies Config;

export default config;
