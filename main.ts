// World news in one image — Saturday, 5 December 2026.
//
// This program ships the day's front page: it copies the entry.png beside
// this file to the output directory (MAKEFUN_OUTPUT_DIR, default /output),
// then runs the same local checks the gate applies — PNG, at most 1 MiB,
// at most 1024 by 1024 pixels — and prints them. The copy is byte for byte,
// so two runs always write identical output.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Read the picture once so we can check it before copying it anywhere.
const bytes = readFileSync(source);
const problems: string[] = [];

// A PNG starts with its eight-byte signature; entry.png must be one.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng =
  bytes.length >= 24 &&
  PNG_SIGNATURE.every((value, index) => bytes[index] === value) &&
  bytes.toString('ascii', 12, 16) === 'IHDR';
if (!isPng) {
  problems.push('entry.png is not a PNG file');
}

if (bytes.length > MAX_BYTES) {
  problems.push(
    `entry.png is ${bytes.length.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`,
  );
}

let width = 0;
let height = 0;
if (isPng) {
  // The IHDR chunk holds the pixel size: width at bytes 16-19, height at 20-23.
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
  if (width > MAX_WIDTH || height > MAX_HEIGHT) {
    problems.push(`entry.png is ${width}x${height} pixels (max ${MAX_WIDTH}x${MAX_HEIGHT})`);
  }
  if (width < 1 || height < 1) {
    problems.push(`entry.png is ${width}x${height} pixels (min 1x1)`);
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Read the copy back and confirm it is byte for byte the picture we checked:
// the grader runs this program twice and both runs must write the same bytes.
const writtenBytes = readFileSync(target);
if (!writtenBytes.equals(bytes)) {
  console.error('main.ts: the copy in the output directory differs from entry.png');
  process.exit(1);
}

const written = statSync(target).size;
console.log(
  `main.ts: copied entry.png (${bytes.length.toLocaleString('en-US')} bytes, ${width}x${height} pixels) to ${target}`,
);
