import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/iptech-react-demo/", // MUST MATCH REPO NAME
});