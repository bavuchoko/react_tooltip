import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
    plugins: [react()],
    ...(mode === "lib"
        ? {
              publicDir: false,
              build: {
                  lib: {
                      entry: fileURLToPath(new URL("src/index.ts", import.meta.url)),
                      name: "JsTooltip",
                      formats: ["es", "cjs"],
                      fileName: (format) => (format === "es" ? "index.js" : "index.cjs"),
                  },
                  rollupOptions: {
                      external: ["react", "react/jsx-runtime"],
                      output: {
                          globals: {
                              react: "React",
                              "react/jsx-runtime": "jsx",
                          },
                          exports: "named",
                      },
                  },
                  emptyOutDir: true,
              },
          }
        : {}),
}));
