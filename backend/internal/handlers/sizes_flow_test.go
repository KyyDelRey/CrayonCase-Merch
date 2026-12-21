package handlers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http/httptest"
	"os"
	"regexp"
	"strings"
	"sync"
	"testing"
	"time"

	"ecommerce-backend/internal/config"
	"ecommerce-backend/internal/database"
	"ecommerce-backend/internal/models"
	"github.com/gin-gonic/gin"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

// Opt-in integration test uses a disposable database, never the shop's tables.
func TestSizeCheckoutFlow(t *testing.T) {
	if os.Getenv("CRAYON_SIZES_INTEGRATION") != "1" {
		t.Skip("set CRAYON_SIZES_INTEGRATION=1 to test with local MySQL")
	}
	cfg := config.LoadConfig()
	db, err := gorm.Open(mysql.Open(cfg.GetDSN()), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	name := fmt.Sprintf("crayon_sizes_test_%d", time.Now().UnixNano())
	if err := db.Exec("CREATE DATABASE `" + name + "`").Error; err != nil {
		t.Fatal(err)
	}
	defer db.Exec("DROP DATABASE `" + name + "`")
	cfg.DBName = name
	testDB, err := gorm.Open(mysql.Open(cfg.GetDSN()), &gorm.Config{})
	if err != nil {
		t.Fatal(err)
	}
	previous := database.DB
	database.DB = testDB
	defer func() { database.DB = previous }()
	if err := testDB.AutoMigrate(&models.User{}, &models.Category{}, &models.Product{}, &models.CartItem{}, &models.Transaction{}, &models.TransactionItem{}); err != nil {
		t.Fatal(err)
	}
	user := models.User{Name: "Size test", Email: "sizes@example.test", Password: "test"}
	testDB.Create(&user)
	intruder := models.User{Name: "Intruder", Email: "intruder@example.test", Password: "test"}
	testDB.Create(&intruder)
	category := models.Category{Name: "Apparel & Tees", Slug: "apparel-tees"}
	testDB.Create(&category)
	gin.SetMode(gin.TestMode)
	r := gin.New()
	r.Use(func(c *gin.Context) { c.Set("userID", user.ID) })
	products := NewProductHandler()
	cart := NewCartHandler()
	r.POST("/products", products.AdminCreateProduct)
	r.PUT("/products/:id", products.AdminUpdateProduct)
	r.POST("/cart", cart.AddToCart)
	r.POST("/checkout", NewTransactionHandler().Checkout)
	r.POST("/orders/:id/cancel", NewTransactionHandler().Cancel)
	r.POST("/transactions/:id/pay", NewTransactionHandler().Pay)
	r.PUT("/admin/transactions/:id/status", NewAdminHandler().UpdateTransactionStatus)
	other := r.Group("/other")
	other.Use(func(c *gin.Context) { c.Set("userID", intruder.ID) })
	other.POST("/transactions/:id/pay", NewTransactionHandler().Pay)
	request := func(path, method string, body any, want int) map[string]json.RawMessage {
		t.Helper()
		raw, _ := json.Marshal(body)
		req := httptest.NewRequest(method, path, bytes.NewReader(raw))
		req.Header.Set("Content-Type", "application/json")
		res := httptest.NewRecorder()
		r.ServeHTTP(res, req)
		if res.Code != want {
			t.Fatalf("%s %s got %d want %d: %s", method, path, res.Code, want, res.Body.String())
		}
		var payload map[string]json.RawMessage
		json.Unmarshal(res.Body.Bytes(), &payload)
		return payload
	}
	base := map[string]any{"category_id": category.ID, "name": "Test merch", "price": 10000, "stock": 10, "image_url": "/images/merch/stiker.jpg", "sizes": []string{}}
	created := request("/products", "POST", base, 201)
	var plain models.Product
	json.Unmarshal(created["data"], &plain)
	if plain.Sizes == nil || len(plain.Sizes) != 0 {
		t.Fatal("empty sizes not persisted")
	}
	base["sizes"] = []string{"S", "M", "L", "XL"}
	created = request("/products", "POST", base, 201)
	var tee models.Product
	json.Unmarshal(created["data"], &tee)
	base["sizes"] = []string{}
	request(fmt.Sprintf("/products/%d", plain.ID), "PUT", base, 200)
	for i := 0; i < 2; i++ {
		request("/cart", "POST", map[string]any{"product_id": plain.ID, "quantity": 1, "size": ""}, 200)
	}
	request("/cart", "POST", map[string]any{"product_id": tee.ID, "quantity": 2, "size": "S"}, 200)
	request("/cart", "POST", map[string]any{"product_id": tee.ID, "quantity": 3, "size": "M"}, 200)
	request("/cart", "POST", map[string]any{"product_id": tee.ID, "quantity": 1, "size": ""}, 400)
	request("/cart", "POST", map[string]any{"product_id": tee.ID, "quantity": 6, "size": "L"}, 400)
	var cartItems []models.CartItem
	testDB.Find(&cartItems)
	if len(cartItems) != 3 {
		t.Fatalf("got %d cart rows, want 3", len(cartItems))
	}
	for _, item := range cartItems {
		if item.ProductID == plain.ID && (item.Quantity != 2 || item.Size != "") {
			t.Fatal("sizeless cart did not merge")
		}
	}
	request("/checkout", "POST", map[string]any{"customer_name": "Test", "customer_phone": "0800000000", "shipping_address": "Test address", "payment_method": "bank_transfer"}, 201)
	var items []models.TransactionItem
	testDB.Order("id").Find(&items)
	if len(items) != 3 || items[0].Size != "" || items[1].Size != "S" || items[2].Size != "M" {
		t.Fatalf("order sizes lost: %+v", items)
	}
	testDB.First(&tee, tee.ID)
	if tee.Stock != 5 || tee.SoldCount != 5 {
		t.Fatalf("incorrect stock after two variants: %+v", tee)
	}
	var order models.Transaction
	testDB.First(&order)
	path := fmt.Sprintf("/orders/%d/cancel", order.ID)
	adminPath := fmt.Sprintf("/admin/transactions/%d/status", order.ID)
	otherUser := intruder.ID
	if _, err := changeOrderStatus(fmt.Sprint(order.ID), &otherUser, "cancelled"); err != gorm.ErrRecordNotFound {
		t.Fatalf("another user could cancel order: %v", err)
	}
	for _, status := range []string{"processing", "shipped", "completed"} {
		testDB.Model(&order).Update("status", status)
		request(path, "POST", nil, 400)
	}
	request(adminPath, "PUT", map[string]string{"status": "invalid"}, 400)
	testDB.Model(&order).Update("status", "pending")
	// Force the final status write to fail after inventory updates: everything
	// must roll back, including both size variants and the other product.
	if err := testDB.Exec("CREATE TRIGGER reject_cancel BEFORE UPDATE ON transactions FOR EACH ROW SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'forced rollback'").Error; err != nil {
		t.Fatal(err)
	}
	request(path, "POST", nil, 500)
	testDB.First(&tee, tee.ID)
	if tee.Stock != 5 || tee.SoldCount != 5 {
		t.Fatal("failed cancellation changed inventory")
	}
	testDB.First(&order, order.ID)
	if order.Status != "pending" {
		t.Fatal("failed cancellation changed status")
	}
	if err := testDB.Exec("DROP TRIGGER reject_cancel").Error; err != nil {
		t.Fatal(err)
	}
	// Race buyer and admin cancellation through the real HTTP handlers.
	var wg sync.WaitGroup
	codes := make(chan int, 2)
	for _, admin := range []bool{false, true} {
		wg.Add(1)
		go func(admin bool) {
			defer wg.Done()
			method, url, body := "POST", path, []byte("{}")
			if admin {
				method, url, body = "PUT", adminPath, []byte(`{"status":"cancelled"}`)
			}
			req := httptest.NewRequest(method, url, bytes.NewReader(body))
			req.Header.Set("Content-Type", "application/json")
			res := httptest.NewRecorder()
			r.ServeHTTP(res, req)
			codes <- res.Code
		}(admin)
	}
	wg.Wait()
	close(codes)
	counts := map[int]int{}
	for code := range codes {
		counts[code]++
	}
	if counts[200] != 1 || counts[400] != 1 {
		t.Fatalf("concurrent cancellation: %v", counts)
	}
	testDB.First(&tee, tee.ID)
	testDB.First(&plain, plain.ID)
	if tee.Stock != 10 || tee.SoldCount != 0 || plain.Stock != 10 || plain.SoldCount != 0 {
		t.Fatalf("incorrect restored inventory: tee=%+v plain=%+v", tee, plain)
	}
	request(path, "POST", nil, 400)
	request(adminPath, "PUT", map[string]string{"status": "cancelled"}, 400)
	request(adminPath, "PUT", map[string]string{"status": "pending"}, 400)
	// Admin cancellation also works on shipped orders; historical sold counts
	// that are lower than item quantities must never become negative.
	adminOrder := models.Transaction{InvoiceNumber: "ADMIN-CANCEL", UserID: user.ID, Status: "shipped"}
	if err := testDB.Create(&adminOrder).Error; err != nil {
		t.Fatal(err)
	}
	if err := testDB.Create(&models.TransactionItem{TransactionID: adminOrder.ID, ProductID: plain.ID, Quantity: 2}).Error; err != nil {
		t.Fatal(err)
	}
	adminOrderPath := fmt.Sprintf("/admin/transactions/%d/status", adminOrder.ID)
	request(adminOrderPath, "PUT", map[string]any{"status": "shipped", "tracking_number": "  JNE-001 234  "}, 200)
	testDB.First(&adminOrder, adminOrder.ID)
	if adminOrder.TrackingNumber != "JNE-001 234" {
		t.Fatalf("tracking number not trimmed/persisted: %q", adminOrder.TrackingNumber)
	}
	request(adminOrderPath, "PUT", map[string]any{"status": "shipped", "tracking_number": "JP@123"}, 400)
	request(adminOrderPath, "PUT", map[string]any{"status": "shipped", "tracking_number": strings.Repeat("A", 101)}, 400)
	request(adminOrderPath, "PUT", map[string]string{"status": "shipped"}, 200)
	testDB.First(&adminOrder, adminOrder.ID)
	if adminOrder.TrackingNumber != "JNE-001 234" {
		t.Fatalf("omitted tracking number erased saved value: %q", adminOrder.TrackingNumber)
	}
	testDB.Model(&plain).Updates(map[string]any{"stock": 8, "sold_count": 1})
	request(adminOrderPath, "PUT", map[string]string{"status": "cancelled"}, 200)
	testDB.First(&plain, plain.ID)
	if plain.Stock != 10 || plain.SoldCount != 0 {
		t.Fatalf("admin cancellation inventory incorrect: %+v", plain)
	}

	// Demo payment: only the owner can pay, only pending orders are accepted,
	// and no inventory is touched by the simulated payment.
	payOrder := models.Transaction{
		InvoiceNumber:   "PAY-DEMO",
		UserID:          user.ID,
		CustomerName:    "Test",
		CustomerPhone:   "0800000000",
		ShippingAddress: "Test address",
		ShippingMethod:  "Express Courier (J&T Express)",
		PaymentMethod:   "E-Wallet / QRIS Instant Pay",
		GrandTotal:      10000,
		Status:          "pending",
	}
	if err := testDB.Create(&payOrder).Error; err != nil {
		t.Fatal(err)
	}
	payPath := fmt.Sprintf("/transactions/%d/pay", payOrder.ID)
	request("/other"+payPath, "POST", nil, 403)
	request(payPath, "POST", nil, 200)
	testDB.First(&payOrder, payOrder.ID)
	if payOrder.Status != "processing" {
		t.Fatalf("payment did not move order to processing: %q", payOrder.Status)
	}
	request(payPath, "POST", nil, 400)
	testDB.First(&tee, tee.ID)
	testDB.First(&plain, plain.ID)
	if tee.Stock != 10 || plain.Stock != 10 {
		t.Fatalf("demo payment changed inventory: tee=%+v plain=%+v", tee, plain)
	}

	// Auto-generate tracking when shipping an order without a saved number,
	// and keep the first generated number on later shipped updates.
	autoOrder := models.Transaction{
		InvoiceNumber:   "AUTO-TRACK",
		UserID:          user.ID,
		CustomerName:    "Test",
		CustomerPhone:   "0800000000",
		ShippingAddress: "Test address",
		ShippingMethod:  "Standard Saver (SiCepat Halo)",
		PaymentMethod:   "Bank Transfer / Virtual Account (BCA)",
		GrandTotal:      10000,
		Status:          "pending",
	}
	if err := testDB.Create(&autoOrder).Error; err != nil {
		t.Fatal(err)
	}
	autoPath := fmt.Sprintf("/admin/transactions/%d/status", autoOrder.ID)
	request(autoPath, "PUT", map[string]string{"status": "shipped"}, 200)
	testDB.First(&autoOrder, autoOrder.ID)
	if !regexp.MustCompile(`^004\d{9}$`).MatchString(autoOrder.TrackingNumber) {
		t.Fatalf("auto-generated SiCepat tracking invalid: %q", autoOrder.TrackingNumber)
	}
	firstTracking := autoOrder.TrackingNumber
	request(autoPath, "PUT", map[string]string{"status": "shipped"}, 200)
	testDB.First(&autoOrder, autoOrder.ID)
	if autoOrder.TrackingNumber != firstTracking {
		t.Fatalf("existing tracking number was overwritten: %q -> %q", firstTracking, autoOrder.TrackingNumber)
	}
}
