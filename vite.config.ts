import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/aga-drone-services/",
  plugins: [vue(), tailwindcss()],
  build: { target: "es2022" },
});
