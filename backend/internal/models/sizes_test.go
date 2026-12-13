package models

import "testing"

func TestCartSize(t *testing.T) {
	for _, tc := range []struct {
		name        string
		sizes       []string
		input, want string
		valid       bool
	}{
		{"sizeless", []string{}, "", "", true},
		{"discard stale size", nil, "XL", "", true},
		{"apparel", []string{"S", "L"}, " l ", "L", true},
		{"missing apparel size", []string{"S", "L"}, "", "", false},
		{"unknown size", []string{"S", "L"}, "XL", "", false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			got, valid := (Product{Sizes: tc.sizes}).CartSize(tc.input)
			if got != tc.want || valid != tc.valid {
				t.Fatalf("got %q/%v, want %q/%v", got, valid, tc.want, tc.valid)
			}
		})
	}
}
