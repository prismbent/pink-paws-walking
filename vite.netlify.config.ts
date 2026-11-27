import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";
import { publicPrerenderPages, robotsPlugin } from "./build/site-build";
import { defaultSiteUrl, normalizeSiteUrl } from "./src/lib/site-origin";

/** Standalone deployment: no Lovable plugin, proxy, asset server, or hosting required. */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const value = process.env["VITE_SITE_URL"] || env["VITE_SITE_URL"] || defaultSiteUrl;
  const origin = normalizeSiteUrl(value);
  return {
    plugins: [
      tsconfigPaths(),
      tanstackStart({
        server: { entry: "server" },
        pages: publicPrerenderPages(),
        prerender: { enabled: true, autoStaticPathsDiscovery: false, crawlLinks: false, failOnError: true },
      }),
      nitro({ preset: "netlify", output: { publicDir: "dist/client" } }),
      react(), tailwindcss(), robotsPlugin(origin),
    ],
  };
});