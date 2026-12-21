package handlers

import (
	"errors"
	"net/http"
	"time"

	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/models"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

var (
	errPaymentNotPending = errors.New("Hanya pesanan berstatus pending yang dapat dibayar")
	errPaymentForbidden  = errors.New("Anda tidak memiliki akses ke pesanan ini")
)

// Pay simulates an in-app payment for the logged-in buyer. Only pending orders
// owned by the buyer can be paid; stock was already reserved during checkout,
// so this endpoint only advances the status to processing.
func (h *TransactionHandler) Pay(c *gin.Context) {
	userID := c.MustGet("userID").(uint)
	id := c.Param("id")

	var order models.Transaction
	err := database.DB.Transaction(func(tx *gorm.DB) error {
		if err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).First(&order, "id = ?", id).Error; err != nil {
			return err
		}
		if order.UserID != userID {
			return errPaymentForbidden
		}
		if order.Status != "pending" {
			return errPaymentNotPending
		}

		if err := tx.Model(&order).Updates(map[string]interface{}{
			"status":     "processing",
			"updated_at": time.Now(),
		}).Error; err != nil {
			return err
		}
		order.Status = "processing"
		return nil
	})
	if err != nil {
		switch {
		case errors.Is(err, gorm.ErrRecordNotFound):
			c.JSON(http.StatusNotFound, gin.H{"error": "Transaksi tidak ditemukan"})
		case errors.Is(err, errPaymentForbidden):
			c.JSON(http.StatusForbidden, gin.H{"error": errPaymentForbidden.Error()})
		case errors.Is(err, errPaymentNotPending):
			c.JSON(http.StatusBadRequest, gin.H{"error": errPaymentNotPending.Error()})
		default:
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memproses pembayaran pesanan"})
		}
		return
	}

	database.DB.Preload("Items", orderItemsWithReviews(userID)).Preload("Items.Product").First(&order, order.ID)

	c.JSON(http.StatusOK, gin.H{
		"message": "Pembayaran berhasil! Pesanan sedang dikemas.",
		"data":    order,
	})
}
