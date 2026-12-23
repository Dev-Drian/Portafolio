import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        tinta: "#0E1526",
        panel: "#172138",
        linea: "#2C3854",
        niebla: "#F2F5FB",
        tenue: "#AEB9D1",
        ocre: "#FFC145",
        mar: "#7FB2FF",
      },
    },
  },
  plugins: [],
};
export default config;
