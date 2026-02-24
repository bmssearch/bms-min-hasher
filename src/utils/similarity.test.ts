import { describe, expect, it } from "vitest";
import { similarity } from "./similarity.js";

describe("similarity", () => {
  it("returns 1 when all signature entries are equal", () => {
    const sig1 = Uint32Array.from([1, 2, 3, 4]);
    const sig2 = Uint32Array.from([1, 2, 3, 4]);

    expect(similarity(sig1, sig2)).toBe(1);
  });

  it("returns ratio of equal entries", () => {
    const sig1 = Uint32Array.from([10, 20, 30, 40]);
    const sig2 = Uint32Array.from([10, 99, 30, 0]);

    expect(similarity(sig1, sig2)).toBe(0.5);
  });

  it("throws when signature lengths differ", () => {
    const sig1 = Uint32Array.from([1, 2, 3]);
    const sig2 = Uint32Array.from([1, 2]);

    expect(() => similarity(sig1, sig2)).toThrow(
      "MinHash signature length mismatch",
    );
  });
});
