export interface FeatureTokensExtractor {
  extract(file: Buffer): Promise<string[]>;
}
