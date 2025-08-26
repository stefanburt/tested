import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "Helpers",
      formats: ["es"],
      fileName: "index"
    },
    outDir: "dist",
    sourcemap: true
  },
  plugins: [
    tsconfigPaths({
      projects: [resolve(__dirname, "tsconfig.json")]
    })
  ]
});
