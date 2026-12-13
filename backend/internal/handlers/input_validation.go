package handlers

import (
	"regexp"
	"strings"
	"unicode/utf8"

	"github.com/go-playground/validator/v10"
)

const phoneValidationMessage = "Nomor telepon harus berupa 10–15 digit angka, dengan tanda + opsional di awal"

var phonePattern = regexp.MustCompile(`^\+?[0-9]{10,15}$`)
var registrationValidator = validator.New()

func (req *RegisterRequest) validate() string {
	req.Name = strings.TrimSpace(req.Name)
	req.Email = strings.TrimSpace(req.Email)
	req.Phone = strings.TrimSpace(req.Phone)
	if req.Name == "" {
		return "Nama wajib diisi"
	}
	if registrationValidator.Var(req.Email, "required,email") != nil {
		return "Email harus berformat email valid"
	}
	if utf8.RuneCountInString(req.Password) < 6 {
		return "Password minimal 6 karakter"
	}
	if !phonePattern.MatchString(req.Phone) {
		return phoneValidationMessage
	}
	return ""
}
