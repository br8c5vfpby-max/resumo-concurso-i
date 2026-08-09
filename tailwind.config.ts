import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F1A2B", // azul escuro quase preto — fundo/texto principal
        paper: "#FAF8F3", // branco quente — fundo claro
        gold: "#F0B429", // amarelo — CTA principal
        approved: "#1B7A56", // verde — sucesso/aprovado
        line: "#DDD6C7", // linhas e bordas sutis
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        card: "18px",
      },
    },
  },
  plugins: [],
};
export default config;
