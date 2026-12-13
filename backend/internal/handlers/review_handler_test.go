package handlers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http/httptest"
	"os"
	"strings"
	"sync"
	"testing"
	"time"

	"ecommerce-backend/internal/config"
	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/middleware"
	"ecommerce-backend/internal/models"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

func TestReviewsIntegration(t *testing.T) {
	if os.Getenv("CRAYON_REVIEWS_INTEGRATION") != "1" {
		t.Skip("set CRAYON_REVIEWS_INTEGRATION=1 to use disposable MySQL database")
	}
	cfg := config.LoadConfig()
	root, err := gorm.Open(mysql.Open(cfg.GetDSN()), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	name := fmt.Sprintf("crayon_reviews_test_%d", time.Now().UnixNano())
	if err := root.Exec("CREATE DATABASE `" + name + "`").Error; err != nil {
		t.Fatal(err)
	}
	defer root.Exec("DROP DATABASE `" + name + "`")
	cfg.DBName = name
	db, err := gorm.Open(mysql.Open(cfg.GetDSN()), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	previous := database.DB
	database.DB = db
	defer func() { database.DB = previous }()
	if err := db.AutoMigrate(&models.User{}, &models.Category{}, &models.Product{}, &models.Review{}, &models.Transaction{}, &models.TransactionItem{}, &models.CartItem{}); err != nil {
		t.Fatal(err)
	}
	create := func(value any) {
		t.Helper()
		if err := db.Create(value).Error; err != nil {
			t.Fatal(err)
		}
	}
	users := []models.User{{Name: "Fan A", Email: "a@example.test", Password: "private", Role: "user"}, {Name: "Fan B", Email: "b@example.test", Password: "private", Role: "user"}, {Name: "Moderator", Email: "admin@example.test", Password: "private", Role: "admin"}}
	for i := range users {
		create(&users[i])
	}
	category := models.Category{Name: "Test", Slug: "test"}
	create(&category)
	product := models.Product{Name: "Reviewed merch", CategoryID: category.ID, Price: 10000, ImageURL: "test.jpg"}
	create(&product)
	secret := "review-test-secret"
	tokens := make([]string, len(users))
	for i, user := range users {
		tokens[i], err = middleware.GenerateToken(user.ID, user.Email, user.Role, secret)
		if err != nil {
			t.Fatal(err)
		}
	}
	gin.SetMode(gin.TestMode)
	r := gin.New()
	reviews := NewReviewHandler()
	products := NewProductHandler()
	r.GET("/products/:id/reviews", middleware.OptionalAuthMiddleware(secret), reviews.List)
	r.GET("/products/:id", products.GetProductDetail)
	r.GET("/products", products.GetProducts)
	protected := r.Group("", middleware.AuthMiddleware(secret))
	protected.POST("/products/:id/reviews", reviews.Create)
	protected.DELETE("/reviews/:id", reviews.Delete)
	protected.GET("/orders", NewTransactionHandler().GetUserTransactions)
	protected.GET("/orders/:id", NewTransactionHandler().GetTransactionDetail)
	admin := r.Group("/admin", middleware.AuthMiddleware(secret), middleware.AdminMiddleware())
	admin.DELETE("/products/:id", products.AdminDeleteProduct)
	perform := func(method, path, token string, body any) *httptest.ResponseRecorder {
		raw, _ := json.Marshal(body)
		req := httptest.NewRequest(method, path, bytes.NewReader(raw))
		req.Header.Set("Content-Type", "application/json")
		if token != "" {
			req.Header.Set("Authorization", "Bearer "+token)
		}
		res := httptest.NewRecorder()
		r.ServeHTTP(res, req)
		return res
	}
	request := func(method, path, token string, body any, want int) []byte {
		t.Helper()
		res := perform(method, path, token, body)
		if res.Code != want {
			t.Fatalf("%s %s got %d want %d: %s", method, path, res.Code, want, res.Body.String())
		}
		return res.Body.Bytes()
	}
	path := fmt.Sprintf("/products/%d/reviews", product.ID)
	var summary struct {
		Data        []reviewResponse `json:"data"`
		Average     float64          `json:"average_rating"`
		Total       int              `json:"total_reviews"`
		CanReview   bool             `json:"can_review"`
		HasReviewed bool             `json:"has_reviewed"`
	}
	json.Unmarshal(request("GET", path, "", nil, 200), &summary)
	if summary.Total != 0 || summary.Average != 0 || summary.Data == nil {
		t.Fatalf("invalid empty response: %+v", summary)
	}
	request("POST", path, "", map[string]any{"rating": 5, "comment": "hello"}, 401)
	for _, body := range []any{map[string]any{"rating": 0, "comment": "hello"}, map[string]any{"rating": 6, "comment": "hello"}, map[string]any{"rating": 3.5, "comment": "hello"}, map[string]any{"rating": 5, "comment": " \n\t "}, map[string]any{"rating": 5}} {
		request("POST", path, tokens[0], body, 400)
	}
	request("POST", "/products/999999/reviews", tokens[0], map[string]any{"rating": 5, "comment": "hello"}, 404)
	assertEligibility := func(token string, canReview, hasReviewed bool) {
		t.Helper()
		json.Unmarshal(request("GET", path, token, nil, 200), &summary)
		if summary.CanReview != canReview || summary.HasReviewed != hasReviewed {
			t.Fatalf("incorrect eligibility: %+v", summary)
		}
	}
	assertEligibility("", false, false)
	assertEligibility(tokens[0], false, false)
	request("GET", path, "invalid-token", nil, 401)
	denied := request("POST", path, tokens[0], map[string]any{"rating": 5, "comment": "No purchase"}, 403)
	if !strings.Contains(string(denied), "Only buyers with completed orders can review this product") {
		t.Fatalf("wrong rejection: %s", denied)
	}
	// Admins also need a completed purchase to write reviews.
	request("POST", path, tokens[2], map[string]any{"rating": 5, "comment": "Admin without purchase"}, 403)
	order := models.Transaction{InvoiceNumber: "REVIEWS-TEST", UserID: users[0].ID, CustomerName: "Test", CustomerPhone: "0800", ShippingAddress: "Test", PaymentMethod: "bank_transfer", Status: "pending"}
	create(&order)
	item := models.TransactionItem{TransactionID: order.ID, ProductID: product.ID, ProductName: product.Name, ProductPrice: 10000, Quantity: 1, Subtotal: 10000}
	create(&item)
	for _, status := range []string{"pending", "processing", "shipped", "cancelled"} {
		if err := db.Model(&order).Update("status", status).Error; err != nil {
			t.Fatal(err)
		}
		assertEligibility(tokens[0], false, false)
		request("POST", path, tokens[0], map[string]any{"rating": 5, "comment": "Not completed"}, 403)
	}
	if err := db.Model(&order).Update("status", "completed").Error; err != nil {
		t.Fatal(err)
	}
	assertEligibility(tokens[0], true, false)
	assertEligibility(tokens[1], false, false)
	request("POST", path, tokens[1], map[string]any{"rating": 5, "comment": "Another buyer's order"}, 403)
	checkOrders := func(want bool, wantRating int) {
		t.Helper()
		var list struct {
			Data []models.Transaction `json:"data"`
		}
		json.Unmarshal(request("GET", "/orders", tokens[0], nil, 200), &list)
		if len(list.Data) != 1 || len(list.Data[0].Items) != 1 || list.Data[0].Items[0].IsReviewed != want || list.Data[0].Items[0].ReviewRating != wantRating {
			t.Fatalf("incorrect orders flags: %+v", list)
		}
		var detail struct {
			Data models.Transaction `json:"data"`
		}
		json.Unmarshal(request("GET", fmt.Sprintf("/orders/%d", order.ID), tokens[0], nil, 200), &detail)
		if detail.Data.Items[0].IsReviewed != want || detail.Data.Items[0].ReviewRating != wantRating {
			t.Fatalf("incorrect detail flags: %+v", detail)
		}
	}
	checkOrders(false, 0)
	first := request("POST", path, tokens[0], map[string]any{"rating": 5, "comment": "  Great artwork!  "}, 201)
	var created struct {
		Data reviewResponse `json:"data"`
	}
	json.Unmarshal(first, &created)
	if created.Data.Comment != "Great artwork!" || created.Data.User.Name != "Fan A" || !created.Data.VerifiedBuyer {
		t.Fatalf("bad review: %s", first)
	}
	if strings.Contains(string(first), "email") || strings.Contains(string(first), "password") || strings.Contains(string(first), "role") {
		t.Fatal("private user information exposed")
	}
	request("POST", path, tokens[0], map[string]any{"rating": 1, "comment": "duplicate"}, 409)
	assertEligibility(tokens[0], false, true)
	assertEligibility("", false, false)
	checkOrders(true, 5)
	for i := 1; i < len(users); i++ {
		purchase := models.Transaction{InvoiceNumber: fmt.Sprintf("BUYER-%d", i), UserID: users[i].ID, CustomerName: "Test", CustomerPhone: "0800", ShippingAddress: "Test", PaymentMethod: "bank_transfer", Status: "completed"}
		create(&purchase)
		create(&models.TransactionItem{TransactionID: purchase.ID, ProductID: product.ID, ProductName: product.Name, ProductPrice: 10000, Quantity: 1, Subtotal: 10000})
	}
	request("POST", path, tokens[1], map[string]any{"rating": 4, "comment": "Nice print"}, 201)
	json.Unmarshal(request("GET", path, "", nil, 200), &summary)
	if summary.Total != 2 || summary.Average != 4.5 || summary.Data[0].UserID != users[1].ID || !summary.Data[0].VerifiedBuyer || !summary.Data[1].VerifiedBuyer {
		t.Fatalf("incorrect summary/order/verification: %+v", summary)
	}
	assertProduct := func(path string, wantAverage float64, wantCount int64) {
		t.Helper()
		raw := request("GET", path, "", nil, 200)
		var p models.Product
		if path == "/products?sort=rating" {
			var list struct {
				Data []models.Product `json:"data"`
			}
			json.Unmarshal(raw, &list)
			p = list.Data[0]
		} else {
			var detail struct {
				Data models.Product `json:"data"`
			}
			json.Unmarshal(raw, &detail)
			p = detail.Data
		}
		if p.AverageRating != wantAverage || p.ReviewCount != wantCount {
			t.Fatalf("stale product summary: %s", raw)
		}
	}
	assertProduct(fmt.Sprintf("/products/%d", product.ID), 4.5, 2)
	assertProduct("/products?sort=rating", 4.5, 2)
	var third struct {
		Data reviewResponse `json:"data"`
	}
	json.Unmarshal(request("POST", path, tokens[2], map[string]any{"rating": 4, "comment": "Rounding check"}, 201), &third)
	assertProduct(fmt.Sprintf("/products/%d", product.ID), 4.3, 3)
	request("DELETE", fmt.Sprintf("/reviews/%d", third.Data.ID), tokens[2], nil, 200)
	deletePath := fmt.Sprintf("/reviews/%d", created.Data.ID)
	request("DELETE", deletePath, "", nil, 401)
	request("DELETE", deletePath, tokens[1], nil, 403)
	request("DELETE", deletePath, tokens[0], nil, 200)
	assertEligibility(tokens[0], true, false)
	checkOrders(false, 0)
	assertProduct(fmt.Sprintf("/products/%d", product.ID), 4, 1)
	request("DELETE", fmt.Sprintf("/reviews/%d", summary.Data[0].ID), tokens[2], nil, 200)
	assertProduct(fmt.Sprintf("/products/%d", product.ID), 0, 0)
	// Concurrent submissions must still create only one row for this user/product.
	var wg sync.WaitGroup
	statuses := make(chan int, 2)
	for i := 0; i < 2; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			statuses <- perform("POST", path, tokens[1], map[string]any{"rating": 3, "comment": "Concurrent"}).Code
		}()
	}
	wg.Wait()
	close(statuses)
	counts := map[int]int{}
	for status := range statuses {
		counts[status]++
	}
	if counts[201] != 1 || counts[409] != 1 {
		t.Fatalf("duplicate race: %v", counts)
	}
	// A separate product without historical orders can be physically deleted.
	cascade := models.Product{Name: "Cascade", CategoryID: category.ID, Price: 1, ImageURL: "test.jpg"}
	create(&cascade)
	request("POST", fmt.Sprintf("/products/%d/reviews", cascade.ID), tokens[0], map[string]any{"rating": 5, "comment": "Wrong product"}, 403)
	create(&models.Review{ProductID: cascade.ID, UserID: users[0].ID, Rating: 5, Comment: "Cascade constraint fixture"})
	request("DELETE", fmt.Sprintf("/admin/products/%d", cascade.ID), tokens[2], nil, 200)
	var remaining int64
	db.Model(&models.Review{}).Where("product_id = ?", cascade.ID).Count(&remaining)
	if remaining != 0 {
		t.Fatal("product deletion did not cascade to reviews")
	}
	// A fresh seed produces three real rows once and never restores removed reviews.
	database.SeedData(db)
	var samples []models.Review
	db.Joins("JOIN users ON users.id = reviews.user_id").Where("users.email = ?", "demo@crayoncase.id").Find(&samples)
	if len(samples) != 3 {
		t.Fatalf("want 3 seed reviews, got %d", len(samples))
	}
	db.Delete(&samples[0])
	database.SeedData(db)
	db.Model(&models.Review{}).Where("id = ?", samples[0].ID).Count(&remaining)
	if remaining != 0 {
		t.Fatal("seed restored deleted review")
	}
}
