package token_hasher

import (
	"github.com/pierrec/xxHash/xxHash32"
)

func HashTokens(tokens []string) []uint32 {
	res := make([]uint32, 0, len(tokens))

	for _, token := range tokens {
		x := xxHash32.New(0)

		b := []byte(token) // 文字列のUTF8におけるバイト表現を得る
		x.Write(b)

		res = append(res, x.Sum32())
	}

	return res
}
