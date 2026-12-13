package handlers

import (
	"fmt"
	"net/http"
	"strings"

	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type ProductHandler struct{}

func NewProductHandler() *ProductHandler {
	return &ProductHandler{}
}

func productsWithReviews() *gorm.DB {
	stats := database.DB.Model(&models.Review{}).Select("product_id, ROUND(AVG(rating), 1) AS average_rating, COUNT(*) AS review_count").Group("product_id")
	return database.DB.Model(&models.Product{}).Select("products.*, COALESCE(review_stats.average_rating, 0) AS average_rating, COALESCE(review_stats.review_count, 0) AS review_count").Joins("LEFT JOIN (?) AS review_stats ON review_stats.product_id = products.id", stats)
}

// GetProducts untuk publik dengan filter pencarian, kategori, flash sale, dan sorting
func (h *ProductHandler) GetProducts(c *gin.Context) {
	var products []models.Product
	query := productsWithReviews().Preload("Category").Where("archived = ?", false)

	// Filter Kategori
	if categoryID := c.Query("category_id"); categoryID != "" {
		query = query.Where("category_id = ?", categoryID)
	}

	// Filter Flash Sale
	if flashSale := c.Query("flash_sale"); flashSale == "true" {
		query = query.Where("is_flash_sale = ?", true)
	}

	// Filter Pencarian
	if search := c.Query("q"); search != "" {
		searchTerm := "%" + strings.ToLower(search) + "%"
		query = query.Where("LOWER(name) LIKE ? OR LOWER(description) LIKE ?", searchTerm, searchTerm)
	}

	// Filter Rentang Harga
	if minPrice := c.Query("min_price"); minPrice != "" {
		query = query.Where("price >= ?", minPrice)
	}
	if maxPrice := c.Query("max_price"); maxPrice != "" {
		query = query.Where("price <= ?", maxPrice)
	}

	// Sorting
	sortBy := c.DefaultQuery("sort", "latest")
	switch sortBy {
	case "price_asc":
		query = query.Order("price asc")
	case "price_desc":
		query = query.Order("price desc")
	case "popular":
		query = query.Order("sold_count desc")
	case "rating":
		query = query.Order("average_rating desc")
	default:
		query = query.Order("id desc")
	}

	if err := query.Find(&products).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil daftar produk"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": products})
}

// GetProductDetail mengambil detail satu produk berdasarkan ID
func (h *ProductHandler) GetProductDetail(c *gin.Context) {
	id := c.Param("id")
	var product models.Product

	if err := productsWithReviews().Preload("Category").Where("archived = ?", false).First(&product, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Produk tidak ditemukan"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": product})
}

type ProductInput struct {
	CategoryID    uint      `json:"category_id" binding:"required"`
	Name          string    `json:"name" binding:"required"`
	Slug          string    `json:"slug"`
	Description   string    `json:"description"`
	Price         float64   `json:"price" binding:"required"`
	DiscountPrice float64   `json:"discount_price"`
	Stock         int       `json:"stock"`
	ImageURL      string    `json:"image_url" binding:"required"`
	Images        []string  `json:"images"`
	Sizes         *[]string `json:"sizes"`
	IsFlashSale   bool      `json:"is_flash_sale"`
}

func productSizes(input ProductInput, existing *models.Product) ([]string, error) {
	if input.Sizes == nil {
		if existing != nil && existing.CategoryID == input.CategoryID {
			if existing.Sizes == nil {
				return []string{}, nil
			}
			return existing.Sizes, nil
		}
		var category models.Category
		if err := database.DB.First(&category, input.CategoryID).Error; err != nil {
			return nil, err
		}
		return models.DefaultSizes(category), nil
	}
	sizes := []string{}
	seen := map[string]bool{}
	for _, size := range *input.Sizes {
		size = strings.ToUpper(strings.TrimSpace(size))
		if size != "S" && size != "M" && size != "L" && size != "XL" {
			return nil, fmt.Errorf("Ukuran harus S, M, L, atau XL")
		}
		if !seen[size] {
			sizes = append(sizes, size)
			seen[size] = true
		}
	}
	return sizes, nil
}

// AdminCreateProduct menambahkan produk baru oleh admin
func (h *ProductHandler) AdminCreateProduct(c *gin.Context) {
	var input ProductInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Data produk tidak lengkap atau tidak valid"})
		return
	}

	slug := input.Slug
	if slug == "" {
		slug = strings.ToLower(strings.ReplaceAll(input.Name, " ", "-"))
	}

	sizes, err := productSizes(input, nil)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Kategori atau ukuran produk tidak valid"})
		return
	}
	product := models.Product{
		CategoryID:    input.CategoryID,
		Name:          input.Name,
		Slug:          slug,
		Description:   input.Description,
		Price:         input.Price,
		DiscountPrice: input.DiscountPrice,
		Stock:         input.Stock,
		ImageURL:      input.ImageURL,
		Images:        input.Images,
		Sizes:         sizes,
		IsFlashSale:   input.IsFlashSale,
		Rating:        5.0,
		SoldCount:     0,
	}

	if err := database.DB.Create(&product).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat produk baru"})
		return
	}

	// Preload kategori untuk balasan respon
	database.DB.Preload("Category").First(&product, product.ID)

	c.JSON(http.StatusCreated, gin.H{"message": "Produk berhasil ditambahkan", "data": product})
}

// AdminUpdateProduct memperbarui data produk
func (h *ProductHandler) AdminUpdateProduct(c *gin.Context) {
	id := c.Param("id")
	var product models.Product
	if err := database.DB.First(&product, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Produk tidak ditemukan"})
		return
	}

	var input ProductInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Format data produk tidak valid"})
		return
	}

	slug := input.Slug
	if slug == "" {
		slug = strings.ToLower(strings.ReplaceAll(input.Name, " ", "-"))
	}

	sizes, err := productSizes(input, &product)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Kategori atau ukuran produk tidak valid"})
		return
	}
	product.Sizes = sizes
	product.CategoryID = input.CategoryID
	product.Name = input.Name
	product.Slug = slug
	product.Description = input.Description
	product.Price = input.Price
	product.DiscountPrice = input.DiscountPrice
	product.Stock = input.Stock
	product.ImageURL = input.ImageURL
	if input.Images != nil {
		product.Images = input.Images
	}
	product.IsFlashSale = input.IsFlashSale

	if err := database.DB.Save(&product).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memperbarui data produk"})
		return
	}

	database.DB.Preload("Category").First(&product, product.ID)

	c.JSON(http.StatusOK, gin.H{"message": "Produk berhasil diperbarui", "data": product})
}

// AdminDeleteProduct menghapus produk
func (h *ProductHandler) AdminDeleteProduct(c *gin.Context) {
	id := c.Param("id")
	if err := database.DB.Delete(&models.Product{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menghapus produk"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Produk berhasil dihapus"})
}
