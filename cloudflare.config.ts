import { bindings, defineConfig, defineWorker } from "cf/config"

export const worker = defineWorker({
  assets: {},
  compatibilityDate: "2026-12-17",
  compatibilityFlags: ["nodejs_compat"],
  entrypoint: "@tanstack/react-start/server-entry",
  env: { ASSETS: bindings.assets() },
  name: "repro",
})

export default defineConfig({ worker })
