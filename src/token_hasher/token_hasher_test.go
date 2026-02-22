package token_hasher

import (
	_ "embed"
	"encoding/json"
	"testing"

	"github.com/google/go-cmp/cmp"
)

//go:embed golden.token_hasher.json
var goldenJson []byte

func TestHashTokens(t *testing.T) {
	type golden struct {
		Name     string   `json:"name"`
		Tokens   []string `json:"tokens"`
		Expected []uint32 `json:"expected"`
	}

	var goldens []golden
	if err := json.Unmarshal(goldenJson, &goldens); err != nil {
		t.Fatalf("failed to unmarshal golden: %v", err)
	}

	for _, golden := range goldens {
		t.Run(golden.Name, func(t *testing.T) {
			res := HashTokens(golden.Tokens)
			if diff := cmp.Diff(golden.Expected, res); diff != "" {
				t.Errorf("HashTokens() mismatch (-want +got):\n%s", diff)
			}
		})
	}
}
