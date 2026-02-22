import xxhash from "xxhash-wasm";


export async function hashTokens(tokens: string[]): Promise<number[]> {
  const encoder = new TextEncoder();
  const hasher = await xxhash();

  const res = tokens.map(token => {
    const b = encoder.encode(token); // 文字列をUTF8のバイト表現に変換
    return hasher.h32Raw(b, 0);
  })

  return res;
}