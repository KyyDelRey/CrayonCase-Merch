package handlers

import (
	"crypto/rand"
	"errors"
	"math/big"
	"strings"
	"time"

	"ecommerce-backend/internal/models"
	"gorm.io/gorm"
)

const (
	trackingNumberMaxAttempts = 8
	trackingUpperAlphabet     = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
)

var (
	errTrackingNumberGenerate  = errors.New("Gagal membuat nomor resi otomatis")
	errTrackingNumberExhausted = errors.New("nomor resi unik tidak tersedia")
)

// randomDigits builds an unbiased numeric suffix using crypto/rand.
func randomDigits(length int) (string, error) {
	var builder strings.Builder
	builder.Grow(length)
	for i := 0; i < length; i++ {
		value, err := rand.Int(rand.Reader, big.NewInt(10))
		if err != nil {
			return "", err
		}
		builder.WriteByte(byte('0' + value.Int64()))
	}
	return builder.String(), nil
}

func randomUpperAlphanumeric(length int) (string, error) {
	var builder strings.Builder
	builder.Grow(length)
	limit := big.NewInt(int64(len(trackingUpperAlphabet)))
	for i := 0; i < length; i++ {
		value, err := rand.Int(rand.Reader, limit)
		if err != nil {
			return "", err
		}
		builder.WriteByte(trackingUpperAlphabet[value.Int64()])
	}
	return builder.String(), nil
}

// trackingNumberForCourier returns a courier-specific tracking number format.
// The courier match is case-insensitive and the default format includes the
// current date plus four uppercase alphanumeric characters.
func trackingNumberForCourier(courier string, now time.Time) (string, error) {
	normalized := strings.ToLower(strings.TrimSpace(courier))

	switch {
	case strings.Contains(normalized, "j&t"), strings.Contains(normalized, "jnt"):
		digits, err := randomDigits(10)
		return "JP" + digits, err
	case strings.Contains(normalized, "sicepat"):
		digits, err := randomDigits(9)
		return "004" + digits, err
	case strings.Contains(normalized, "jne"):
		digits, err := randomDigits(10)
		return "JNE" + digits, err
	default:
		suffix, err := randomUpperAlphanumeric(4)
		return "CC" + now.Format("20060102") + suffix, err
	}
}

// GenerateTrackingNumber creates a unique tracking number for the courier.
// It retries a few times if the generated value already exists.
func GenerateTrackingNumber(db *gorm.DB, courier string) (string, error) {
	if db == nil {
		return "", errTrackingNumberGenerate
	}

	for attempt := 0; attempt < trackingNumberMaxAttempts; attempt++ {
		candidate, err := trackingNumberForCourier(courier, time.Now())
		if err != nil {
			return "", err
		}

		var count int64
		if err := db.Model(&models.Transaction{}).
			Where("tracking_number = ?", candidate).
			Count(&count).Error; err != nil {
			return "", err
		}
		if count == 0 {
			return candidate, nil
		}
	}

	return "", errTrackingNumberExhausted
}
