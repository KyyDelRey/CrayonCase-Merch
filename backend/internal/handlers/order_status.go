package handlers

import (
	"errors"
	"net/http"
	"sort"
	"strings"

	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/models"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

var errAlreadyCancelled = errors.New("Order is already cancelled")
var errCannotCancel = errors.New("Only pending orders can be cancelled")

// Lock the order for every status change so concurrent user/admin requests
// cannot restore inventory twice or reopen an order after its stock was returned.
func changeOrderStatus(id string, ownerID *uint, status string) (models.Transaction, error) {
	return changeOrderStatusWithTracking(id, ownerID, status, nil)
}

func changeOrderStatusWithTracking(id string, ownerID *uint, status string, trackingNumber *string) (models.Transaction, error) {
	var order models.Transaction
	err := database.DB.Transaction(func(tx *gorm.DB) error {
		query := tx.Clauses(clause.Locking{Strength: "UPDATE"})
		if ownerID != nil {
			query = query.Where("user_id = ?", *ownerID)
		}
		if err := query.First(&order, "id = ?", id).Error; err != nil {
			return err
		}
		if order.Status == "cancelled" {
			return errAlreadyCancelled
		}
		if ownerID != nil && order.Status != "pending" {
			return errCannotCancel
		}
		if status == "cancelled" {
			if err := tx.Where("transaction_id = ?", order.ID).Find(&order.Items).Error; err != nil {
				return err
			}
			quantities := map[uint]int{}
			for _, item := range order.Items {
				quantities[item.ProductID] += item.Quantity
			}
			ids := make([]uint, 0, len(quantities))
			for id := range quantities {
				ids = append(ids, id)
			}
			sort.Slice(ids, func(i, j int) bool { return ids[i] < ids[j] })
			for _, id := range ids {
				result := tx.Model(&models.Product{}).Where("id = ?", id).Updates(map[string]interface{}{
					"stock":      gorm.Expr("stock + ?", quantities[id]),
					"sold_count": gorm.Expr("GREATEST(0, sold_count - ?)", quantities[id]),
				})
				if result.Error != nil {
					return result.Error
				}
				if result.RowsAffected != 1 {
					return errors.New("Gagal mengembalikan stok produk")
				}
			}
		}
		// When shipping an order that still has no tracking number and the
		// admin left the field empty, let the server generate one that matches
		// the order's courier. Existing numbers are preserved, and a manual
		// value from the admin always wins.
		if status == "shipped" &&
			strings.TrimSpace(order.TrackingNumber) == "" &&
			(trackingNumber == nil || strings.TrimSpace(*trackingNumber) == "") {
			generated, err := GenerateTrackingNumber(tx, order.ShippingMethod)
			if err != nil {
				return errTrackingNumberGenerate
			}
			trackingNumber = &generated
		}

		updates := map[string]interface{}{"status": status}
		if trackingNumber != nil {
			updates["tracking_number"] = *trackingNumber
		}
		if err := tx.Model(&order).Updates(updates).Error; err != nil {
			return err
		}
		order.Status = status
		if trackingNumber != nil {
			order.TrackingNumber = *trackingNumber
		}
		return nil
	})
	return order, err
}

func respondOrderStatusError(c *gin.Context, err error) {
	switch {
	case errors.Is(err, gorm.ErrRecordNotFound):
		c.JSON(http.StatusNotFound, gin.H{"error": "Transaksi tidak ditemukan"})
	case errors.Is(err, errAlreadyCancelled), errors.Is(err, errCannotCancel):
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
	case errors.Is(err, errTrackingNumberGenerate):
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat nomor resi otomatis"})
	default:
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memperbarui status dan stok pesanan"})
	}
}

func (h *TransactionHandler) Cancel(c *gin.Context) {
	userID := c.MustGet("userID").(uint)
	order, err := changeOrderStatus(c.Param("id"), &userID, "cancelled")
	if err != nil {
		respondOrderStatusError(c, err)
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Pesanan dibatalkan dan stok dikembalikan", "data": order})
}
