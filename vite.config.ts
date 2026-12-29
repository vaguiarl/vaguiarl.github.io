import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { agentFiles } from "./agent-files";

export default defineConfig({
  base: "/",
  plugins: [react(), agentFiles()],
  build: {
    target: "es2022",
    cssMinify: true,
    rolldownOptions: {
      input: [
        "index.html",
        "conscious-life/index.html",
        "moral-life/index.html",
        "erdos/index.html",
        "matheconlib/index.html",
      ],
    },
  },
});
