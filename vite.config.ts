import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import dts from "vite-plugin-dts";
import VitePluginStyleInject from "vite-plugin-style-inject";

const pathSrc = resolve(__dirname, "src");
const pathTypings = resolve(__dirname, "typings");

export default defineConfig({
  plugins: [vue(), dts(), VitePluginStyleInject()],
  resolve: {
    alias: {
      "@": pathSrc,
      "@api": pathSrc + "/api",
      "@assets": pathSrc + "/assets",
      "@com": pathSrc + "/components",
      "@utils": pathSrc + "/utils",
      "@views": pathSrc + "/views",
      "@store": pathSrc + "/stores",
    },
    extensions: [".ts", ".js", ".mjs", ".jsx", ".tsx", ".json"],
  },
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "jk-com",
      // the proper extensions will be added
      fileName: "jk-com",
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: {
          vue: "Vue",
        },
      },
    },
  },
});
