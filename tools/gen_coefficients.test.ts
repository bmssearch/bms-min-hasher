import { describe, expect, it } from "vitest";
import { generateCoefficients } from "./gen_coefficients.js";
import PARAMS from "../src/min_hasher/params.json" with { type: "json" };

describe("generateCoefficients", () => {
  it("固定のKとPRIMEに対して得られるA,Bの値が、生成済みのA,Bと一致する", async () => {
    const { K, PRIME, A, B } = PARAMS;
    const result = generateCoefficients(K, PRIME);
    expect(result.A).toEqual(A);
    expect(result.B).toEqual(B);
  });

  it("primeが32bitを超える場合はエラーを投げる", () => {
    expect(() => generateCoefficients(10, 0x1_0000_0000)).toThrow("prime must be less than or equal to 4294967295");
  });
});