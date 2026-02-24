import xxhash from "xxhash-wasm";
import { uint32 } from "../uint32.js";


export async function hashTokens(tokens: string[]): Promise<Uint32Array> {
  const encoder = new TextEncoder();
  const hasher = await xxhash();

  const res = tokens.map(token => {
    const b = encoder.encode(token); // 文字列をUTF8のバイト表現に変換
    const hash = hasher.h32Raw(b, 0);
    return uint32(hash);
  })

  return Uint32Array.from(res);
}