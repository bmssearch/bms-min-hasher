# bms-min-hasher

`bms-min-hasher` is a TypeScript library for creating MinHash signatures from BMS/BMSON chart features.

## Install

```bash
npm install @bmssearch/bms-min-hasher
```

## Usage

```ts
import {
  toConventionalFeatureSet,
  hashTokens,
  computeMinHash,
} from "@bmssearch/bms-min-hasher";

const features = toConventionalFeatureSet("#TITLE SAMPLE\n#BPM 180\n#00111:0100");
const hashed = await hashTokens(features.tokens);
const signature = computeMinHash(hashed);

console.log(signature);
```