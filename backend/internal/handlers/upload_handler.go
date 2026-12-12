package handlers

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

const maxImageSize = 5 * 1024 * 1024

// NewUploadHandler stores validated images in the directory served at /uploads.
func NewUploadHandler(directory string) gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, maxImageSize+64*1024)
		if err := c.Request.ParseMultipartForm(maxImageSize + 64*1024); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Upload tidak valid atau melebihi batas 5MB"})
			return
		}
		defer c.Request.MultipartForm.RemoveAll()
		file, header, err := c.Request.FormFile("file")
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Pilih gambar pada field file"})
			return
		}
		defer file.Close()
		ext := strings.ToLower(filepath.Ext(header.Filename))
		allowed := map[string]string{".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp"}
		mime, ok := allowed[ext]
		if !ok {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Gunakan gambar JPG, JPEG, PNG, atau WEBP"})
			return
		}
		data, err := io.ReadAll(io.LimitReader(file, maxImageSize+1))
		if err != nil || len(data) == 0 || len(data) > maxImageSize {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Gambar harus berukuran maksimal 5MB dan tidak boleh kosong"})
			return
		}
		if http.DetectContentType(data) != mime {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Isi file tidak sesuai dengan format gambar"})
			return
		}
		if err := os.MkdirAll(directory, 0755); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Folder upload tidak tersedia"})
			return
		}
		output, err := os.CreateTemp(directory, "merch-*"+ext)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan gambar"})
			return
		}
		_, writeErr := output.Write(data)
		closeErr := output.Close()
		if writeErr != nil || closeErr != nil {
			os.Remove(output.Name())
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan gambar"})
			return
		}
		c.JSON(http.StatusOK, gin.H{"url": "/uploads/" + filepath.Base(output.Name())})
	}
}
