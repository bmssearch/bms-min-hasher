import { describe, expect, it } from "vitest";
import { xorshift32 } from "./xorshift32.js";

describe("xorshift32", () => {
  it("seed=1 に対して正しいシーケンスを生成する", () => {
    let s = 0x00000001;
    const expected = [
      0x00042021,
      0x04080601,
      0x9dcca8c5,
      0x1255994f,
      0x8ef917d1,
      0x2c6f5bd0,
      0x25b2331a,
      0x19f91cb2,
      0x77877125,
      0xadd02374,
    ];
    for (const e of expected) {
      s = xorshift32(s);
      expect(s).toBe(e);
    }
  });

  it("seed=0x92d68ca2 に対して正しいシーケンスを生成する", () => {
    let s = 0x92d68ca2;
    const expected = [
      0x2b1f4d63,
      0x94dacb7a,
      0x7b0859a0,
      0x77b0567e,
      0xd28ab0e1,
      0x164c87ea,
      0x508112f2,
      0x2932183d,
      0x2c8429c7,
      0x9e2f3e39,
    ];
    for (const e of expected) {
      s = xorshift32(s);
      expect(s).toBe(e);
    }
  });

  it("32bitを超える入力でも下位32bitで正規化される", () => {
    const s = 0x1_0000_0000 + 1; // 2^32 + 1
    expect(xorshift32(s)).toBe(xorshift32(1));
  });

  it("0 は固定点", () => {
    expect(xorshift32(0)).toBe(0);
    expect(xorshift32(xorshift32(0))).toBe(0);
  });
});