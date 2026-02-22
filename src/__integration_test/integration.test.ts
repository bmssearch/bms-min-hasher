import { describe } from "vitest";
import { ConventionalBmsFeatureTokensExtractor } from "../feature_set/conventional.js";
import { hashTokens } from "../token_hasher/token_hasher.js";
import { computeMinHash } from "../min_hasher/hasher.js";

describe("一気通貫", async () => {
  const file = Buffer.from("dummy");
  const tokens = await new ConventionalBmsFeatureTokensExtractor().extract(file);
  const hashedTokens = await hashTokens(tokens);
  const signature = computeMinHash(hashedTokens);

  console.log("signature:", signature);
})