import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    include: ["lib/**/*.test.ts"],
    // Zona con cambio de hora a medianoche: delata cualquier uso de UTC.
    env: { TZ: "America/Santiago" },
  },
});
