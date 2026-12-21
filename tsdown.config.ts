import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { defineConfig } from "tsdown";

const file = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  clean: true,
  deps: { neverBundle: ["react", "react-dom"] },
  dts: true,
  entry: ["src/*.ts", "src/*.tsx"],
  fixedExtension: false,
  format: ["esm"],
  onSuccess() {
    execFileSync(process.execPath, [file("frameworks/build.ts")], {
      stdio: "inherit",
    });
  },
  plugins: [
    {
      name: "compile-pixel-masks",
      load(id) {
        if (id !== file("artwork/masks.ts")) {
          return;
        }
        const compiler = file("artwork/compile.ts");
        this.addWatchFile(compiler);
        this.addWatchFile(file("artwork/pixels.ts"));
        this.addWatchFile(file("src/geometry.ts"));
        return execFileSync(process.execPath, [compiler], { encoding: "utf8" });
      },
    },
  ],
});
