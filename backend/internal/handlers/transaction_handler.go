package handlers

import (
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type TransactionHandler struct{}

func NewTransactionHandler() *TransactionHandler {
	return &TransactionHandler{}
}

type CheckoutInput struct {
	CustomerName    string `json:"customer_name" binding:"required"`
	CustomerPhone   string `json:"customer_phone"`
	ShippingAddress string `json:"shipping_address" binding:"required"`
	ShippingMethod  string `json:"shipping_method"`
	PaymentMethod   string `json:"payment_method" binding:"required"`
	Notes           string `json:"notes"`
}

// Checkout memproses pembelian dari item yang ada di keranjang belanja
func (h *TransactionHandler) Checkout(c *gin.Context) {
	userID := c.MustGet("userID").(uint)

	var input CheckoutInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Data pemesanan tidak lengkap (Nama, No HP, Alamat, dan Metode Pembayaran wajib diisi)"})
		return
	}

	input.CustomerPhone = strings.TrimSpace(input.CustomerPhone)
	if !phonePattern.MatchString(input.CustomerPhone) {
		c.JSON(http.StatusBadRequest, gin.H{"error": phoneValidationMessage})
		return
	}
	input.CustomerName = strings.TrimSpace(input.CustomerName)
	input.ShippingAddress = strings.TrimSpace(input.ShippingAddress)
	if input.CustomerName == "" || input.ShippingAddress == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Nama dan alamat pengiriman wajib diisi"})
		return
	}

	// Ambil semua item keranjang belanja user
	var cartItems []models.CartItem
	if err := database.DB.Where("user_id = ?", userID).Preload("Product").Find(&cartItems).Error; err != nil || len(cartItems) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Keranjang belanja Anda masih kosong"})
		return
	}

	// Hitung total harga produk dan periksa stok
	var totalProductPrice float64
	quantities := map[uint]int{}
	for index := range cartItems {
		item := &cartItems[index]
		size, valid := item.Product.CartSize(item.Size)
		if !valid {
			c.JSON(http.StatusBadRequest, gin.H{"error": fmt.Sprintf("Pilih ulang ukuran '%s' dari halaman produk", item.Product.Name)})
			return
		}
		item.Size = size
		quantities[item.ProductID] += item.Quantity
		if item.Product.Stock < quantities[item.ProductID] {
			c.JSON(http.StatusBadRequest, gin.H{
				"error": fmt.Sprintf("Stok produk '%s' tidak mencukupi (sisa %d)", item.Product.Name, item.Product.Stock),
			})
			return
		}
		itemPrice := item.Product.Price
		if item.Product.DiscountPrice > 0 {
			itemPrice = item.Product.DiscountPrice
		}
		totalProductPrice += itemPrice * float64(item.Quantity)
	}

	// Tentukan ongkos kirim berdasarkan metode (sinkron dengan frontend checkout.vue)
	shippingMethod := input.ShippingMethod
	if shippingMethod == "" {
		shippingMethod = "Express Courier (J&T Express)"
	}

	var shippingCost float64 = 15000
	switch shippingMethod {
	case "Standard Saver (SiCepat Halo)", "Hemat", "Hemat (SiCepat HALO)":
		shippingCost = 10000
	case "Cargo & Heavy Freight (JNE Trucking)", "Kargo", "Kargo (JNE Trucking)":
		shippingCost = 25000
	case "Express Courier (J&T Express)", "Reguler (J&T Express)":
		shippingCost = 15000
	}

	const serviceFee float64 = 1000
	grandTotal := totalProductPrice + shippingCost + serviceFee

	// Generate Invoice Number unik
	now := time.Now()
	randomNum := rand.Intn(9000) + 1000
	invoiceNumber := fmt.Sprintf("INV-%s-%d", now.Format("200601021504"), randomNum)

	tx := database.DB.Begin()

	transaction := models.Transaction{
		InvoiceNumber:     invoiceNumber,
		UserID:            userID,
		CustomerName:      input.CustomerName,
		CustomerPhone:     input.CustomerPhone,
		ShippingAddress:   input.ShippingAddress,
		ShippingMethod:    shippingMethod,
		ShippingCost:      shippingCost,
		PaymentMethod:     input.PaymentMethod,
		TotalProductPrice: totalProductPrice,
		GrandTotal:        grandTotal,
		Status:            "pending",
		Notes:             input.Notes,
	}

	if err := tx.Create(&transaction).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat transaksi baru"})
		return
	}

	// Simpan setiap item transaksi, kurangi stok, tambah total terjual
	for _, item := range cartItems {
		itemPrice := item.Product.Price
		if item.Product.DiscountPrice > 0 {
			itemPrice = item.Product.DiscountPrice
		}
		subtotal := itemPrice * float64(item.Quantity)

		txItem := models.TransactionItem{
			TransactionID: transaction.ID,
			ProductID:     item.ProductID,
			ProductName:   item.Product.Name,
			ProductPrice:  itemPrice,
			Quantity:      item.Quantity,
			Size:          item.Size,
			Subtotal:      subtotal,
		}

		if err := tx.Create(&txItem).Error; err != nil {
			tx.Rollback()
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan item transaksi"})
			return
		}

		// Kurangi stok produk & update sold_count
		result := tx.Model(&models.Product{}).Where("id = ? AND stock >= ?", item.ProductID, item.Quantity).
			Updates(map[string]interface{}{
				"stock":      gorm.Expr("stock - ?", item.Quantity),
				"sold_count": gorm.Expr("sold_count + ?", item.Quantity),
			})
		if result.Error != nil || result.RowsAffected != 1 {
			tx.Rollback()
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memperbarui stok produk"})
			return
		}
	}

	// Bersihkan keranjang belanja user
	if err := tx.Where("user_id = ?", userID).Delete(&models.CartItem{}).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membersihkan keranjang"})
		return
	}

	if err := tx.Commit().Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyelesaikan transaksi"})
		return
	}

	// Ambil data transaksi lengkap
	database.DB.Preload("Items").Preload("Items.Product").First(&transaction, transaction.ID)

	c.JSON(http.StatusCreated, gin.H{
		"message": "Pesanan Anda berhasil dibuat!",
		"data":    transaction,
	})
}

// GetUserTransactions mengambil daftar pesanan milik pengguna
func orderItemsWithReviews(userID uint) func(*gorm.DB) *gorm.DB {
	return func(db *gorm.DB) *gorm.DB {
		return db.Select(`transaction_items.*,
		 EXISTS (SELECT 1 FROM reviews r WHERE r.product_id = transaction_items.product_id AND r.user_id = ?) AS is_reviewed,
		 COALESCE((SELECT r.rating FROM reviews r WHERE r.product_id = transaction_items.product_id AND r.user_id = ?), 0) AS review_rating`, userID, userID)
	}
}

func (h *TransactionHandler) GetUserTransactions(c *gin.Context) {
	userID := c.MustGet("userID").(uint)

	var transactions []models.Transaction
	query := database.DB.Where("user_id = ?", userID).Preload("Items", orderItemsWithReviews(userID)).Preload("Items.Product").Order("id desc")

	if status := c.Query("status"); status != "" && status != "all" {
		query = query.Where("status = ?", status)
	}

	if err := query.Find(&transactions).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil daftar transaksi"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": transactions})
}

// GetTransactionDetail mengambil detail satu transaksi pengguna
func (h *TransactionHandler) GetTransactionDetail(c *gin.Context) {
	userID := c.MustGet("userID").(uint)
	id := c.Param("id")

	var transaction models.Transaction
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).Preload("Items", orderItemsWithReviews(userID)).Preload("Items.Product").First(&transaction).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Transaksi tidak ditemukan"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": transaction})
}
