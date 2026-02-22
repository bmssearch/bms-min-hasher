import { describe, it, expect } from "vitest";
import UniversalHashGolden from "./golden.universal_hash.json" with { type: "json" };
import ComputeMinHashGolden from "./golden.compute_min_hash.json" with { type: "json" };
import { computeMinHash, universalHash } from "./hasher.js";

describe("computeMinHash", () => {
  for (const golden of ComputeMinHashGolden) {
    it(golden.name, () => {
      const { elements, expected } = golden;
      const got = computeMinHash(elements);
      expect(got).toEqual(expected);
    });
  }
});

describe("universalHash", () => {
  for (const golden of UniversalHashGolden) {
    it(golden.name, () => {
      const { a, x, b, prime, expected } = golden;
      const result = universalHash(a, x, b, prime);
      expect(result).toBe(expected);
    });
  }
})