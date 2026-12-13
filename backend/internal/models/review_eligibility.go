package models

import "gorm.io/gorm"

// Transactions and TransactionItems are the shop's orders and order items.
func HasCompletedPurchase(db *gorm.DB, userID, productID uint) (bool, error) {
	var count int64
	err := db.Table("transaction_items AS ti").
		Joins("JOIN transactions AS t ON t.id = ti.transaction_id").
		Where("t.user_id = ? AND ti.product_id = ? AND t.status = ?", userID, productID, "completed").
		Limit(1).Count(&count).Error
	return count > 0, err
}
