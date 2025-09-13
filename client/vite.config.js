import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nodePolyfills } from "vite-plugin-node-polyfills";

export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({
      protocolImports: true,
    }),
    tailwindcss(),
  ],

    build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          ui: ["react-hot-toast", "slick-carousel"],
          axios: ["axios"],
        },
      },
    },
    chunkSizeWarningLimit: 1000, // optional, raises limit from 500KB → 1MB
  },
  define: {
    global: "window", // ✅ Fix "global is not defined"
  },
  optimizeDeps: {
    include: ["socket.io-client"],
  },
});
