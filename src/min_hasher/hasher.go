package hasher

import (
	_ "embed"
	"encoding/json"
	"fmt"
)

//go:embed params.json
var paramsJSON []byte

type Params struct {
	K     int      `json:"K"`
	PRIME uint32   `json:"PRIME"`
	A     []uint32 `json:"A"`
	B     []uint32 `json:"B"`
}

/**
 * 与えられた要素集合に対して MinHash シグネチャを計算する。
 *
 * @param elements 要素の配列. 必ず uint32 の整数でなければならない。
 * @returns MinHash シグネチャ
 */
func NewMinHasher() minHasher {
	var params Params
	if err := json.Unmarshal(paramsJSON, &params); err != nil {
		panic(fmt.Sprintf("failed to unmarshal params: %v", err))
	}
	return minHasher{
		K:     params.K,
		PRIME: params.PRIME,
		A:     params.A,
		B:     params.B,
	}
}

type minHasher struct {
	K     int
	PRIME uint32
	A     []uint32
	B     []uint32
}

func (h minHasher) ComputeMinHash(elements []uint32) []uint32 {
	sig := make([]uint32, h.K)
	for i := 0; i < h.K; i++ {
		sig[i] = h.PRIME
	}

	for _, el := range elements {
		x := el % h.PRIME // x を [0, PRIME-1] の範囲に折り返す

		for i := 0; i < h.K; i++ {
			ai := h.A[i]
			bi := h.B[i]
			hv := universalHash(ai, x, bi, h.PRIME)
			if hv < sig[i] {
				sig[i] = hv
			}
		}
	}

	return sig
}

/**
 * Carter-Wegman のユニバーサルハッシュ関数。
 * number では a*x が 2^53 を超えて整数精度が失われ得るため、uint64 で計算する。
 */
func universalHash(a uint32, x uint32, b uint32, prime uint32) uint32 {
	hv := (uint64(a)*uint64(x) + uint64(b)) % uint64(prime)
	return uint32(hv)
}
