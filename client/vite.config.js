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
  define: {
    global: "window", // ✅ Fix "global is not defined"
  },
  optimizeDeps: {
    include: ["socket.io-client"],
  },
});
