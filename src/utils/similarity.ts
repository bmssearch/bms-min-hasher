export function similarity(sig1: Uint32Array, sig2: Uint32Array): number {
  if (sig1.length !== sig2.length) {
    throw new Error("MinHash signature length mismatch");
  }

  const len = sig1.length;
  let equal = 0;

  for (let i = 0; i < len; i++) {
    if (sig1[i] === sig2[i]) {
      equal++;
    }
  }

  return equal / len;
}
