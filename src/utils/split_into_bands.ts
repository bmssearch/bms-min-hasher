export function splitIntoBands(values: Uint32Array, bandCount: number): Uint32Array[] {
  if (values.length % bandCount !== 0) {
    throw new Error("MinHash length must be divisible by bandCount");
  }

  const rowsPerBand = values.length / bandCount;
  const bands = new Array<Uint32Array>(bandCount);
  for (let i = 0; i < bandCount; i++) {
    const start = i * rowsPerBand;
    const end = start + rowsPerBand;
    bands[i] = values.slice(start, end);
  }
  return bands;
}