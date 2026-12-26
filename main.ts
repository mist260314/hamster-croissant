// Hamster vs. Croissant: The Wordless Rescue — make.fun entry,
// delivered as entry.png.
//
// The picture tells the whole story without a single letter: on
// a sunlit wooden breakfast table, a tiny golden hamster in a
// flowing red cape braces at the table's edge and hauls on a
// thick rope tied around a giant flaky croissant dangling over
// the drop, crumbs tumbling into the air below. Hero much
// smaller than victim, rope taut, cape flying — the rescue
// reads in one glance, which is exactly what a wordless brief
// needs. A plain coffee cup and an unlabeled jam jar sit
// blurred behind them; no text, logo or sign appears anywhere
// in the frame.
//
// This program is only the delivery mechanism. It checks that
// entry.png really is a PNG inside the competition gate (at
// most 1 MiB, at most 1024x1024, square), copies it byte for
// byte into MAKEFUN_OUTPUT_DIR, then re-reads the copy and
// compares every byte, so the judged frame is provably the
// shipped frame on every run.

import { chmodSync, copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(HERE, "entry.png");
const TARGET = join(OUT_DIR, "entry.png");

const BYTE_LIMIT = 1_048_576; // 1 MiB
const SIDE_LIMIT = 1024; // pixels, either side
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(reason: string): never {
  throw new Error(`hamster-croissant: ${reason}`);
}

function readSource(): Buffer {
  const bytes = readFileSync(SOURCE);
  if (bytes.length === 0) fail("entry.png is empty");
  if (bytes.length >= BYTE_LIMIT) {
    fail(`entry.png is ${bytes.length} bytes, not under the 1 MiB gate`);
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) fail("entry.png is not a PNG");
  }
  return bytes;
}

function readDimensions(bytes: Buffer): { width: number; height: number } {
  // IHDR follows the signature; width and height are big-endian
  // uint32 values at byte offsets 16 and 20.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) fail(`entry.png has no area: ${width}x${height}`);
  if (width > SIDE_LIMIT || height > SIDE_LIMIT) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
  }
  if (width !== height) fail(`entry.png is ${width}x${height}, not square`);
  return { width, height };
}

const picture = readSource();
const { width, height } = readDimensions(picture);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
chmodSync(TARGET, 0o644);

const delivered = statSync(TARGET).size;
if (delivered !== picture.length) {
  fail(`copy truncated: wrote ${delivered} of ${picture.length} bytes`);
}

// Size alone could hide a same-length corruption, so compare
// the delivered bytes against the source before declaring the
// rescue complete: cape, rope, croissant and all.
if (!readFileSync(TARGET).equals(picture)) {
  fail("delivered entry.png differs from the source bytes");
}

// The hamster does not let go of the rope, and neither does
// this check: success is only logged after the byte comparison.
console.log(
  `rescue held, croissant saved: entry.png ${width}x${height} ` +
    `(square), ${picture.length} bytes, verified byte for byte`,
);
