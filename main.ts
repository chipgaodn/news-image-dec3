// News-image entry for Thursday 3 December 2026: the front page is drawn once
// (see THINKING.md for the design) and shipped in this repository as entry.png.
// This program's only job is to copy that image to the grader's output
// directory, byte for byte, on every run — so both graded runs write the
// same bytes. No network, no dependencies, Node 22 standard library only.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
copyFileSync(src, join(outDir, 'entry.png'));

// Warn on stderr when the shipped image would fail the gate, so a local run
// shows it before submission: at most 1 MiB, at most 1024x1024, a real PNG
// (checked by its signature and IHDR dimensions). The copy above happens
// either way; the gate, not this program, decides.
const bytes = readFileSync(src);
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = bytes.length >= 24 && pngSig.every((v, i) => bytes[i] === v);
const width = isPng ? bytes.readUInt32BE(16) : 0;
const height = isPng ? bytes.readUInt32BE(20) : 0;
const size = statSync(src).size;
if (!isPng) console.error('main.ts: entry.png is not a PNG');
if (size > 1048576) console.error(`main.ts: entry.png is ${size} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} (max 1024x1024)`);
