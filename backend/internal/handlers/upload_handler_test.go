package handlers

import (
	"bytes"
	"encoding/json"
	"image"
	"image/png"
	"mime/multipart"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"

	"ecommerce-backend/internal/middleware"

	"github.com/gin-gonic/gin"
)

func TestAdminImageUpload(t *testing.T) {
	gin.SetMode(gin.TestMode)
	directory := filepath.Join(t.TempDir(), "uploads")
	router := gin.New()
	router.POST("/api/admin/upload", middleware.AuthMiddleware("test-secret"), middleware.AdminMiddleware(), NewUploadHandler(directory))
	router.Static("/uploads", directory)
	adminToken, _ := middleware.GenerateToken(1, "admin@example.test", "admin", "test-secret")
	userToken, _ := middleware.GenerateToken(2, "user@example.test", "user", "test-secret")
	var imageData bytes.Buffer
	if err := png.Encode(&imageData, image.NewRGBA(image.Rect(0, 0, 2, 2))); err != nil {
		t.Fatal(err)
	}
	cases := []struct {
		name, filename, token string
		data                  []byte
		status                int
	}{
		{"no auth", "photo.png", "", imageData.Bytes(), http.StatusUnauthorized},
		{"user denied", "photo.png", userToken, imageData.Bytes(), http.StatusForbidden},
		{"valid PNG", "../../photo.PNG", adminToken, imageData.Bytes(), http.StatusOK},
		{"unsupported", "photo.svg", adminToken, []byte("<svg></svg>"), http.StatusBadRequest},
		{"fake image", "photo.png", adminToken, []byte("not an image"), http.StatusBadRequest},
		{"wrong extension", "photo.jpg", adminToken, imageData.Bytes(), http.StatusBadRequest},
		{"empty", "photo.png", adminToken, nil, http.StatusBadRequest},
		{"oversized", "photo.png", adminToken, make([]byte, maxImageSize+1), http.StatusBadRequest},
		{"oversized request", "photo.png", adminToken, make([]byte, maxImageSize+128*1024), http.StatusBadRequest},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			var body bytes.Buffer
			writer := multipart.NewWriter(&body)
			part, err := writer.CreateFormFile("file", tc.filename)
			if err != nil {
				t.Fatal(err)
			}
			part.Write(tc.data)
			writer.Close()
			req := httptest.NewRequest(http.MethodPost, "/api/admin/upload", &body)
			req.Header.Set("Content-Type", writer.FormDataContentType())
			if tc.token != "" {
				req.Header.Set("Authorization", "Bearer "+tc.token)
			}
			res := httptest.NewRecorder()
			router.ServeHTTP(res, req)
			if res.Code != tc.status {
				t.Fatalf("status %d, want %d: %s", res.Code, tc.status, res.Body.String())
			}
			if tc.status == http.StatusOK {
				var payload struct {
					URL string `json:"url"`
				}
				if err := json.Unmarshal(res.Body.Bytes(), &payload); err != nil {
					t.Fatal(err)
				}
				stored, err := os.ReadFile(filepath.Join(directory, filepath.Base(payload.URL)))
				if err != nil || !bytes.Equal(stored, tc.data) {
					t.Fatalf("stored image differs: %v", err)
				}
				get := httptest.NewRecorder()
				router.ServeHTTP(get, httptest.NewRequest(http.MethodGet, payload.URL, nil))
				if get.Code != http.StatusOK || !bytes.Equal(get.Body.Bytes(), tc.data) {
					t.Fatal("uploaded image cannot be retrieved")
				}
			}
		})
	}
	files, err := os.ReadDir(directory)
	if err != nil || len(files) != 1 {
		t.Fatalf("invalid uploads left files behind: count=%d, error=%v", len(files), err)
	}
}
