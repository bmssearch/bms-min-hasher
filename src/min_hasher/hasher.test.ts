import { describe, it, expect } from "vitest";
import UniversalHashGolden from "./golden.universal_hash.json" with { type: "json" };
import ComputeMinHashGolden from "./golden.compute_min_hash.json" with { type: "json" };
import { computeMinHash, universalHash } from "./hasher.js";
import { uint32 } from "../uint32.js";

describe("computeMinHash", () => {
  for (const golden of ComputeMinHashGolden) {
    it(golden.name, () => {
      const { elements, expected } = golden;
      const got = computeMinHash(Uint32Array.from(elements));
      expect(Array.from(got)).toEqual(expected);
    });
  }
});

describe("universalHash", () => {
  for (const golden of UniversalHashGolden) {
    it(golden.name, () => {
      const { a, x, b, prime, expected } = golden;
      const result = universalHash(uint32(a), uint32(x), uint32(b), uint32(prime));
      expect(result).toBe(expected);
    });
  }
})