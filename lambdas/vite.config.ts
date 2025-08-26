import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { resolve } from "path";
import { readdirSync } from "fs";

// Find all .ts files except vite.config.ts
function getEntries() {
  const files = readdirSync(__dirname)
    .filter((f) => f.endsWith(".ts") && f !== "vite.config.ts");

  const entries: Record<string, string> = {};
  for (const file of files) {
    const name = file.replace(/\.ts$/, "");
    entries[name] = resolve(__dirname, file);
  }
  return entries;
}

export default defineConfig({
  build: {
    rollupOptions: {
      input: getEntries(),
      external: ["aws-sdk"] // Provided by AWS runtime
    },
    outDir: "dist",
    sourcemap: false,
    target: "es2022"
  },
  plugins: [
    tsconfigPaths({
      projects: [resolve(__dirname, "tsconfig.json")]
    })
  ]
});
