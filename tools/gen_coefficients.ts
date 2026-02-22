
import { xorshift32 } from "./xorshift32.js";

const UINT32_MAX = 0xFFFFFFFF; // 2^32 - 1

export function generateCoefficients(k: number, prime: number) {
  if (!Number.isInteger(k) || k <= 0) {
    throw new Error("k must be a positive integer");
  }

  if (!Number.isSafeInteger(prime)) {
    throw new Error("prime must be a safe integer");
  }
  if (prime <= 1) {
    throw new Error("prime must be greater than 1");
  }
  if (prime > UINT32_MAX) {
    throw new Error(`prime must be less than or equal to ${UINT32_MAX}`);
  }

  const INITIAL_SEED = 1;

  const A = new Array<number>(k);
  const B = new Array<number>(k);

  let s = INITIAL_SEED;
  for (let i = 0; i < k; i++) {
    s = xorshift32(s);
    A[i] = (s % (prime - 1)) + 1; // a_i ∈ [1, P-1]

    s = xorshift32(s);
    B[i] = s % prime; // b_i ∈ [0, P-1]
  }

  return { A, B };
}