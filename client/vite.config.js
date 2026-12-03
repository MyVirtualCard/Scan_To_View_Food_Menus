// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import tailwindcss from "@tailwindcss/vite";
// import { nodePolyfills } from "vite-plugin-node-polyfills";

// export default defineConfig({
//   plugins: [
//     react(),
//     nodePolyfills({
//       protocolImports: true,
//     }),
//     tailwindcss(),
//   ],

//     build: {
//     rollupOptions: {
//       output: {
//         manualChunks: {
//           react: ["react", "react-dom", "react-router-dom"],
//           ui: ["react-hot-toast", "slick-carousel"],
//           axios: ["axios"],
//         },
//       },
//     },
//     chunkSizeWarningLimit: 1000, // optional, raises limit from 500KB → 1MB
//   },
//   define: {
//     global: "window", // ✅ Fix "global is not defined"
//   },
//   optimizeDeps: {
//     include: ["socket.io-client"],
//   },
// });

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nodePolyfills } from "vite-plugin-node-polyfills";
export default defineConfig({
  plugins: [react(), tailwindcss(), nodePolyfills({ protocolImports: true })],

  build: {
    target: "es2020",
    minify: "esbuild",
    cssCodeSplit: true,
    sourcemap: false,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          if (
            id.includes("react") ||
            id.includes("react-dom") ||
            id.includes("react-router")
          ) {
            return "react-vendor";
          }

          if (id.includes("framer-motion")) {
            return "motion-vendor";
          }

          if (id.includes("lucide-react")) {
            return "icons-vendor";
          }

          if (id.includes("axios")) {
            return "network-vendor";
          }
        },
      },
    },
  },
});
