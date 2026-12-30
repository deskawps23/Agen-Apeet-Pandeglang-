import { defineConfig } from 'vite';
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

function copyUnbundledSrcAssets(): Plugin {
  const srcImagesDir = path.resolve(__dirname, "src/assets/images");
  return {
    name: "copy-unbundled-src-assets",
    apply: "build",
    writeBundle(options) {
      if (!fs.existsSync(srcImagesDir)) return;
      const outDir = options.dir
        ? path.resolve(__dirname, options.dir)
        : path.resolve(__dirname, "dist");
      const targetBase = path.join(outDir, "src/assets/images");

      const copyRecursive = (from: string, to: string) => {
        fs.mkdirSync(to, { recursive: true });
        for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
          const srcPath = path.join(from, entry.name);
          const destPath = path.join(to, entry.name);
          if (entry.isDirectory()) {
            copyRecursive(srcPath, destPath);
          } else if (/\.(png|jpe?g|webp|gif|svg|avif)$/i.test(entry.name)) {
            fs.copyFileSync(srcPath, destPath);
          }
        }
      };

      copyRecursive(srcImagesDir, targetBase);
    },
  };
}

import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss(), copyUnbundledSrcAssets()],
});
