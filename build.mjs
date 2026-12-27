import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";

const root = process.cwd();
const mpSrc = path.join(root, "node_modules/@mediapipe/tasks-vision");
const mpDest = path.join(root, "assets/mediapipe");
const wasmDest = path.join(mpDest, "wasm");

fs.mkdirSync(wasmDest, { recursive: true });
fs.mkdirSync(path.join(root, "content"), { recursive: true });

// Remove unused module wasm files if present from an earlier build
for (const unused of ["vision_wasm_module_internal.js", "vision_wasm_module_internal.wasm"]) {
  const p = path.join(wasmDest, unused);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

// 1. Copy required MediaPipe WASM runtime files locally (no CDN requests ever)
const filesToCopy = [
  ["wasm/vision_wasm_internal.js", path.join(wasmDest, "vision_wasm_internal.js")],
  ["wasm/vision_wasm_internal.wasm", path.join(wasmDest, "vision_wasm_internal.wasm")],
];

for (const [srcRel, dest] of filesToCopy) {
  const src = path.join(mpSrc, srcRel);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing MediaPipe file: ${src}`);
  }
  fs.copyFileSync(src, dest);
  console.log(`Copied ${srcRel}`);
}

// Remove unused vision_bundle.mjs copy if present (bundled directly via esbuild)
const unusedBundle = path.join(mpDest, "vision_bundle.mjs");
if (fs.existsSync(unusedBundle)) fs.unlinkSync(unusedBundle);

// 2. Bundle Google Meet MAIN-world hook (classic IIFE — safe against Meet Trusted Types & CSP)
await esbuild.build({
  entryPoints: [path.join(root, "src/meet-entry.js")],
  outfile: path.join(root, "content/meet-hook.bundle.js"),
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["chrome114"],
  minify: true,
  sourcemap: false,
  legalComments: "none",
});
console.log("Built content/meet-hook.bundle.js");

// 3. Bundle standalone Practice Studio page
await esbuild.build({
  entryPoints: [path.join(root, "src/practice-entry.js")],
  outfile: path.join(root, "practice.bundle.js"),
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["chrome114"],
  minify: true,
  sourcemap: false,
  legalComments: "none",
});
console.log("Built practice.bundle.js");
