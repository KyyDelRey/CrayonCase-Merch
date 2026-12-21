package handlers

import (
	"regexp"
	"testing"
	"time"
)

func TestTrackingNumberForCourier(t *testing.T) {
	fixedNow := time.Date(2026, time.December, 21, 10, 0, 0, 0, time.UTC)

	cases := []struct {
		name    string
		courier string
		pattern string
	}{
		{name: "j&t express", courier: "Express Courier (J&T Express)", pattern: `^JP\d{10}$`},
		{name: "j&t case insensitive", courier: "j&t", pattern: `^JP\d{10}$`},
		{name: "jnt alias", courier: "JNT Cargo", pattern: `^JP\d{10}$`},
		{name: "sicepat", courier: "Standard Saver (SiCepat Halo)", pattern: `^004\d{9}$`},
		{name: "jne", courier: "Cargo & Heavy Freight (JNE Trucking)", pattern: `^JNE\d{10}$`},
		{name: "default format", courier: "Other Courier", pattern: `^CC20261221[A-Z0-9]{4}$`},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			got, err := trackingNumberForCourier(tc.courier, fixedNow)
			if err != nil {
				t.Fatalf("unexpected error: %v", err)
			}
			if !regexp.MustCompile(tc.pattern).MatchString(got) {
				t.Fatalf("tracking number %q does not match %q", got, tc.pattern)
			}
		})
	}
}
