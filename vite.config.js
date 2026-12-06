
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
import path from "node:path";

export default defineConfig({
  base: "/RLDL---V2/",
  plugins: [
    tailwindcss(),
    tanstackStart({
      router: {
        basepath: "/RLDL---V2",
        routesDirectory: "../js/pages",
        generatedRouteTree: "routeTree.gen.ts",
      },
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: true,
        crawlLinks: true,
        failOnError: true,
      },
      server: { entry: "server" },
    }),
    react(),
    nitro(),
  ],
  resolve: {
    alias: [
      { find: "@/assets", replacement: path.resolve(process.cwd(), "assets") },
      { find: "@/data", replacement: path.resolve(process.cwd(), "data") },
      { find: "@/components", replacement: path.resolve(process.cwd(), "js/components") },
      { find: "@/lib", replacement: path.resolve(process.cwd(), "js/lib") },
      { find: "@", replacement: path.resolve(process.cwd(), "src") },
    ],
  },
});
