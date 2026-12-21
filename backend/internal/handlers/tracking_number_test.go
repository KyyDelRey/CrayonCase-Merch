package handlers

import (
	"strings"
	"testing"
)

func TestNormalizeTrackingNumber(t *testing.T) {
	valid := "JNE-001 234"
	cases := []struct {
		name    string
		input   *string
		want    *string
		wantErr string
	}{
		{name: "nil keeps existing value", input: nil, want: nil},
		{name: "trims surrounding spaces", input: strPtr("  JP1234567890  "), want: strPtr("JP1234567890")},
		{name: "empty clears value", input: strPtr("   "), want: strPtr("")},
		{name: "letters numbers hyphen and single spaces", input: &valid, want: &valid},
		{name: "max 100 characters", input: strPtr(strings.Repeat("A", 100)), want: strPtr(strings.Repeat("A", 100))},
		{name: "over 100 characters", input: strPtr(strings.Repeat("A", 101)), wantErr: "Nomor resi maksimal 100 karakter"},
		{name: "rejects special characters", input: strPtr("JP@123"), wantErr: "Nomor resi hanya boleh berisi huruf, angka, spasi tunggal, dan tanda -"},
		{name: "rejects consecutive spaces", input: strPtr("JP  123"), wantErr: "Nomor resi hanya boleh berisi huruf, angka, spasi tunggal, dan tanda -"},
		{name: "rejects tabs", input: strPtr("JP\t123"), wantErr: "Nomor resi hanya boleh berisi huruf, angka, spasi tunggal, dan tanda -"},
		{name: "rejects newlines", input: strPtr("JP\n123"), wantErr: "Nomor resi hanya boleh berisi huruf, angka, spasi tunggal, dan tanda -"},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			got, gotErr := normalizeTrackingNumber(tc.input)
			if gotErr != tc.wantErr {
				t.Fatalf("error = %q, want %q", gotErr, tc.wantErr)
			}
			if tc.want == nil {
				if got != nil {
					t.Fatalf("got %q, want nil", *got)
				}
				return
			}
			if got == nil {
				t.Fatalf("got nil, want %q", *tc.want)
			}
			if *got != *tc.want {
				t.Fatalf("got %q, want %q", *got, *tc.want)
			}
		})
	}
}

func strPtr(value string) *string {
	return &value
}
