import fs from "node:fs";
import p from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function copyUnbundledSrcAssets(): Plugin {
  const srcImagesDir = p.resolve(__dirname, "src/assets/images");
  return {
    name: "copy-unbundled-src-assets",
    apply: "build",
    writeBundle(options) {
      if (!fs.existsSync(srcImagesDir)) return;
      const outDir = options.dir
        ? p.resolve(__dirname, options.dir)
        : p.resolve(__dirname, "dist");
      const targetBase = p.join(outDir, "src/assets/images");

      const copyRecursive = (from: string, to: string) => {
        fs.mkdirSync(to, { recursive: true });
        for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
          const srcPath = p.join(from, entry.name);
          const destPath = p.join(to, entry.name);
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

export default defineConfig({
  plugins: [react(), tailwindcss(), copyUnbundledSrcAssets()],
});
