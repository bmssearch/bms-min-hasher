package min_hasher

import (
	_ "embed"
	"encoding/json"
	"testing"

	"github.com/google/go-cmp/cmp"
)

//go:embed golden.compute_min_hash.json
var computeminHashGolden []byte

func TestComputeMinHash(t *testing.T) {
	type golden struct {
		Name     string   `json:"name"`
		Elements []uint32 `json:"elements"`
		Expected []uint32 `json:"expected"`
	}

	var goldens []golden
	if err := json.Unmarshal(computeminHashGolden, &goldens); err != nil {
		t.Fatalf("failed to unmarshal golden: %v", err)
	}

	for _, g := range goldens {
		t.Run(g.Name, func(t *testing.T) {
			hasher := NewMinHasher()
			got := hasher.ComputeMinHash(g.Elements)
			if diff := cmp.Diff(g.Expected, got); diff != "" {
				t.Fatalf("mismatch (-expected +got):\n%s", diff)
			}
		})
	}
}

//go:embed golden.universal_hash.json
var universalHashGolden []byte

func TestUniversalHash(t *testing.T) {
	type golden struct {
		Name     string `json:"name"`
		A        uint32 `json:"a"`
		X        uint32 `json:"x"`
		B        uint32 `json:"b"`
		Prime    uint32 `json:"prime"`
		Expected uint32 `json:"expected"`
	}

	var goldens []golden
	if err := json.Unmarshal(universalHashGolden, &goldens); err != nil {
		t.Fatalf("failed to unmarshal golden: %v", err)
	}

	for _, g := range goldens {
		t.Run(g.Name, func(t *testing.T) {
			got := universalHash(g.A, g.X, g.B, g.Prime)
			if got != g.Expected {
				t.Fatalf("expected %d, got %d", g.Expected, got)
			}
		})
	}
}
