<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full">
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-6">
      <NuxtLink to="/" class="bg-[var(--bg-surface)] text-[var(--text-main)] border-2 border-[var(--border-main)] px-2.5 py-0.5 hover:bg-[#6C9CE6] hover:text-[#0F172A] transition-colors">
        {{ t('nav.bandHome') }}
      </NuxtLink>
      <span>/</span><NuxtLink to="/shop" class="underline underline-offset-4">{{ t('nav.merchShop') }}</NuxtLink>
      <span>/</span>
      <span class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] px-2.5 py-0.5">
        {{ t('nav.savedWishlist') }}
      </span>
    </nav>

    <!-- Wishlist Title Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4">
      <div>
        <div class="flex items-center gap-3 flex-wrap">
          <h1 class="font-display text-2xl sm:text-3xl uppercase tracking-tight">
            {{ t('wishlist.title') }}
          </h1>
          <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">
            {{ t('wishlist.itemCount', { count: wishlistStore.totalCount }) }}
          </span>
        </div>
        <p class="text-xs font-medium text-[var(--text-muted)] mt-1">
          {{ t('wishlist.subtitle') }}
        </p>
      </div>

      <div v-if="wishlistStore.items.length > 0" class="flex flex-wrap items-center gap-3">
        <button
          type="button"
          @click="wishlistStore.clearWishlist"
          class="nb-btn-white px-4 py-2 text-xs hover:!bg-[#FDA4AF] hover:!text-[#0F172A]"
        >
          {{ t('wishlist.clearAll') }}
        </button>
        <NuxtLink to="/products" class="nb-btn-yellow px-4 py-2 text-xs">
          {{ t('wishlist.browseMore') }}
        </NuxtLink>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="wishlistStore.items.length === 0" class="nb-card p-5 sm:p-16 text-center space-y-4">
      <div class="w-16 h-16 bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] shadow-[4px_4px_0px_var(--shadow-btn)] flex items-center justify-center mx-auto">
        <svg class="w-8 h-8 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
      </div>
      <h2 class="font-display text-xl uppercase">{{ t('wishlist.emptyTitle') }}</h2>
      <p class="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
        {{ t('wishlist.emptyDesc') }}
      </p>
      <NuxtLink to="/products" class="nb-btn-yellow inline-block px-8 py-3 text-xs">
        {{ t('wishlist.discover') }}
      </NuxtLink>
    </div>

    <!-- Wishlist Merch Drop Card Grid -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      <div
        v-for="item in wishlistStore.items"
        :key="item.id"
        class="nb-card-hover p-4 flex flex-col justify-between"
      >
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="nb-sticker min-w-0 break-words bg-[#7DD3FC] text-[#0F172A]">
              {{ item.category?.name || t('common.merch') }}
            </span>
            <button
              type="button"
              @click="wishlistStore.removeFromWishlist(item.id)"
              class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] flex items-center justify-center font-bold text-xs transition-colors"
              :title="t('wishlist.removeTitle')"
              :aria-label="t('wishlist.removeTitle')"
            >
              ✕
            </button>
          </div>

          <NuxtLink
            :to="`/products/${item.id}`"
            class="block w-full aspect-[4/5] bg-[var(--bg-muted)] border-[3px] border-[var(--border-main)] mb-3 overflow-hidden"
          >
            <img
              :src="item.image_url"
              :alt="item.name"
              class="w-full h-full object-cover hover:scale-105 transition-transform"
              @error="(e: any) => e.target.src = '/images/merch/blackshirt-front.jpg'"
            />
          </NuxtLink>

          <NuxtLink
            :to="`/products/${item.id}`"
            class="font-bold text-sm text-[var(--text-main)] hover:underline line-clamp-2 break-words leading-snug block"
          >
            {{ item.name }}
          </NuxtLink>

          <div class="flex flex-wrap items-center justify-between gap-2 mt-2 font-mono text-[11px]">
            <span
              v-if="item.stock > 10"
              class="bg-[#86EFAC] text-[#0F172A] border border-[var(--border-main)] px-1.5 py-0.5 font-bold"
            >
              {{ t('common.stock', { count: item.stock }) }}
            </span>
            <span
              v-else-if="item.stock > 0"
              class="bg-[#FDA4AF] text-[#0F172A] border border-[var(--border-main)] px-1.5 py-0.5 font-bold"
            >
              {{ t('common.lowStock', { count: item.stock }) }}
            </span>
            <span
              v-else
              class="bg-[#FDA4AF] text-[#0F172A] border border-[var(--border-main)] px-1.5 py-0.5 font-bold"
            >
              {{ t('common.soldOut') }}
            </span>
            <span class="text-[var(--text-muted)] font-bold">
              SKU: CC-{{ String(item.id).padStart(3, "0") }}
            </span>
          </div>
        </div>

        <div class="mt-4 pt-3 border-t-2 border-dashed border-[var(--border-soft)] space-y-3">
          <div class="flex items-baseline gap-2 flex-wrap">
            <span class="font-mono text-base sm:text-lg font-bold text-[var(--text-main)]">
              {{ formatRupiah(item.discount_price > 0 ? item.discount_price : item.price) }}
            </span>
            <span
              v-if="item.discount_price > 0 && item.discount_price < item.price"
              class="font-mono text-xs text-[var(--text-muted)] line-through"
            >
              {{ formatRupiah(item.price) }}
            </span>
          </div>

          <div class="flex gap-2">
            <button
              type="button"
              @click="addToCart(item)"
              :disabled="item.stock <= 0"
               class="flex-1 min-h-11 md:min-h-0 py-2.5 px-3 text-xs flex items-center justify-center gap-1.5"
              :class="
                item.stock <= 0
                  ? 'bg-[var(--bg-muted)] text-[var(--text-muted)] border-[3px] border-[var(--border-main)] font-bold uppercase cursor-not-allowed'
                  : 'nb-btn-yellow'
              "
            >
              <span>{{ item.stock <= 0 ? t('common.soldOut') : t('common.addToBag') }}</span>
            </button>
            <button
              type="button"
              @click="wishlistStore.removeFromWishlist(item.id)"
              class="nb-btn-white hover:!bg-[#FDA4AF] hover:!text-[#0F172A] px-3 py-2.5 text-xs"
              :title="t('wishlist.deleteItem')"
              :aria-label="t('wishlist.deleteItem')"
            >
              {{ t('common.delete') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWishlistStore, type WishlistProduct } from "~/stores/wishlist";
import { useCartStore } from "~/stores/cart";
import { useAuthStore } from "~/stores/auth";
import { useFormat } from "~/composables/useFormat";
import { useToast } from "~/composables/useToast";
import { useLocale } from "~/composables/useLocale";

const wishlistStore = useWishlistStore();
const cartStore = useCartStore();
const authStore = useAuthStore();
const { formatRupiah } = useFormat();
const { showToast } = useToast();
const { t } = useLocale();

const addToCart = async (item: WishlistProduct) => {
  if (!authStore.isAuthenticated) {
    showToast(
      t("wishlist.toast.signInFirst"),
      "warning",
      t("wishlist.toast.authTitle"),
    );
    navigateTo("/login");
    return;
  }

  const res = await cartStore.addToCart(item.id, 1);
  if (res.success) {
    showToast(
      t("wishlist.toast.added", { name: item.name }),
      "success",
      t("wishlist.toast.addedTitle"),
    );
  } else {
    showToast(res.message || t("wishlist.toast.addFailed"), "error");
  }
};
</script>
