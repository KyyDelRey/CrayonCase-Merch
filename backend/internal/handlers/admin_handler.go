package handlers

import (
	"net/http"
	"regexp"
	"strings"
	"time"
	"unicode/utf8"

	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/models"

	"github.com/gin-gonic/gin"
)

type AdminHandler struct{}

func NewAdminHandler() *AdminHandler {
	return &AdminHandler{}
}

// GetDashboardStats menampilkan ringkasan metrik untuk panel admin
func (h *AdminHandler) GetDashboardStats(c *gin.Context) {
	var totalUsers int64
	var totalProducts int64
	var totalTransactions int64
	var totalRevenue float64

	database.DB.Model(&models.User{}).Count(&totalUsers)
	database.DB.Model(&models.Product{}).Where("archived = ?", false).Count(&totalProducts)
	database.DB.Model(&models.Transaction{}).Count(&totalTransactions)

	// Hitung total pendapatan dari transaksi yang tidak dibatalkan
	database.DB.Model(&models.Transaction{}).
		Where("status != ?", "cancelled").
		Select("COALESCE(SUM(grand_total), 0)").
		Scan(&totalRevenue)

	var recentTransactions []models.Transaction
	database.DB.Preload("User").Order("id desc").Limit(5).Find(&recentTransactions)

	// Hitung Revenue Trend 7 minggu terakhir (W1-NOW) vs 7 minggu sebelumnya dari transaksi 'completed'
	type TrendPoint struct {
		Label    string  `json:"label"`
		Current  float64 `json:"current"`
		Previous float64 `json:"previous"`
	}

	now := time.Now()
	todayStart := time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, now.Location())
	// Bucket 6 (NOW) mencakup 7 hari terakhir termasuk hari ini: [todayStart - 6d, todayStart + 24h)
	currentStart := todayStart.AddDate(0, 0, -48) // 7 * 7 - 1 = 48 hari sebelum hari ini
	previousStart := currentStart.AddDate(0, 0, -49)

	var completedOrders []models.Transaction
	database.DB.Model(&models.Transaction{}).
		Select("created_at, grand_total").
		Where("status = ? AND created_at >= ?", "completed", previousStart).
		Find(&completedOrders)

	labels := []string{"W1", "W2", "W3", "W4", "W5", "W6", "NOW"}
	trend := make([]TrendPoint, 7)
	for i, lbl := range labels {
		trend[i] = TrendPoint{Label: lbl}
	}

	for _, ord := range completedOrders {
		if !ord.CreatedAt.Before(currentStart) {
			days := int(ord.CreatedAt.Sub(currentStart).Hours() / 24)
			idx := days / 7
			if idx >= 0 && idx < 7 {
				trend[idx].Current += ord.GrandTotal
			}
		} else if !ord.CreatedAt.Before(previousStart) {
			days := int(ord.CreatedAt.Sub(previousStart).Hours() / 24)
			idx := days / 7
			if idx >= 0 && idx < 7 {
				trend[idx].Previous += ord.GrandTotal
			}
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"stats": gin.H{
			"total_users":        totalUsers,
			"total_products":     totalProducts,
			"total_transactions": totalTransactions,
			"total_revenue":      totalRevenue,
		},
		"recent_transactions": recentTransactions,
		"revenue_trend":       trend,
	})
}

// GetAllTransactions mengambil seluruh transaksi pelanggan untuk admin
func (h *AdminHandler) GetAllTransactions(c *gin.Context) {
	var transactions []models.Transaction
	query := database.DB.Preload("User").Preload("Items").Preload("Items.Product").Order("id desc")

	if status := c.Query("status"); status != "" && status != "all" {
		query = query.Where("status = ?", status)
	}

	if search := c.Query("q"); search != "" {
		searchTerm := "%" + search + "%"
		query = query.Where("invoice_number LIKE ? OR customer_name LIKE ?", searchTerm, searchTerm)
	}

	if err := query.Find(&transactions).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil data transaksi"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": transactions})
}

type UpdateStatusInput struct {
	Status         string  `json:"status" binding:"required"` // pending, processing, shipped, completed, cancelled
	TrackingNumber *string `json:"tracking_number"`
}

var trackingNumberPattern = regexp.MustCompile(`^[A-Za-z0-9-]+(?: [A-Za-z0-9-]+)*$`)

// normalizeTrackingNumber leaves nil untouched so omitted fields never erase a
// saved tracking number. A non-nil value is trimmed and validated; an empty
// string intentionally clears the saved number.
func normalizeTrackingNumber(input *string) (*string, string) {
	if input == nil {
		return nil, ""
	}
	trimmed := strings.TrimSpace(*input)
	if utf8.RuneCountInString(trimmed) > 100 {
		return nil, "Nomor resi maksimal 100 karakter"
	}
	if trimmed != "" && !trackingNumberPattern.MatchString(trimmed) {
		return nil, "Nomor resi hanya boleh berisi huruf, angka, spasi tunggal, dan tanda -"
	}
	return &trimmed, ""
}

// UpdateTransactionStatus memperbarui status suatu transaksi oleh admin
func (h *AdminHandler) UpdateTransactionStatus(c *gin.Context) {
	var input UpdateStatusInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Status transaksi wajib diisi"})
		return
	}

	switch input.Status {
	case "pending", "processing", "shipped", "completed", "cancelled":
	default:
		c.JSON(http.StatusBadRequest, gin.H{"error": "Status transaksi tidak valid"})
		return
	}

	trackingNumber, validationErr := normalizeTrackingNumber(input.TrackingNumber)
	if validationErr != "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": validationErr})
		return
	}

	transaction, err := changeOrderStatusWithTracking(c.Param("id"), nil, input.Status, trackingNumber)
	if err != nil {
		respondOrderStatusError(c, err)
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Status transaksi berhasil diperbarui",
		"data":    transaction,
	})
}

// GetAllUsers menampilkan daftar seluruh pengguna yang terdaftar
func (h *AdminHandler) GetAllUsers(c *gin.Context) {
	var users []models.User
	query := database.DB.Order("id desc")

	if search := c.Query("q"); search != "" {
		searchTerm := "%" + search + "%"
		query = query.Where("name LIKE ? OR email LIKE ?", searchTerm, searchTerm)
	}

	if err := query.Find(&users).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil daftar pengguna"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": users})
}
