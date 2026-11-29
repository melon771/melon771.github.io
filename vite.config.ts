// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    optimizeDeps: { include: ["framer-motion"] },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Prerender every route to static HTML so the site can be served from GitHub Pages.
    // crawlLinks follows <Link>s from "/" to discover /about and each /projects/$slug page.
    // filter skips static files in public/ (e.g. the resume PDF), which are copied as-is.
    prerender: {
      enabled: true,
      crawlLinks: true,
      failOnError: true,
      filter: ({ path }) => !/\.[a-z0-9]+$/i.test(path.split(/[?#]/)[0]),
    },
  },
});
