import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
  ],
  // Dev server proxy to avoid CORS when calling external APIs during development.
  // Requests to `/api/*` will be forwarded to the target host.
  server: {
    proxy: {
      "/api": {
        target: "https://type.fit",
        changeOrigin: true,
      },
    },
  },
});
