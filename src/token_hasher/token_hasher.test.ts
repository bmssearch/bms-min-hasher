import { describe, expect, it } from "vitest";
import { hashTokens } from "./token_hasher.js";
import goldens from "./golden.token_hasher.json" with { type: "json" };

describe("hashTokens", async () => {
  for (const golden of goldens) {
    it(golden.name, async () => {
      const res = await hashTokens(golden.tokens);
      expect(Array.from(res)).toEqual(golden.expected);
    });
  }
});