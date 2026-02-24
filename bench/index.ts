import { access, readFile, constants } from "node:fs/promises"
import { computeMinHash } from "../src/min_hasher/hasher.js";
import { hashTokens } from "../src/token_hasher/token_hasher.js";
import fastGlob from "fast-glob";
import path from "node:path";
import { ConventionalBmsFeatureTokensExtractor } from "../src/feature_set/conventional.js";
import { similarity } from "../src/utils/similarity.js";
import diff from "fast-diff";

const args = process.argv.slice(2);
const src = args[0]

if (!src) {
  console.error("Usage: node index.js <src>");
  process.exit(1);
}

await access(src, constants.F_OK);

const entries = fastGlob.sync("**/*.{bms,bme,bml,pms,pme}", {
  cwd: src,
  deep: 3,
  onlyFiles: true,
  absolute: true
});

console.log(`Found ${entries.length} BMS files in ${src}`);

console.log("Computing MinHashes")
const extractor = new ConventionalBmsFeatureTokensExtractor();
const signatures = await Promise.all(entries.map(async (path) => {
  const file = await readFile(path);
  const tokens = await extractor.extract(file);
  const featureSet = await hashTokens(tokens);
  const sig = computeMinHash(featureSet);
  return sig;
}))

console.log("Computing similarity matrix")
const n = signatures.length;
const similarityMat: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
for (let i = 0; i < n; i++) {
  similarityMat[i]![i] = 1.0;
  for (let j = i + 1; j < n; j++) {
    const sim = similarity(signatures[i]!, signatures[j]!);
    similarityMat[i]![j] = sim;
    similarityMat[j]![i] = sim;
  }
}

console.log("Completed similarity matrix computation")
for (let i = 0; i < n; i++) {
  const mat = similarityMat[i]!;
  const maskSelf = mat.map((val, idx) => idx === i ? -1 : val); // 自分自身の類似度を-1にして除外
  const maxSimilarIndex = maskSelf.indexOf(Math.max(...maskSelf));

  const selfPath = path.relative(src, entries[i]!);
  const similarPath = path.relative(src, entries[maxSimilarIndex]!);
  const pathDiff = diff(selfPath, similarPath);
  let pathOut = ""
  for (const [op, text] of pathDiff) {
    if (op === 1) pathOut += `\x1b[32m[+${text}]\x1b[0m`; // 追加部分を緑色で表示
    else if (op === -1) pathOut += `\x1b[31m[-${text}]\x1b[0m`; // 削除部分を赤色で表示
    else pathOut += text; // 共通部分はそのまま表示
  }

  const similarity = maskSelf[maxSimilarIndex];

  console.log(`${pathOut} -> ${similarity}`);
}
