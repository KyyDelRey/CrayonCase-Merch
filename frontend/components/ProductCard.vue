<template>
  <div
    class="nb-card-hover min-w-0 flex flex-col justify-between overflow-hidden cursor-pointer group p-2.5 sm:p-3.5 relative"
    @click="navigateTo(`/products/${product.id}`)"
  >
    <!-- Top Row Badges -->
    <div class="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-2.5 z-10 [&>.nb-sticker]:max-w-full [&>.nb-sticker]:px-1 sm:[&>.nb-sticker]:px-2.5 [&>.nb-sticker]:text-[9px] sm:[&>.nb-sticker]:text-[11px]">
      <span
        v-if="isOutOfStock"
        class="nb-sticker bg-[#FDA4AF] -rotate-2"
        style="color: #0F172A;"
      >
        {{ t('common.soldOut') }}
      </span>
      <span
        v-else-if="discountPercent > 0"
        class="nb-sticker bg-[#FDA4AF] -rotate-2"
        style="color: #0F172A;"
      >
        -{{ discountPercent }}%
      </span>
      <span v-else class="nb-sticker bg-[#FDE047] -rotate-1" style="color: #0F172A;">
        {{ t('common.limitedDrop') }}
      </span>

      <!-- Wishlist Button -->
      <button
        type="button"
        @click.stop="toggleWishlist"
        class="w-11 h-11 md:w-8 md:h-8 shrink-0 flex items-center justify-center border-2 shadow-[2px_2px_0px_var(--shadow-btn)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        :class="isWishlisted ? 'bg-[#6C9CE6]' : ''"
        :style="isWishlisted ? 'color: #0F172A; border-color: var(--border-main);' : 'background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);'"
        :title="isWishlisted ? t('wishlist.removeFromWishlist') : t('wishlist.addToWishlist')"
        :aria-label="isWishlisted ? t('wishlist.removeFromWishlist') : t('wishlist.addToWishlist')"
      >
        <svg
          class="w-4 h-4"
          :class="isWishlisted ? 'fill-[#0F172A]' : 'fill-none stroke-current'"
          viewBox="0 0 24 24"
          stroke-width="2.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>
    </div>

    <!-- Product Image Frame (4:5 ratio) -->
    <div
      class="relative w-full aspect-[4/5] border-[3px] overflow-hidden flex items-center justify-center mb-3"
      style="background-color: var(--bg-muted); border-color: var(--border-main);"
    >
      <img
        :src="product.image_url"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        :class="{ 'grayscale opacity-70': isOutOfStock }"
        loading="lazy"
        @error="
          (e: any) =>
            (e.target.src =
              '/images/merch/blackshirt-front.jpg')
        "
      />

      <!-- Low Stock Badge (Coral) -->
      <span
        v-if="!isOutOfStock && product.stock <= 10"
        class="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 max-w-[calc(100%-0.5rem)] bg-[#FDA4AF] border-2 font-mono text-[9px] sm:text-[10px] font-bold px-1 sm:px-2 py-0.5 uppercase"
        style="color: #0F172A; border-color: var(--border-main);"
      >
        {{ t('common.lowStock', { count: product.stock }) }}
      </span>
    </div>

    <!-- Product Details -->
    <div class="flex-1 flex flex-col justify-between">
      <div>
        <div
          class="inline-block max-w-full break-words bg-[#7DD3FC] border-2 font-mono text-[9px] sm:text-[10px] font-bold uppercase px-1.5 py-0.5 mb-1.5"
          style="color: #0F172A; border-color: var(--border-main);"
        >
          {{ product.category?.name || t('common.merch') }}
        </div>
        <h3
          class="text-xs sm:text-sm font-bold line-clamp-2 break-words leading-snug group-hover:underline decoration-2 underline-offset-2"
          style="color: var(--text-main);"
        >
          {{ product.name }}
        </h3>
      </div>

      <!-- SKU, Price & CTA -->
      <div class="mt-3 pt-2.5 border-t-2 border-dashed" style="border-color: var(--border-soft);">
        <div
          class="flex flex-wrap items-center justify-between gap-1 mb-1.5 font-mono text-[9px] sm:text-[10px] font-bold"
          style="color: var(--text-muted);"
        >
          <span>SKU: CC-{{ String(product.id).padStart(3, "0") }}</span>
          <span>{{ t('common.soldCount', { count: product.sold_count || 0 }) }}</span>
        </div>

        <!-- Prices -->
        <div class="flex items-baseline gap-2 flex-wrap">
          <span class="font-mono text-xs sm:text-base break-words font-bold" style="color: var(--text-main);">
            {{ formatRupiah(currentPrice) }}
          </span>
          <span
            v-if="
              product.discount_price > 0 &&
              product.price > product.discount_price
            "
            class="font-mono text-[11px] line-through"
            style="color: var(--text-muted);"
          >
            {{ formatRupiah(product.price) }}
          </span>
        </div>

        <!-- + BAG Action Button (Yellow) -->
        <button
          type="button"
          @click.stop="quickAddToCart"
          :disabled="isOutOfStock"
          class="w-full min-h-11 md:min-h-0 mt-3 py-2 px-3 text-xs flex items-center justify-center gap-1.5 border-2 sm:border-[3px]"
          :class="isOutOfStock ? 'cursor-not-allowed' : 'nb-btn-yellow hover:bg-[#6C9CE6]'"
          :style="isOutOfStock ? 'background-color: var(--bg-muted); color: var(--text-muted); border-color: var(--border-main); font-weight: 700; text-transform: uppercase;' : ''"
        >
          <span>{{ isOutOfStock ? t('common.soldOut') : product.sizes?.length ? t('common.selectSize') : t('common.addToBag') }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFormat } from "~/composables/useFormat";
import { useCartStore } from "~/stores/cart";
import { useAuthStore } from "~/stores/auth";
import { useWishlistStore } from "~/stores/wishlist";
import { useToast } from "~/composables/useToast";

export interface ProductItem {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price: number;
  stock: number;
  image_url: string;
  images?: string[];
  sizes?: string[];
  sold_count: number;
  rating: number;
  average_rating: number;
  review_count: number;
  is_flash_sale: boolean;
  category?: {
    id: number;
    name: string;
  };
}

const props = defineProps<{
  product: ProductItem;
}>();

const { formatRupiah, calcDiscountPercent } = useFormat();
const cartStore = useCartStore();
const authStore = useAuthStore();
const wishlistStore = useWishlistStore();
const { showToast } = useToast();
const { t } = useLocale();

const isWishlisted = computed(() => {
  return wishlistStore.isInWishlist(props.product.id);
});

const isOutOfStock = computed(() => {
  return props.product.stock <= 0;
});

const currentPrice = computed(() => {
  if (
    props.product.discount_price > 0 &&
    props.product.discount_price < props.product.price
  ) {
    return props.product.discount_price;
  }
  return props.product.price;
});

const discountPercent = computed(() => {
  return calcDiscountPercent(props.product.price, props.product.discount_price);
});

const quickAddToCart = async () => {
  if (isOutOfStock.value) return;
  if (props.product.sizes?.length) {
    navigateTo(`/products/${props.product.id}`);
    return;
  }

  if (!authStore.isAuthenticated) {
    showToast(t("product.toast.signInFirst"), "warning");
    navigateTo("/login");
    return;
  }

  const res = await cartStore.addToCart(props.product.id, 1);
  if (res.success) {
    showToast(t("product.toast.addedSimple", { name: props.product.name }), "success");
  } else {
    showToast(res.message || t("product.toast.addFailed"), "error");
  }
};

const toggleWishlist = () => {
  wishlistStore.toggleWishlist(props.product);
};
</script>
