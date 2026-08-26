import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { open: true },
  build: {
    // Собранный сайт кладём туда, откуда его раздаёт PocketBase.
    // Тогда в продакшене всё работает одним процессом и на одном origin —
    // CORS не нужен, а глубокие ссылки (/admin/ustazdar) отдают index.html.
    outDir: "backend/pb_public",
    emptyOutDir: true,
  },
});
