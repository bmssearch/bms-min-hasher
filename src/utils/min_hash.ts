export class MinHash {
  constructor(private values: number[]) { }

  length() {
    return this.values.length;
  }

  similarity(other: MinHash): number {
    if (this.length() !== other.length()) {
      throw new Error("MinHash length mismatch");
    }

    let equal = 0;

    for (let i = 0; i < this.length(); i++) {
      if (this.values[i] === other.values[i]) {
        equal++;
      }
    }

    return equal / this.length();
  }

  distance(other: MinHash): number {
    return 1 - this.similarity(other);
  }

  splitIntoBands(bandCount: number): number[][] {
    if (this.length() % bandCount !== 0) {
      throw new Error("MinHash length must be divisible by bandCount");
    }

    const rowsPerBand = this.length() / bandCount;
    const bands: number[][] = [];
    for (let i = 0; i < bandCount; i++) {
      const start = i * rowsPerBand;
      const end = start + rowsPerBand;
      bands.push(this.values.slice(start, end));
    }
    return bands;
  }
}