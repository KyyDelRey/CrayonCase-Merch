package main

import (
	"fmt"
	"log"
	"os"

	"ecommerce-backend/internal/config"
	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/handlers"
	"ecommerce-backend/internal/middleware"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	cfg := config.LoadConfig()

	// Inisialisasi Database & Seeder
	database.ConnectDB(cfg)

	r := gin.Default()

	// Konfigurasi CORS agar frontend Nuxt dapat mengakses API
	corsConfig := cors.DefaultConfig()
	corsConfig.AllowAllOrigins = true
	corsConfig.AllowHeaders = []string{"Origin", "Content-Type", "Accept", "Authorization"}
	corsConfig.AllowMethods = []string{"GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"}
	r.Use(cors.New(corsConfig))

	// Uploaded merch images remain available across restarts.
	if err := os.MkdirAll("./uploads", 0755); err != nil {
		log.Fatalf("Gagal membuat folder uploads: %v", err)
	}
	r.Static("/uploads", "./uploads")

	// Inisialisasi Handler
	authHandler := handlers.NewAuthHandler(cfg)
	categoryHandler := handlers.NewCategoryHandler()
	productHandler := handlers.NewProductHandler()
	reviewHandler := handlers.NewReviewHandler()
	cartHandler := handlers.NewCartHandler()
	transactionHandler := handlers.NewTransactionHandler()
	adminHandler := handlers.NewAdminHandler()

	// Route root / health check
	r.GET("/", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"message": "CRAYON CASE // OFFICIAL MERCH STORE API is running!",
			"version": "1.0.0",
		})
	})

	api := r.Group("/api")
	{
		// 1. Auth Publik
		api.POST("/auth/register", authHandler.Register)
		api.POST("/auth/login", authHandler.Login)

		// 3. Kategori Publik
		api.GET("/categories", categoryHandler.GetCategories)

		// 4. Produk Publik
		api.GET("/products", productHandler.GetProducts)
		api.GET("/products/:id", productHandler.GetProductDetail)
		api.GET("/products/:id/reviews", middleware.OptionalAuthMiddleware(cfg.JWTSecret), reviewHandler.List)

		// 5. Route User Terotentikasi
		userGroup := api.Group("")
		userGroup.Use(middleware.AuthMiddleware(cfg.JWTSecret))
		{
			userGroup.GET("/auth/me", authHandler.Me)
			userGroup.POST("/products/:id/reviews", reviewHandler.Create)
			userGroup.DELETE("/reviews/:id", reviewHandler.Delete)

			// Keranjang Belanja (Cart)
			userGroup.GET("/cart", cartHandler.GetCart)
			userGroup.POST("/cart", cartHandler.AddToCart)
			userGroup.PUT("/cart/:id", cartHandler.UpdateQuantity)
			userGroup.DELETE("/cart/:id", cartHandler.DeleteCartItem)

			// Checkout & Transaksi Pengguna
			userGroup.POST("/checkout", transactionHandler.Checkout)
			userGroup.GET("/orders", transactionHandler.GetUserTransactions)
			userGroup.GET("/orders/:id", transactionHandler.GetTransactionDetail)
			userGroup.POST("/orders/:id/cancel", transactionHandler.Cancel)
			userGroup.POST("/transactions/:id/pay", transactionHandler.Pay)
		}

		// 6. Route Admin Panel
		adminGroup := api.Group("/admin")
		adminGroup.Use(middleware.AuthMiddleware(cfg.JWTSecret), middleware.AdminMiddleware())
		{
			adminGroup.POST("/upload", handlers.NewUploadHandler("./uploads"))
			// Overview Dashboard
			adminGroup.GET("/stats", adminHandler.GetDashboardStats)

			// Transaksi Admin
			adminGroup.GET("/transactions", adminHandler.GetAllTransactions)
			adminGroup.PUT("/transactions/:id/status", adminHandler.UpdateTransactionStatus)

			// User Admin
			adminGroup.GET("/users", adminHandler.GetAllUsers)

			// Master Kategori
			adminGroup.GET("/categories", categoryHandler.GetCategories)
			adminGroup.POST("/categories", categoryHandler.AdminCreateCategory)
			adminGroup.PUT("/categories/:id", categoryHandler.AdminUpdateCategory)
			adminGroup.DELETE("/categories/:id", categoryHandler.AdminDeleteCategory)

			// Master Product
			adminGroup.GET("/products", productHandler.GetProducts)
			adminGroup.POST("/products", productHandler.AdminCreateProduct)
			adminGroup.PUT("/products/:id", productHandler.AdminUpdateProduct)
			adminGroup.DELETE("/products/:id", productHandler.AdminDeleteProduct)
		}
	}

	addr := fmt.Sprintf(":%s", cfg.Port)
	log.Printf("Server backend berjalan di http://localhost%s\n", addr)
	if err := r.Run(addr); err != nil {
		log.Fatalf("Gagal menjalankan server: %v", err)
	}
}
