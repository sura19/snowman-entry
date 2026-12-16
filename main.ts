// Snowman on His First Beach Job: The Melting Ice Cream Seller
//
// The judged picture already lives in this repository as entry.png
// (1024x1024, prepared at build time by draw.py from source.webp).
// This program's whole job is to hand that exact file to the grader:
// copy it, byte for byte, into the output directory. Nothing is
// redrawn, resized or recompressed here, so two runs always produce
// identical output, and no Python or image library is needed at
// grading time — only the Node 22 standard library.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.png");

// Fail loudly rather than hand the grader nothing: the picture must be
// present beside this file and really be a PNG (its first eight bytes
// are the PNG signature), exactly as draw.py prepared it.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!existsSync(picture)) {
  throw new Error(`entry.png is missing next to main.ts (looked in ${here})`);
}
const head = readFileSync(picture).subarray(0, PNG_SIGNATURE.length);
if (!PNG_SIGNATURE.every((byte, index) => head[index] === byte)) {
  throw new Error("entry.png does not start with the PNG signature");
}

// The harness names the output directory through MAKEFUN_OUTPUT_DIR;
// fall back to /output, where the grader looks for entry.png.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(picture, destination);
console.log(`wrote ${destination} (${statSync(destination).size} bytes)`);
