import { describe, expect, it } from "vitest";
import { uint32 } from "./uint32.js";

describe("uint32", () => {
  it("accepts integers within uint32 range", () => {
    expect(uint32(0)).toBe(0);
    expect(uint32(42)).toBe(42);
    expect(uint32(0xFFFFFFFF)).toBe(0xFFFFFFFF);
  });

  it("throws for non-integer values", () => {
    expect(() => uint32(1.5)).toThrow("Value must be an integer");
    expect(() => uint32(Number.NaN)).toThrow("Value must be an integer");
    expect(() => uint32(Number.POSITIVE_INFINITY)).toThrow("Value must be an integer");
  });

  it("throws for values outside uint32 range", () => {
    expect(() => uint32(-1)).toThrow("Value must be in the range [0, 4294967295]");
    expect(() => uint32(0x100000000)).toThrow(
      "Value must be in the range [0, 4294967295]",
    );
  });
});
