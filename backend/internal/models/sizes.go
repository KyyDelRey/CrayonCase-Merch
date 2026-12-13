package models

import "strings"

func DefaultSizes(category Category) []string {
	if category.Slug == "apparel-tees" || strings.EqualFold(strings.TrimSpace(category.Name), "Apparel & Tees") {
		return []string{"S", "M", "L", "XL"}
	}
	return []string{}
}

// CartSize rejects missing/unknown apparel variants and discards stale sizes on sizeless merch.
func (p Product) CartSize(size string) (string, bool) {
	if len(p.Sizes) == 0 {
		return "", true
	}
	size = strings.ToUpper(strings.TrimSpace(size))
	for _, option := range p.Sizes {
		if option == size {
			return size, true
		}
	}
	return "", false
}
