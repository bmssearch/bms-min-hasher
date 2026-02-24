/// <reference types="vite/client" />

import { describe, expect, it } from "vitest";
import { ConventionalBmsFeatureTokensExtractor } from "../src/feature_set/conventional.js";
import { hashTokens } from "../src/token_hasher/token_hasher.js";
import { computeMinHash } from "../src/min_hasher/hasher.js";
import fs from "fs/promises";

describe("一貫性確認のため結果を残しておく", async () => {
  const bmsFiles = import.meta.glob("./testdata/*.{bme,bms}");
  const goldens = import.meta.glob<{ keysoundFilenames: string[], minhash: number[] }>("./testdata/*.json", { eager: true });

  for (const filepath of Object.keys(bmsFiles)) {
    it(filepath, async () => {
      const fullpath = new URL(filepath, import.meta.url);
      const buf = await fs.readFile(fullpath)

      const golden = goldens[filepath.replace(/\.(bme|bms)$/, ".json")];

      const featureTokens = await new ConventionalBmsFeatureTokensExtractor().extract(buf);
      expect(new Set(featureTokens)).toEqual(new Set(golden.keysoundFilenames)); // 中間成果物の確認

      const hashedTokens = await hashTokens(featureTokens);
      const signature = computeMinHash(hashedTokens);
      expect(Array.from(signature)).toEqual(golden.minhash);
    });
  }
})