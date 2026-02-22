export function xorshift32(state: number) {
  let x = state >>> 0;
  x ^= (x << 13)
  x ^= x >>> 17;
  x ^= (x << 5);
  return x >>> 0;
}