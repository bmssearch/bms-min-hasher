
import PARAMS from "./params.json" with { type: "json" };

const { PRIME, K, A, B } = PARAMS;

/**
 * 与えられた要素集合に対して MinHash シグネチャを計算する。
 * 
 * @param elements 要素の配列. 必ず uint32 の整数でなければならない。
 * @returns MinHash シグネチャ
 */
export function computeMinHash(elements: number[]): number[] {
  const sig = new Array<number>(K).fill(PRIME);

  for (const el of elements) {
    assertUint32(el);
    const x = el % PRIME; // x を [0, PRIME-1] の範囲に折り返す

    for (let i = 0; i < K; i++) {
      const ai = A[i]!;
      const bi = B[i]!;
      const hv = universalHash(ai, x, bi, PRIME);
      if (hv < sig[i]!) sig[i] = hv;
    }
  }

  return sig;
}

/**
 * Carter-Wegman のユニバーサルハッシュ関数。
 * number では a*x が 2^53 を超えて整数精度が失われ得るため、BigInt で計算する。
 */
export function universalHash(a: number, x: number, b: number, prime: number): number {
  const A = BigInt(a);
  const B = BigInt(b);
  const X = BigInt(x);
  const P = BigInt(prime);
  return Number((A * X + B) % P);
}

const UINT32_MAX = 0xFFFFFFFF;
function assertUint32(value: number): asserts value is number {
  if (!Number.isInteger(value)) {
    throw new Error(`Value must be an integer, got ${value}`);
  }
  if (value < 0 || value > UINT32_MAX) {
    throw new Error(`Value must be in the range [0, ${UINT32_MAX}], got ${value}`);
  }
}
