import type { FeatureTokensExtractor } from "./interface.js";

export class BmsonFeatureTokensExtractor implements FeatureTokensExtractor {
  async extract(file: Buffer): Promise<string[]> {
    throw new Error("To be implemented");
  }
}