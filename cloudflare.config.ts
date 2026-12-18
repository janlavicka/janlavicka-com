import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
  worker: {
    name: "janlavicka-com",
    compatibilityDate: "2026-12-18",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "src/worker.ts",
    placement: {
      mode: "smart",
    },
    observability: {
      enabled: true,
    },
    domains: ["janlavicka.com"],
    env: {
      VITE_APP_URL: bindings.text("https://janlavicka.com"),
      VITE_POSTHOG_API_KEY: bindings.text("phc_NZ1qhoMgIUK1c1ZoMmEtkaoq6k2VdXbZmsMW8zdpKQs"),
      VITE_GA_MEASUREMENT_ID: bindings.text("G-4EMR9KF69M"),
      CLAP_COUNTER: bindings.durableObject({
        worker: "janlavicka-com",
        exportName: "ClapCounterDurableObject",
      }),
    },
    exports: {
      ClapCounterDurableObject: exports.durableObject({
        storage: "legacy-kv",
      }),
    },
  },
});
