package integration_test

import (
	"embed"
	_ "embed"
	"encoding/json"
	"io/fs"
	"testing"

	"github.com/bmssearch/bms-min-hasher/src/min_hasher"
	"github.com/bmssearch/bms-min-hasher/src/token_hasher"
	"github.com/google/go-cmp/cmp"
)

//go:embed testdata/*
var testdata embed.FS

type Golden struct {
	KeysoundFilenames []string `json:"keysoundFilenames"`
	Minhash           []uint32 `json:"minhash"` // TS 側が number[] なら要調整（int/uint32等）
}

func TestConsistency(t *testing.T) {
	var bmsPaths []string
	if paths, err := fs.Glob(testdata, "testdata/*.bme"); err == nil {
		bmsPaths = append(bmsPaths, paths...)
	} else {
		t.Fatal(err)
	}
	if paths, err := fs.Glob(testdata, "testdata/*.bms"); err == nil {
		bmsPaths = append(bmsPaths, paths...)
	} else {
		t.Fatal(err)
	}

	if len(bmsPaths) == 0 {
		t.Fatal("no bms/bme files found")
	}

	for _, bmsPath := range bmsPaths {
		t.Run(bmsPath, func(t *testing.T) {
			goldenPath := bmsPath[:len(bmsPath)-4] + ".json" // ".bms" ".bme" とも 4 文字
			gbuf, err := fs.ReadFile(testdata, goldenPath)
			if err != nil {
				t.Fatalf("golden not found: %s: %v", goldenPath, err)
			}

			var g Golden
			if err := json.Unmarshal(gbuf, &g); err != nil {
				t.Fatalf("golden json parse failed: %s: %v", goldenPath, err)
			}

			tokens := token_hasher.HashTokens(g.KeysoundFilenames)

			hasher := min_hasher.NewMinHasher()
			minhash := hasher.ComputeMinHash(tokens)

			if diff := cmp.Diff(g.Minhash, minhash); diff != "" {
				t.Errorf("minhash mismatch: %s", diff)
			}
		})
	}
}
