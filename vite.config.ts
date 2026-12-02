import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  build: {
    // three is large by nature; it is lazy-loaded, so the warning threshold is raised on purpose.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Separate, cacheable lazy chunks: three.js, the React-three renderer, and GSAP (shared by 3D and headlines).
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          // React is shared by the page and the 3D renderer; pin it to its own first-load chunk, or the bundler
          // parks `scheduler` inside the three.js chunk and the page then preloads all of three.js up front.
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react";
          if (/node_modules[\\/](three|@react-three|its-fine|zustand|suspend-react|react-use-measure)[\\/]/.test(id)) return "three-r3f";
          // SplitText is only for headlines, so the 3D path never downloads it.
          if (/node_modules[\\/]gsap[\\/]SplitText/.test(id)) return "gsap-splittext";
          if (/node_modules[\\/]gsap[\\/]/.test(id)) return "gsap";
          return undefined;
        },
      },
    },
  },
});
