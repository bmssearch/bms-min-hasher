# 特徴を表す文字列集合のハッシュ化

のちの計算の入力に使用するため、特徴を表す文字列集合を uint32 の集合にハッシュ化する方法を定義します。

1. 特徴を表す文字列をUTF-8のバイト表現に変換します。
2. バイト列を `XXH32` でハッシュ化します。このときシード値は `0` とします。  
   ref: https://github.com/Cyan4973/xxHash/blob/dev/doc/xxhash_spec.md#xxh32-algorithm-description
3. 上記の操作をすべての特徴文字列に適用し、 uint32 の集合を得ます。