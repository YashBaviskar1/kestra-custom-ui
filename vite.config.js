import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8081",
        changeOrigin: true,
        // If Kestra API does NOT prefix with /api (unlikely, but safe),
        // you can rewrite the path. For now keep it 1:1.
        rewrite: (path) => path.replace(/^\/api/, "/api"),
      },
    },
  },
});
