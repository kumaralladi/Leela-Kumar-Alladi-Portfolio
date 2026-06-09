import { defineConfig } from "vite";

export default defineConfig({
  // Base path for GitHub Pages deployment (repo name as subpath).
  // For a custom domain or Vercel, leave as "/" or remove entirely.
  base: "/",

  build: {
    outDir: "dist",
    emptyOutDir: true,
    // Inline small assets for a leaner single-page bundle
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // Predictable asset file names for cache-busting
        assetFileNames: "assets/[name]-[hash][extname]",
        chunkFileNames: "assets/[name]-[hash].js",
        entryFileNames: "assets/[name]-[hash].js",
      },
    },
  },

  server: {
    port: 5173,
    open: true,
  },

  preview: {
    port: 4173,
  },
});
