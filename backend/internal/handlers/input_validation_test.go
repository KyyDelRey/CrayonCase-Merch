package handlers

import (
	"bytes"
	"encoding/json"
	"net/http/httptest"
	"strings"
	"testing"

	"ecommerce-backend/internal/config"
	"github.com/gin-gonic/gin"
)

func TestRegistrationValidation(t *testing.T) {
	for _, phone := range []string{"0123456789", "012345678901234", "+628123456789", "  +628123456789  "} {
		req := RegisterRequest{Name: "  Crew  ", Email: "  crew@example.com  ", Password: "secret", Phone: phone}
		if message := req.validate(); message != "" {
			t.Fatalf("valid phone %q rejected: %s", phone, message)
		}
		if req.Name != "Crew" || req.Email != "crew@example.com" || req.Phone != strings.TrimSpace(phone) {
			t.Fatalf("input not trimmed: %+v", req)
		}
	}
	for _, tc := range []struct{ name, value, message string }{
		{"name", " \t ", "Nama wajib diisi"},
		{"email", "crew-at-example.com", "Email harus berformat email valid"},
		{"password", "12345", "Password minimal 6 karakter"},
		{"phone", "", phoneValidationMessage},
		{"phone", "abcdefghij", phoneValidationMessage},
		{"phone", "08123abc45678", phoneValidationMessage},
		{"phone", "012345678", phoneValidationMessage},
		{"phone", "0123456789012345", phoneValidationMessage},
		{"phone", "0812 345678", phoneValidationMessage},
		{"phone", "0812-345678", phoneValidationMessage},
		{"phone", "0812345678+", phoneValidationMessage},
		{"phone", "++0812345678", phoneValidationMessage},
		{"phone", "０１２３４５６７８９", phoneValidationMessage},
	} {
		t.Run(tc.name+"/"+tc.value, func(t *testing.T) {
			payload := map[string]string{"name": "Crew", "email": "crew@example.com", "password": "secret", "phone": "081234567890"}
			payload[tc.name] = tc.value
			body, _ := json.Marshal(payload)
			r := gin.New()
			r.POST("/register", NewAuthHandler(&config.Config{}).Register)
			w := httptest.NewRecorder()
			req := httptest.NewRequest("POST", "/register", bytes.NewReader(body))
			req.Header.Set("Content-Type", "application/json")
			r.ServeHTTP(w, req)
			var response map[string]string
			json.Unmarshal(w.Body.Bytes(), &response)
			if w.Code != 400 || response["error"] != tc.message {
				t.Fatalf("unexpected rejection: %d %s", w.Code, w.Body.String())
			}
		})
	}
}

func TestCheckoutRejectsInvalidPhoneBeforeDatabaseAccess(t *testing.T) {
	for _, phone := range []string{"", "invalid-number", "123456789", "1234567890123456", "+62 812345678", "1234567890+"} {
		body, _ := json.Marshal(map[string]string{"customer_name": "Crew", "customer_phone": phone, "shipping_address": "Test address", "payment_method": "bank_transfer"})
		r := gin.New()
		r.POST("/checkout", func(c *gin.Context) { c.Set("userID", uint(1)); c.Next() }, NewTransactionHandler().Checkout)
		w := httptest.NewRecorder()
		req := httptest.NewRequest("POST", "/checkout", bytes.NewReader(body))
		req.Header.Set("Content-Type", "application/json")
		r.ServeHTTP(w, req)
		var response map[string]string
		json.Unmarshal(w.Body.Bytes(), &response)
		if w.Code != 400 || response["error"] != phoneValidationMessage {
			t.Fatalf("invalid checkout phone %q accepted: %d %s", phone, w.Code, w.Body.String())
		}
	}
}
