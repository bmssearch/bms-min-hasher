/// <reference types="vite/client" />

import { describe, expect, it } from "vitest";
import fs from "node:fs/promises"
import { ConventionalBmsFeatureTokensExtractor } from "./conventional";

describe("extract", () => {
  describe("従来BMSファイルから正しく音声ファイル名の一覧を抽出できる", async () => {
    const bmsFiles = import.meta.glob("./testdata/*.(bme|bms)");
    const extractor = new ConventionalBmsFeatureTokensExtractor();
    const tsFiles = import.meta.glob<{ keysoundFilenames: string[] }>("./testdata/*.ts", { eager: true });

    for (const filepath of Object.keys(bmsFiles)) {
      it(filepath, async () => {
        const fullpath = new URL(filepath, import.meta.url);
        const buf = await fs.readFile(fullpath)
        const featureTokens = await extractor.extract(buf);

        const expected = tsFiles[filepath.replace(/\.(bme|bms)$/, ".ts")];

        expect(new Set(featureTokens)).toEqual(new Set(expected.keysoundFilenames));
      });
    }
  })
});