import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { portfolio } from "./src/portfolioData.js";

// The "Download CV" buttons show only when the file named by person.cv is in
// public/, so the site never links to a missing PDF. Checked at build time (and
// when the dev server starts: restart it after adding the file).
const cv = portfolio.person.cv;
const cvUrl = cv && existsSync(`public${cv}`) ? cv : "";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __CV_URL__: JSON.stringify(cvUrl) },
});
