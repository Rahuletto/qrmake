import { defineConfig } from "vite";
import vinext, { type VinextOptions } from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import nextConfig from "./next.config.js";

// The original next.config.js rewrites /api/*, /docs and /openapi.json to a
// Python FastAPI backend (uvicorn on 127.0.0.1:8000 in development). Python
// cannot run on Cloudflare Workers, so the Workers surface is served by the
// additive TypeScript API routes in pages/api/. Override ONLY the rewrites for
// the Workers/Vite build; the original Next config, scripts and Python files
// remain untouched and `bun run build` (Next.js) still uses them.
const workerNextConfig = {
  ...nextConfig,
  rewrites: async () => [
    { source: "/docs", destination: "/api/docs" },
    { source: "/openapi.json", destination: "/api/openapi.json" },
  ],
} as VinextOptions["nextConfig"];

export default defineConfig({
  plugins: [vinext({ nextConfig: workerNextConfig }), cloudflare()],
});
