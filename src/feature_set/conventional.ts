import { Compiler, Keysounds, Reader } from "bms";
import type { FeatureTokensExtractor } from "./interface.js";

/**
 * 従来型のBMSファイルから特徴集合を抽出します。
 * 定義されている音声ファイルのファイル名の集合が用いられます。
 */
export class ConventionalBmsFeatureTokensExtractor implements FeatureTokensExtractor {
  async extract(file: Buffer): Promise<string[]> {
    const data = await Reader.readAsync(file);
    const { chart } = Compiler.compile(data);
    const keysounds = Keysounds.fromBMSChart(chart);
    const filenames = keysounds.files().filter(v => !!v); // undefined が混入するケースがあるため、除外しておく
    return filenames;
  }
}