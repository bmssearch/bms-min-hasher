import { access, readFile, constants } from "node:fs/promises"
import { computeMinHash } from "../src/min_hasher/hasher.js";
import { hashTokens } from "../src/token_hasher/token_hasher.js";
import fastGlob from "fast-glob";
import path from "node:path";
import { MinHash } from "../src/utils/min_hash.js";
import { ConventionalBmsFeatureTokensExtractor } from "../src/feature_set/conventional.js";

const args = process.argv.slice(2);
const root = args[0]

if (!root) {
  console.error("Usage: node index.js <root>");
  process.exit(1);
}

await access(root, constants.F_OK);

const entries = fastGlob.sync([`**/*.bms`, `**/*.bme`, `**/*.bml`, `**/*.pms`, `**/*.pme`], { cwd: root, deep: 3, onlyFiles: true, absolute: true });

for (const entry of entries) {
  console.log("entries:", entry);
}

const extractor = new ConventionalBmsFeatureTokensExtractor();

const signatures = await Promise.all(entries.map(async (path) => {
  const file = await readFile(path);
  const tokens = await extractor.extract(file);
  const featureSet = await hashTokens(tokens);
  const sig = computeMinHash(featureSet);
  return new MinHash(sig);
}))

const n = signatures.length;
const matrix: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));

for (let i = 0; i < n; i++) {
  matrix[i]![i] = 1.0;
  for (let j = i + 1; j < n; j++) {
    const sim = signatures[i]!.similarity(signatures[j]!);
    matrix[i]![j] = sim;
    matrix[j]![i] = sim;
  }
}

for (let i = 0; i < n; i++) {
  const mat = matrix[i]!;
  const maskSelf = mat.map((val, idx) => idx === i ? -1 : val); // 自分自身の類似度を-1にして除外
  const maxSimilarIndex = maskSelf.indexOf(Math.max(...maskSelf));

  console.log(`Most similar to ${path.relative(root, entries[i]!)}: ${path.relative(root, entries[maxSimilarIndex]!)} (similarity: ${maskSelf[maxSimilarIndex]})`);
}
