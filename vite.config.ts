// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    pages: [
      { path: "/" },
      { path: "/hi" },
      { path: "/sitemap" },
      { path: "/hi/sitemap" },
      { path: "/category/national-dailies" },
      { path: "/hi/category/national-dailies" },
      { path: "/category/regional-dailies" },
      { path: "/hi/category/regional-dailies" },
      { path: "/category/online-news" },
      { path: "/hi/category/online-news" },
      { path: "/category/magazines-news" },
      { path: "/hi/category/magazines-news" },
      { path: "/category/magazines-business" },
      { path: "/hi/category/magazines-business" },
      { path: "/category/magazines-women" },
      { path: "/hi/category/magazines-women" },
      { path: "/category/magazines-men" },
      { path: "/hi/category/magazines-men" },
      { path: "/category/magazines-auto" },
      { path: "/hi/category/magazines-auto" },
      { path: "/category/magazines-sports" },
      { path: "/hi/category/magazines-sports" },
      { path: "/category/magazines-lifestyle" },
      { path: "/hi/category/magazines-lifestyle" },
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
