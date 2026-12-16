import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "nas-clinic",
    entrypoint: "vinext/server/app-router-entry",
    compatibilityDate: "2026-03-01",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/images/*",
        "!/favicon.png",
        "!/favicon.ico",
        "!/apple-touch-icon.png",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({
        id: "e014d3d8-d6a0-427e-bf4b-dea00a002ea6",
        // name: "nas-clinic-db",
      }),
    },
  }),
});