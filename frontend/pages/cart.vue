<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full">
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-6" style="color: var(--text-main);">
      <NuxtLink
        to="/"
        class="border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] transition-colors"
        style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);"
      >
        {{ t('nav.bandHome') }}
      </NuxtLink>
      <span>/</span><NuxtLink to="/shop" class="underline underline-offset-4">{{ t('nav.merchShop') }}</NuxtLink>
      <span>/</span>
      <span class="bg-[#6C9CE6] border-2 px-2.5 py-0.5" style="color: #0F172A; border-color: var(--border-main);">
        {{ t('cart.shoppingBag') }}
      </span>
    </nav>

    <!-- Not Logged In -->
    <div
      v-if="!authStore.isAuthenticated"
      class="nb-card p-6 sm:p-12 text-center space-y-4"
    >
      <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">{{ t('common.authRequired') }}</span>
      <h1 class="font-display text-2xl uppercase">{{ t('cart.authTitle') }}</h1>
      <p class="text-xs text-neutral-600 max-w-sm mx-auto">
        {{ t('cart.authDesc') }}
      </p>
      <NuxtLink
        to="/login"
        class="nb-btn-yellow inline-block px-8 py-3 text-xs"
      >
        {{ t('cart.signInNow') }}
      </NuxtLink>
    </div>

    <!-- Empty Cart -->
    <div
      v-else-if="cartStore.items.length === 0"
      class="nb-card p-6 sm:p-12 text-center space-y-4"
    >
      <div
        class="w-16 h-16 bg-[#6C9CE6] border-[3px] border-[#0F172A] shadow-[4px_4px_0px_#0F172A] flex items-center justify-center mx-auto"
      >
        <svg
          class="w-8 h-8 stroke-[2.5]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          ></path>
        </svg>
      </div>
      <h1 class="font-display text-2xl uppercase">{{ t('cart.emptyTitle') }}</h1>
      <p class="text-xs text-neutral-600 max-w-sm mx-auto">
        {{ t('cart.emptyDesc') }}
      </p>
      <NuxtLink
        to="/products"
        class="nb-btn-yellow inline-block px-8 py-3 text-xs"
      >
        {{ t('cart.exploreMerch') }}
      </NuxtLink>
    </div>

    <!-- Cart Items + Receipt Summary -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div class="lg:col-span-8 min-w-0 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="font-display text-2xl uppercase tracking-tight">
            {{ t('cart.yourBag', { count: cartStore.totalCount }) }}
          </h1>
          <NuxtLink
            to="/products"
            class="font-mono text-xs font-bold underline hover:text-[#6C9CE6]"
          >
            {{ t('cart.addMore') }}
          </NuxtLink>
        </div>

        <div
          v-for="item in cartStore.items"
          :key="item.id"
          class="nb-card p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div class="flex items-center gap-4 flex-1 min-w-0">
            <NuxtLink
              :to="`/products/${item.product.id}`"
              class="w-16 h-16 sm:w-20 sm:h-20 border-[3px] p-1 flex-shrink-0 flex items-center justify-center overflow-hidden"
              style="background-color: var(--bg-muted); border-color: var(--border-main);"
            >
              <img
                :src="item.product.image_url"
                :alt="item.product.name"
                class="w-full h-full object-cover"
                @error="
                  (e: any) =>
                    (e.target.src =
                      '/images/merch/blackshirt-front.jpg')
                "
              />
            </NuxtLink>
            <div class="min-w-0 space-y-1">
              <span
                class="inline-block bg-[#7DD3FC] border font-mono text-[10px] font-bold uppercase px-1.5 py-0.5"
                style="color: #0F172A; border-color: var(--border-main);"
              >
                {{ item.product.category?.name || t('common.merch') }}
              </span>
              <NuxtLink
                :to="`/products/${item.product.id}`"
                class="font-bold text-sm hover:underline block truncate"
                style="color: var(--text-main);"
              >
                {{ item.product.name }}
              </NuxtLink>
              <p v-if="item.size" class="font-mono text-xs font-bold mt-1">{{ t('common.sizeLabel', { size: item.size }) }}</p>
              <div class="font-mono text-xs text-neutral-600">
                SKU: CC-{{ String(item.product.id).padStart(3, "0") }} •
                {{
                  formatRupiah(
                    item.product.discount_price > 0
                      ? item.product.discount_price
                      : item.product.price,
                  )
                }}
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between md:justify-end gap-3 md:gap-4">
            <div
              class="flex items-center border-[3px] shadow-[2px_2px_0px_var(--shadow-btn)]"
              style="border-color: var(--border-main); background-color: var(--bg-surface);"
            >
              <button
                type="button"
                @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
                :disabled="item.quantity <= 1"
                :aria-label="t('cart.decreaseAria')"
                class="min-w-11 min-h-11 md:min-w-0 md:min-h-0 px-3 py-1.5 hover:bg-[#6C9CE6] border-r-[3px] font-mono font-bold text-xs transition-colors disabled:opacity-40"
                style="background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);"
              >
                -
              </button>
              <span class="w-10 text-center font-mono text-xs font-bold" style="color: var(--text-main);">{{
                item.quantity
              }}</span>
              <button
                type="button"
                @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
                :disabled="item.quantity >= item.product.stock"
                :aria-label="t('cart.increaseAria')"
                class="min-w-11 min-h-11 md:min-w-0 md:min-h-0 px-3 py-1.5 hover:bg-[#6C9CE6] border-l-[3px] font-mono font-bold text-xs transition-colors disabled:opacity-40"
                style="background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);"
              >
                +
              </button>
            </div>

            <div class="text-right min-w-0 md:min-w-[100px]">
              <span class="font-mono text-sm font-bold block">
                {{
                  formatRupiah(
                    (item.product.discount_price > 0
                      ? item.product.discount_price
                      : item.product.price) * item.quantity,
                  )
                }}
              </span>
            </div>

            <button
              type="button"
              @click="cartStore.removeItem(item.id)"
              class="w-11 h-11 md:w-9 md:h-9 shrink-0 bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] flex items-center justify-center font-bold text-xs transition-colors"
              :title="t('cart.removeTitle')"
              :aria-label="t('cart.removeAria')"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      <!-- Receipt Summary -->
      <aside class="lg:col-span-4 nb-card p-4 sm:p-6 space-y-5">
        <div
          class="pb-3 border-b-[3px] flex flex-wrap items-center justify-between gap-2"
          style="border-color: var(--border-main);"
        >
          <h2 class="font-display text-base uppercase" style="color: var(--text-main);">{{ t('cart.orderManifest') }}</h2>
          <span class="nb-sticker bg-[#6C9CE6]" style="color: #0F172A;">CRAYON CASE</span>
        </div>

        <div
          class="space-y-2.5 font-mono text-xs border-b-[3px] border-dashed pb-4"
          style="border-color: var(--border-soft); color: var(--text-main);"
        >
          <div class="flex flex-wrap justify-between gap-2">
            <span style="color: var(--text-muted);">{{ t('cart.totalItems') }}</span>
            <span class="font-bold">{{ t('cart.pcs', { count: cartStore.totalCount }) }}</span>
          </div>
          <div class="flex flex-wrap justify-between gap-2">
            <span style="color: var(--text-muted);">{{ t('cart.merchSubtotal') }}</span>
            <span class="font-bold">{{ formatRupiah(cartStore.totalAmount) }}</span>
          </div>
          <div class="flex flex-wrap justify-between gap-2">
            <span style="color: var(--text-muted);">{{ t('cart.bonus') }}</span>
            <span class="font-bold" style="color: var(--text-main);">{{ t('cart.bonusValue') }}</span>
          </div>
        </div>

        <div
          class="bg-[#6C9CE6] border-[3px] p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2"
          style="color: #0F172A; border-color: var(--border-main); box-shadow: 4px 4px 0px var(--shadow-btn);"
        >
          <span class="font-display text-xs uppercase">{{ t('cart.estSubtotal') }}</span>
          <span class="font-mono text-xl font-bold">{{ formatRupiah(cartStore.totalAmount) }}</span>
        </div>

        <button
          type="button"
          @click="proceedToCheckout"
          class="nb-btn-yellow w-full py-3.5 text-xs flex items-center justify-center gap-2"
        >
          <span>{{ t('cart.checkout') }}</span>
          <span>→</span>
        </button>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useCartStore } from "~/stores/cart";
import { useFormat } from "~/composables/useFormat";
import { useToast } from "~/composables/useToast";
import { useLocale } from "~/composables/useLocale";

const authStore = useAuthStore();
const cartStore = useCartStore();
const { formatRupiah } = useFormat();
const { showToast } = useToast();
const { t } = useLocale();

onMounted(async () => {
  if (authStore.isAuthenticated) {
    await cartStore.fetchCart();
  }
});

const proceedToCheckout = () => {
  if (cartStore.items.length === 0) {
    showToast(t("cart.emptyToast"), "warning");
    return;
  }
  navigateTo("/checkout");
};
</script>
