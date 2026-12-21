import tailwind from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { mockApi } from "./mockApi.ts";
export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    {
      name: "demo-session",
      configureServer(server) {
        server.middlewares.use(mockApi);
      },
      configurePreviewServer(server) {
        server.middlewares.use(mockApi);
      },
    },
  ],
});
