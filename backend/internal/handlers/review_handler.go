package handlers

import (
	"errors"
	"net/http"
	"strconv"
	"strings"
	"time"

	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/models"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

type ReviewHandler struct{}

func NewReviewHandler() *ReviewHandler { return &ReviewHandler{} }

// Only expose the reviewer's public identity, never their account details.
type reviewResponse struct {
	ID        uint `json:"id"`
	ProductID uint `json:"product_id"`
	UserID    uint `json:"user_id"`
	User      struct {
		ID   uint   `json:"id"`
		Name string `json:"name"`
	} `json:"user"`
	Rating        int       `json:"rating"`
	Comment       string    `json:"comment"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
	VerifiedBuyer bool      `json:"verified_buyer"`
}

func reviewQuery(db *gorm.DB) *gorm.DB {
	return db.Table("reviews").Select(`reviews.*, users.name AS user_name,
	 EXISTS (SELECT 1 FROM transaction_items ti JOIN transactions t ON t.id = ti.transaction_id
	 WHERE ti.product_id = reviews.product_id AND t.user_id = reviews.user_id AND t.status = 'completed') AS verified_buyer`).Joins("JOIN users ON users.id = reviews.user_id")
}

type reviewRow struct {
	models.Review
	UserName      string
	VerifiedBuyer bool
}

func publicReview(row reviewRow) reviewResponse {
	r := reviewResponse{ID: row.ID, ProductID: row.ProductID, UserID: row.UserID, Rating: row.Rating, Comment: row.Comment, CreatedAt: row.CreatedAt, UpdatedAt: row.UpdatedAt, VerifiedBuyer: row.VerifiedBuyer}
	r.User.ID, r.User.Name = row.UserID, row.UserName
	return r
}

func (h *ReviewHandler) List(c *gin.Context) {
	c.Header("Cache-Control", "private, no-store")
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil || id == 0 {
		c.JSON(404, gin.H{"error": "Produk tidak ditemukan"})
		return
	}
	var product models.Product
	if err := database.DB.Where("archived = ?", false).First(&product, id).Error; err != nil {
		c.JSON(404, gin.H{"error": "Produk tidak ditemukan"})
		return
	}
	// Compute the summary from the same result set as the displayed list.
	var rows []reviewRow
	if err := reviewQuery(database.DB).Where("reviews.product_id = ?", id).Order("reviews.created_at DESC, reviews.id DESC").Scan(&rows).Error; err != nil {
		c.JSON(500, gin.H{"error": "Gagal mengambil ulasan"})
		return
	}
	data := make([]reviewResponse, 0, len(rows))
	sum := 0
	for _, row := range rows {
		data = append(data, publicReview(row))
		sum += row.Rating
	}
	average := 0.0
	if len(rows) > 0 {
		average = float64(int(float64(sum)/float64(len(rows))*10+0.5)) / 10
	}
	canReview, hasReviewed := false, false
	if value, exists := c.Get("userID"); exists {
		userID := value.(uint)
		for _, row := range rows {
			if row.UserID == userID {
				hasReviewed = true
				break
			}
		}
		if !hasReviewed {
			canReview, err = models.HasCompletedPurchase(database.DB, userID, uint(id))
			if err != nil {
				c.JSON(500, gin.H{"error": "Gagal memeriksa kelayakan ulasan"})
				return
			}
		}
	}
	c.JSON(200, gin.H{"data": data, "average_rating": average, "total_reviews": len(rows), "can_review": canReview, "has_reviewed": hasReviewed})
}

func (h *ReviewHandler) Create(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil || id == 0 {
		c.JSON(404, gin.H{"error": "Produk tidak ditemukan"})
		return
	}
	var input struct {
		Rating  int    `json:"rating" binding:"required,min=1,max=5"`
		Comment string `json:"comment" binding:"required"`
	}
	if c.ShouldBindJSON(&input) != nil || strings.TrimSpace(input.Comment) == "" {
		c.JSON(400, gin.H{"error": "Rating harus 1–5 dan komentar wajib diisi"})
		return
	}
	userID := c.MustGet("userID").(uint)
	review := models.Review{ProductID: uint(id), UserID: userID, Rating: input.Rating, Comment: strings.TrimSpace(input.Comment)}
	duplicate := errors.New("duplicate review")
	unverified := errors.New("unverified purchase")
	err = database.DB.Transaction(func(tx *gorm.DB) error {
		var product models.Product
		if err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).Where("archived = ?", false).First(&product, id).Error; err != nil {
			return err
		}
		var count int64
		if err := tx.Model(&models.Review{}).Where("product_id = ? AND user_id = ?", id, userID).Count(&count).Error; err != nil {
			return err
		}
		if count > 0 {
			return duplicate
		}
		eligible, err := models.HasCompletedPurchase(tx, userID, uint(id))
		if err != nil {
			return err
		}
		if !eligible {
			return unverified
		}
		return tx.Create(&review).Error
	})
	if errors.Is(err, duplicate) {
		c.JSON(http.StatusConflict, gin.H{"error": "Anda sudah mengulas produk ini. Hapus ulasan sebelumnya untuk menulis ulang."})
		return
	}
	if errors.Is(err, unverified) {
		c.JSON(http.StatusForbidden, gin.H{"error": "Only buyers with completed orders can review this product"})
		return
	}
	if errors.Is(err, gorm.ErrRecordNotFound) {
		c.JSON(404, gin.H{"error": "Produk tidak ditemukan"})
		return
	}
	if err != nil {
		c.JSON(500, gin.H{"error": "Gagal menyimpan ulasan"})
		return
	}
	var row reviewRow
	if err := reviewQuery(database.DB).Where("reviews.id = ?", review.ID).Scan(&row).Error; err != nil {
		c.JSON(500, gin.H{"error": "Gagal mengambil ulasan"})
		return
	}
	c.JSON(201, gin.H{"data": publicReview(row), "message": "Review posted!"})
}

func (h *ReviewHandler) Delete(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil || id == 0 {
		c.JSON(404, gin.H{"error": "Ulasan tidak ditemukan"})
		return
	}
	var review models.Review
	if database.DB.First(&review, id).Error != nil {
		c.JSON(404, gin.H{"error": "Ulasan tidak ditemukan"})
		return
	}
	if review.UserID != c.MustGet("userID").(uint) && c.GetString("userRole") != "admin" {
		c.JSON(403, gin.H{"error": "Anda tidak dapat menghapus ulasan ini"})
		return
	}
	if database.DB.Delete(&review).Error != nil {
		c.JSON(500, gin.H{"error": "Gagal menghapus ulasan"})
		return
	}
	c.JSON(200, gin.H{"message": "Review deleted"})
}
