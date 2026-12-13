package handlers

import (
	"errors"
	"net/http"
	"sort"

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
		if err := tx.Model(&order).Update("status", status).Error; err != nil {
			return err
		}
		order.Status = status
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
