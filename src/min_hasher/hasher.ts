import { uint32, type Uint32 } from "../uint32.js";
import PARAMS from "./params.json" with { type: "json" };

const { PRIME: np, K: nk, A: na, B: nb } = PARAMS;

const PRIME = uint32(np);
const K = uint32(nk);
const A = na.map(a => uint32(a));
const B = nb.map(b => uint32(b));


/**
 * 与えられた要素集合に対して MinHash シグネチャを計算する。
 * 
 * @param elements 要素の配列. 必ず uint32 の整数でなければならない。
 * @returns MinHash シグネチャ
 */
export function computeMinHash(elements: Uint32Array): Uint32Array {
  const sig = new Array<Uint32>(K).fill(PRIME);

  for (const el of elements) {
    const x = uint32(el);
    for (let i = 0; i < K; i++) {
      const ai = A[i]!;
      const bi = B[i]!;
      const hv = universalHash(ai, x, bi, PRIME);
      if (hv < sig[i]!) sig[i] = hv;
    }
  }

  return Uint32Array.from(sig);
}

/**
 * Carter-Wegman のユニバーサルハッシュ関数。
 * number では a*x が 2^53 を超えて整数精度が失われ得るため、BigInt で計算する。
 */
export function universalHash(a: Uint32, x: Uint32, b: Uint32, prime: Uint32): Uint32 {
  const A = BigInt(a);
  const B = BigInt(b);
  const X = BigInt(x);
  const P = BigInt(prime);
  const result = (A * X + B) % P;
  return uint32(Number(result));
}