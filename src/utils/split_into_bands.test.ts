import { describe, expect, it } from "vitest";
import { splitIntoBands } from "./split_into_bands.js";

describe("splitIntoBands", () => {
  it("splits values into equal-sized bands", () => {
    const values = Uint32Array.from([1, 2, 3, 4, 5, 6]);

    const bands = splitIntoBands(values, 3);

    expect(bands).toHaveLength(3);
    expect(Array.from(bands[0])).toEqual([1, 2]);
    expect(Array.from(bands[1])).toEqual([3, 4]);
    expect(Array.from(bands[2])).toEqual([5, 6]);
  });

  it("returns copies, not views into the original array", () => {
    const values = Uint32Array.from([10, 20, 30, 40]);

    const bands = splitIntoBands(values, 2);
    values[0] = 999;

    expect(Array.from(bands[0])).toEqual([10, 20]);
  });

  it("throws when values length is not divisible by bandCount", () => {
    const values = Uint32Array.from([1, 2, 3, 4, 5]);

    expect(() => splitIntoBands(values, 2)).toThrow(
      "MinHash length must be divisible by bandCount",
    );
  });
});
