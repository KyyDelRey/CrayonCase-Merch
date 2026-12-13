package handlers

import (
	"errors"
	"net/http"

	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

type CartHandler struct{}

func NewCartHandler() *CartHandler {
	return &CartHandler{}
}

// GetCart mengambil semua item di keranjang milik user yang sedang login
func (h *CartHandler) GetCart(c *gin.Context) {
	userID, _ := c.Get("userID")

	var items []models.CartItem
	if err := database.DB.Where("user_id = ?", userID).Preload("Product").Preload("Product.Category").Find(&items).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil keranjang belanja"})
		return
	}

	var subtotal float64
	for _, item := range items {
		itemPrice := item.Product.Price
		if item.Product.DiscountPrice > 0 {
			itemPrice = item.Product.DiscountPrice
		}
		subtotal += itemPrice * float64(item.Quantity)
	}

	c.JSON(http.StatusOK, gin.H{
		"data":     items,
		"subtotal": subtotal,
		"count":    len(items),
	})
}

type AddToCartInput struct {
	ProductID uint   `json:"product_id" binding:"required"`
	Quantity  int    `json:"quantity"`
	Size      string `json:"size"`
}

// AddToCart menambahkan produk ke keranjang
func (h *CartHandler) AddToCart(c *gin.Context) {
	userID := c.MustGet("userID").(uint)

	var input AddToCartInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID produk wajib disertakan"})
		return
	}

	qty := input.Quantity
	if qty <= 0 {
		qty = 1
	}

	var cartItem models.CartItem
	status := http.StatusInternalServerError
	err := database.DB.Transaction(func(tx *gorm.DB) error {
		var product models.Product
		if err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).Where("archived = ?", false).First(&product, input.ProductID).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				status = http.StatusNotFound
				return errors.New("Produk tidak ditemukan")
			}
			return err
		}
		size, valid := product.CartSize(input.Size)
		if !valid {
			status = http.StatusBadRequest
			return errors.New("Pilih ukuran produk yang tersedia")
		}
		var total int64
		if err := tx.Model(&models.CartItem{}).Where("user_id = ? AND product_id = ?", userID, input.ProductID).Select("COALESCE(SUM(quantity), 0)").Scan(&total).Error; err != nil {
			return err
		}
		if total+int64(qty) > int64(product.Stock) {
			status = http.StatusBadRequest
			return errors.New("Total kuantitas melebihi stok yang tersedia")
		}
		err := tx.Where("user_id = ? AND product_id = ? AND size = ?", userID, input.ProductID, size).First(&cartItem).Error
		if err == nil {
			cartItem.Quantity += qty
			return tx.Save(&cartItem).Error
		}
		if !errors.Is(err, gorm.ErrRecordNotFound) {
			return err
		}
		cartItem = models.CartItem{UserID: userID, ProductID: input.ProductID, Quantity: qty, Size: size}
		return tx.Create(&cartItem).Error
	})
	if err != nil {
		message := "Gagal menambahkan produk ke keranjang"
		if status != http.StatusInternalServerError {
			message = err.Error()
		}
		c.JSON(status, gin.H{"error": message})
		return
	}

	// Ambil kembali data lengkap dengan relasi produk
	database.DB.Preload("Product").First(&cartItem, cartItem.ID)

	c.JSON(http.StatusOK, gin.H{
		"message": "Produk berhasil ditambahkan ke keranjang!",
		"data":    cartItem,
	})
}

type UpdateQuantityInput struct {
	Quantity int `json:"quantity" binding:"required,min=1"`
}

// UpdateQuantity mengubah kuantitas suatu item keranjang
func (h *CartHandler) UpdateQuantity(c *gin.Context) {
	userID := c.MustGet("userID").(uint)
	id := c.Param("id")

	var cartItem models.CartItem
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).Preload("Product").First(&cartItem).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Item keranjang tidak ditemukan"})
		return
	}

	var input UpdateQuantityInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Kuantitas minimal 1"})
		return
	}

	var otherQuantity int64
	if err := database.DB.Model(&models.CartItem{}).Where("user_id = ? AND product_id = ? AND id <> ?", userID, cartItem.ProductID, cartItem.ID).Select("COALESCE(SUM(quantity), 0)").Scan(&otherQuantity).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memeriksa stok"})
		return
	}
	if int64(cartItem.Product.Stock) < int64(input.Quantity)+otherQuantity {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Kuantitas melebihi stok yang tersedia"})
		return
	}

	cartItem.Quantity = input.Quantity
	if err := database.DB.Save(&cartItem).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memperbarui kuantitas"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Kuantitas berhasil diperbarui", "data": cartItem})
}

// DeleteCartItem menghapus satu item dari keranjang
func (h *CartHandler) DeleteCartItem(c *gin.Context) {
	userID := c.MustGet("userID").(uint)
	id := c.Param("id")

	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).Delete(&models.CartItem{}).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menghapus item dari keranjang"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Item berhasil dihapus dari keranjang"})
}
