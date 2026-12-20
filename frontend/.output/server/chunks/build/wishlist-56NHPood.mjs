import { defineStore } from 'pinia';
import { c as useToast, d as useLocale, i as useCookie } from './server.mjs';
import { ref, watch, computed } from 'vue';

const useWishlistStore = defineStore("wishlist", () => {
  const { showToast } = useToast();
  const { t } = useLocale();
  const cookieWishlist = useCookie("crayon_case_wishlist", {
    default: () => [],
    maxAge: 60 * 60 * 24 * 30,
    // 30 days
    sameSite: "lax"
  });
  const items = ref(Array.isArray(cookieWishlist.value) ? [...cookieWishlist.value] : []);
  watch(
    items,
    (val) => {
      cookieWishlist.value = val;
    },
    { deep: true }
  );
  const totalCount = computed(() => items.value.length);
  const isInWishlist = (productId) => {
    return items.value.some((p) => p.id === productId);
  };
  const toggleWishlist = (product) => {
    const idx = items.value.findIndex((p) => p.id === product.id);
    if (idx > -1) {
      items.value.splice(idx, 1);
      showToast(
        t("wishlist.toast.removedWishlist", { name: product.name }),
        "info",
        t("wishlist.toast.updatedTitle")
      );
      return false;
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        discount_price: product.discount_price,
        stock: product.stock,
        image_url: product.image_url,
        rating: product.rating,
        sold_count: product.sold_count,
        category: product.category
      });
      showToast(
        t("wishlist.toast.addedWishlist", { name: product.name }),
        "success",
        t("wishlist.toast.updatedTitle")
      );
      return true;
    }
  };
  const addToWishlist = (product) => {
    if (!isInWishlist(product.id)) {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        discount_price: product.discount_price,
        stock: product.stock,
        image_url: product.image_url,
        rating: product.rating,
        sold_count: product.sold_count,
        category: product.category
      });
      showToast(
        t("wishlist.toast.addedWishlist", { name: product.name }),
        "success",
        t("wishlist.toast.updatedTitle")
      );
    }
  };
  const removeFromWishlist = (productId) => {
    const idx = items.value.findIndex((p) => p.id === productId);
    if (idx > -1) {
      const removed = items.value.splice(idx, 1)[0];
      showToast(
        t("wishlist.toast.removedWishlist", { name: removed.name }),
        "info",
        t("wishlist.toast.updatedTitle")
      );
    }
  };
  const clearWishlist = () => {
    items.value = [];
    showToast(t("wishlist.toast.cleared"), "info", t("wishlist.toast.clearedTitle"));
  };
  return {
    items,
    totalCount,
    isInWishlist,
    toggleWishlist,
    addToWishlist,
    removeFromWishlist,
    clearWishlist
  };
});

export { useWishlistStore as u };
//# sourceMappingURL=wishlist-56NHPood.mjs.map
