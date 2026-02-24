declare const Uint32Brand: unique symbol;

export type Uint32 = number & { [Uint32Brand]: never };

const UINT32_MAX = 0xFFFFFFFF as const;
export function uint32(value: number): Uint32 {
  if (!Number.isInteger(value)) {
    throw new Error(`Value must be an integer, got ${value}`);
  }
  if (value < 0 || value > UINT32_MAX) {
    throw new Error(`Value must be in the range [0, ${UINT32_MAX}], got ${value}`);
  }
  return value as Uint32;
}