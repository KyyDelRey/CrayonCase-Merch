<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 w-full">
    <!-- Breadcrumb -->
    <nav
      class="flex items-center flex-wrap gap-2 font-mono text-xs font-bold mb-6"
      style="color: var(--text-main);"
    >
      <NuxtLink
        to="/"
        class="border-2 px-2.5 py-1 hover:bg-[#6C9CE6] transition-colors"
        style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);"
      >
        {{ t('nav.bandHome') }}
      </NuxtLink>
      <span>/</span><NuxtLink to="/shop" class="underline underline-offset-4">{{ t('nav.merchShop') }}</NuxtLink>
      <span>/</span>
      <NuxtLink
        to="/products"
        class="border-2 px-2.5 py-1 hover:bg-[#7DD3FC] transition-colors"
        style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);"
      >
        {{ t('product.catalogCrumb') }}
      </NuxtLink>
      <span>/</span>
      <NuxtLink
        :to="`/products?category_id=${product?.category_id}`"
        class="bg-[#7DD3FC] border-2 px-2.5 py-1 uppercase"
        style="color: #0F172A; border-color: var(--border-main);"
      >
        {{ product?.category?.name || t('common.merch') }}
      </NuxtLink>
      <span>/</span>
      <span class="min-w-0 truncate max-w-full sm:max-w-xs uppercase">{{ product?.name }}</span>
    </nav>

    <!-- Main Product Card -->
    <div v-if="product" class="nb-card p-4 sm:p-6 md:p-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Left Column: Vertical Thumbnails + Main 4:5 Preview -->
        <div class="lg:col-span-6 min-w-0 flex flex-col-reverse sm:flex-row gap-4">
          <div class="flex sm:flex-col gap-3 flex-shrink-0 max-w-full overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
            <button
              v-for="(img, idx) in galleryImages"
              :key="idx"
              type="button"
              :aria-label="t('product.viewPhoto', { number: idx + 1 })"
              :aria-pressed="(selectedImage || product.image_url) === img"
              @click="selectedImage = img"
              :class="[
                'w-16 h-16 sm:w-20 sm:h-20 shrink-0 border-[3px] border-[var(--border-main)] p-1 bg-[var(--bg-muted)] overflow-hidden transition-all flex items-center justify-center',
                selectedImage === img
                  ? 'bg-[#6C9CE6] shadow-[3px_3px_0px_#0F172A]'
                  : 'opacity-75 hover:opacity-100',
              ]"
            >
              <img
                :src="img"
                :alt="product.name"
                class="w-full h-full object-cover"
                @error="
                  (e: any) =>
                    (e.target.src =
                      '/images/merch/blackshirt-front.jpg')
                "
              />
            </button>
          </div>

          <div
            class="w-full sm:w-auto sm:flex-1 min-w-0 border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)] sm:shadow-[4px_4px_0px_var(--shadow-btn)] bg-[var(--bg-muted)] flex items-center justify-center relative group aspect-[4/5] max-h-[520px] overflow-hidden"
          >
            <span
              v-if="product.stock <= 0"
              class="nb-sticker bg-[#FDA4AF] text-[#0F172A] absolute top-4 left-4 -rotate-2 z-10"
            >
              {{ t('common.soldOut') }}
            </span>
            <span
              v-else-if="discountPercent > 0"
              class="nb-sticker bg-[#FDA4AF] text-[#0F172A] absolute top-4 left-4 -rotate-2 z-10"
            >
              {{ t('product.dropBadge', { percent: discountPercent }) }}
            </span>
            <img
              :src="selectedImage || product.image_url"
              :alt="product.name"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              @error="
                (e: any) =>
                  (e.target.src =
                    '/images/merch/blackshirt-front.jpg')
              "
            />
          </div>
        </div>

        <!-- Right Column: Info & Actions -->
        <div class="lg:col-span-6 min-w-0 flex flex-col justify-between">
          <div class="space-y-4">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="nb-sticker bg-[#FDA4AF] text-[#0F172A]">
                {{ product.category?.name || t('product.officialMerch') }}
              </span>
              <span
                class="nb-sticker nb-sku"
              >
                SKU: CC-{{ String(product.id).padStart(3, "0") }}
              </span>
            </div>

            <h1
              class="font-display text-2xl sm:text-3xl text-[var(--text-main)] break-words leading-tight uppercase"
            >
              {{ product.name }}
            </h1>

            <div class="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs font-bold">
              <div class="flex" :aria-label="t('product.ratingAria', { rating: averageRating.toFixed(1) })">
                <svg
                  v-for="i in 5"
                  :key="i"
                  class="w-4 h-4 stroke-[var(--border-main)] stroke-[1.5]"
                  :class="i <= Math.round(averageRating) ? 'fill-[#FACC15]' : 'fill-transparent'"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  ></path>
                </svg>
              </div>
              <span>{{ averageRating.toFixed(1) }} {{ t('product.reviewsCount', { count: totalReviews }) }}</span>
              <span>•</span>
              <span>{{ t('common.soldCount', { count: product.sold_count || 0 }) }}</span>
            </div>

            <!-- Price Box -->
            <div
              class="bg-[#6C9CE6] border-[3px] p-4 flex items-baseline gap-3 flex-wrap"
              style="border-color: var(--border-main); box-shadow: 4px 4px 0px var(--shadow-btn); color: #0F172A;"
            >
              <span class="font-mono text-2xl sm:text-3xl break-words font-bold">
                {{
                  formatRupiah(
                    product.discount_price > 0
                      ? product.discount_price
                      : product.price,
                  )
                }}
              </span>
              <span
                v-if="
                  product.discount_price > 0 &&
                  product.price > product.discount_price
                "
                 class="font-mono text-base line-through text-[#0F172A] bg-white/90 px-1.5"
              >
                {{ formatRupiah(product.price) }}
              </span>
            </div>

            <!-- Size Selector (S / M / L / XL) -->
            <div v-if="sizeOptions.length > 0" class="pt-1">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span class="font-mono text-xs font-bold uppercase" style="color: var(--text-main);"
                  >{{ t('product.selectSizeEdition') }}</span
                >
                <span
                  class="font-mono text-[11px] font-bold border px-2 py-0.5"
                  style="background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);"
                >
                  {{ t('product.selectedValue', { value: selectedSize }) }}
                </span>
              </div>
              <div class="grid grid-cols-4 gap-2.5">
                <button
                  v-for="size in sizeOptions"
                  :key="size"
                  type="button"
                  @click="selectedSize = size"
                  :disabled="product.stock <= 0"
                  :class="[
                    'min-h-11 py-2.5 border-[3px] font-mono text-xs font-bold uppercase transition-all disabled:pointer-events-none disabled:opacity-50',
                    selectedSize === size
                      ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#6C9CE6] hover:text-[#0F172A]',
                  ]"
                  style="border-color: var(--border-main);"
                >
                  {{ size }}
                </button>
              </div>
            </div>

            <!-- Specifications -->
            <div
              class="py-3 border-t-2 border-b-2 border-dashed text-xs font-medium space-y-2"
              style="border-color: var(--border-soft); color: var(--text-main);"
            >
              <p class="flex items-center gap-2">
                <span
                  class="w-2.5 h-2.5 bg-[#6C9CE6] border border-[#0F172A] inline-block"
                ></span>
                <span>{{ t('product.spec1') }}</span>
              </p>
              <p class="flex items-center gap-2">
                <span
                  class="w-2.5 h-2.5 bg-[#6C9CE6] border border-[#0F172A] inline-block"
                ></span>
                <span>{{ t('product.spec2') }}</span>
              </p>
              <p class="flex items-center gap-2">
                <span
                  class="w-2.5 h-2.5 bg-[#7DD3FC] border border-[#0F172A] inline-block"
                ></span>
                <span
                  >{{ t('product.spec3') }}</span
                >
              </p>
            </div>

            <!-- Availability -->
            <div class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold [&>span:not(:first-child)]:text-[#0F172A]">
              <span>{{ t('product.stockStatus') }}</span>
              <span
                v-if="product.stock > 10"
                class="bg-[#86EFAC] border-2 border-[#0F172A] px-2 py-0.5"
              >
                {{ t('product.inStock', { count: product.stock }) }}
              </span>
              <span
                v-else-if="product.stock > 0"
                class="bg-[#FDA4AF] border-2 border-[#0F172A] px-2 py-0.5"
              >
                {{ t('product.lowStockLeft', { count: product.stock }) }}
              </span>
              <span
                v-else
                class="bg-[#FDA4AF] border-2 border-[#0F172A] px-2 py-0.5"
              >
                {{ t('common.soldOut') }}
              </span>
            </div>

            <!-- Quantity & + BAG -->
            <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2">
              <div
                class="flex self-start items-center border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]"
                style="border-color: var(--border-main); background-color: var(--bg-surface);"
              >
                <button
              type="button"
                  @click="quantity > 1 ? quantity-- : null"
                  :aria-label="t('product.decreaseQtyAria')"
                  :disabled="product.stock <= 0 || quantity <= 1"
                  class="min-w-11 min-h-11 px-4 py-2.5 hover:bg-[#6C9CE6] border-r-[3px] font-mono font-bold transition-colors disabled:pointer-events-none disabled:opacity-50"
                  style="background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);"
                >
                  -
                </button>
                <input
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  :max="product.stock"
                  :disabled="product.stock <= 0"
                  :aria-label="t('product.quantityAria')"
                  class="w-16 min-h-11 text-center py-2.5 font-mono text-sm font-bold focus:outline-none"
                  style="color: var(--text-main); background-color: var(--bg-surface);"
                />
                <button
                  type="button"
                  @click="quantity < product.stock ? quantity++ : null"
                  :aria-label="t('product.increaseQtyAria')"
                  :disabled="product.stock <= 0 || quantity >= product.stock"
                  class="min-w-11 min-h-11 px-4 py-2.5 hover:bg-[#6C9CE6] border-l-[3px] font-mono font-bold transition-colors disabled:pointer-events-none disabled:opacity-50"
                  style="background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                @click="handleAddToCart"
                :disabled="product.stock <= 0 || cartStore.loading || (sizeOptions.length > 0 && !selectedSize)"
                class="nb-btn-yellow min-h-11 w-full sm:w-auto px-8 py-3 text-xs flex items-center justify-center gap-2"
              >
                <span>{{ product.stock <= 0 ? t('common.soldOut') : t('product.addToBag') }}</span>
              </button>
            </div>

            <!-- Wishlist & Share -->
            <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                @click="toggleWishlist"
                class="nb-btn-white px-4 py-2 text-xs flex items-center gap-1.5"
                :class="isWishlisted ? 'bg-[#6C9CE6] text-[#0F172A]' : ''"
              >
                <span>{{
                  isWishlisted ? t('product.inWishlist') : t('product.saveWishlist')
                }}</span>
              </button>
              <button
                type="button"
                @click="shareProduct"
                class="nb-btn-white px-4 py-2 text-xs"
              >
                {{ t('product.shareLink') }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Tabs -->
      <div class="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t-2 border-dashed border-[var(--border-main)]">
        <div class="flex flex-wrap items-center gap-2 mb-6">
          <button
            type="button"
            @click="activeTab = 'desc'"
            :class="[
              'min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors',
              activeTab === 'desc'
                ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]'
                : 'bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]',
            ]"
          >
            {{ t('product.tabDescription') }}
          </button>
          <button
            type="button"
            @click="activeTab = 'info'"
            :class="[
              'min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors',
              activeTab === 'info'
                ? 'bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]'
                : 'bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]',
            ]"
          >
            {{ t('product.tabSpecs') }}
          </button>
          <button
            type="button"
            @click="activeTab = 'reviews'"
            :class="[
              'min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors',
              activeTab === 'reviews'
                ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]'
                : 'bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]',
            ]"
          >
            {{ t('product.tabReviews', { count: totalReviews }) }}
          </button>
        </div>

        <div
          class="bg-[var(--bg-muted)] text-[var(--text-main)] border-[3px] border-[var(--border-main)] p-3 sm:p-6 text-xs break-words leading-relaxed"
        >
          <div v-if="activeTab === 'desc'" class="space-y-3">
            <p class="text-sm font-bold text-[var(--text-main)]">
              {{
                product.description || t('product.descFallback')
              }}
            </p>
            <p class="text-[var(--text-muted)]">
              {{ t('product.descSub') }}
            </p>
          </div>

          <div v-else-if="activeTab === 'info'" class="nb-table-scroll">
            <table class="w-full max-w-lg border-collapse font-mono text-xs">
              <tbody>
                <tr class="border-b-2 border-[#0F172A]/20">
                  <td class="py-2 pr-3 font-bold w-28 sm:w-40">SKU</td>
                  <td class="py-2">
                    CC-{{ String(product.id).padStart(3, "0") }}
                  </td>
                </tr>
                <tr v-if="sizeOptions.length > 0" class="border-b-2 border-[#0F172A]/20">
                  <td class="py-2 font-bold">{{ t('product.specSelectedSize') }}</td>
                  <td class="py-2">{{ selectedSize }}</td>
                </tr>
                <tr class="border-b-2 border-[#0F172A]/20">
                  <td class="py-2 font-bold">{{ t('product.specCategory') }}</td>
                  <td class="py-2">{{ product.category?.name || t('common.merch') }}</td>
                </tr>
                <tr>
                  <td class="py-2 font-bold">{{ t('product.specLabel') }}</td>
                  <td class="py-2">{{ t('product.specLabelValue') }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FanReviews v-show="activeTab === 'reviews'" :key="product.id" :product-id="product.id" @summary="updateReviewSummary" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useApi } from "~/composables/useApi";
import { useFormat } from "~/composables/useFormat";
import { useCartStore } from "~/stores/cart";
import { useAuthStore } from "~/stores/auth";
import { useWishlistStore } from "~/stores/wishlist";
import { useToast } from "~/composables/useToast";
import type { ProductItem } from "~/components/ProductCard.vue";

const route = useRoute();
const api = useApi();
const { t } = useLocale();
const { formatRupiah, calcDiscountPercent } = useFormat();
const cartStore = useCartStore();
const authStore = useAuthStore();
const wishlistStore = useWishlistStore();
const { showToast } = useToast();

const isWishlisted = computed(() => {
  return product.value ? wishlistStore.isInWishlist(product.value.id) : false;
});

const product = ref<ProductItem | null>(null);
const averageRating = computed(() => product.value?.average_rating || 0);
const totalReviews = computed(() => product.value?.review_count || 0);
const updateReviewSummary = (summary: { average_rating: number; total_reviews: number }) => {
  if (!product.value) return;
  product.value.average_rating = summary.average_rating;
  product.value.review_count = summary.total_reviews;
};
useHead(() => ({ title: product.value ? `${product.value.name} // CRAYON CASE` : t("product.metaStoreTitle") }));
const quantity = ref(1);
const activeTab = ref("desc");
const selectedImage = ref("");
const sizeOptions = computed(() => product.value?.sizes || []);
const selectedSize = ref("");
watch(sizeOptions, sizes => { selectedSize.value = sizes[0] || ""; });

const galleryImages = computed(() => {
  if (!product.value) return [];
  return [...new Set([product.value.image_url, ...(product.value.images || [])])].filter(Boolean);
});

onMounted(async () => {
  try {
    const res: any = await api.get(`/products/${route.params.id}`);
    if (res?.data) {
      product.value = res.data;
      selectedImage.value = res.data.image_url;
    }
  } catch (err) {
    console.error("Error fetching product details", err);
    showToast(t("product.toast.loadFailed"), "error");
  }
});

const discountPercent = computed(() => {
  if (!product.value) return 0;
  return calcDiscountPercent(product.value.price, product.value.discount_price);
});

const handleAddToCart = async () => {
   if (!product.value || product.value.stock <= 0 || cartStore.loading) return;
  if (!authStore.isAuthenticated) {
    showToast(t("product.toast.signInFirst"), "warning");
    navigateTo("/login");
    return;
  }

   const size = sizeOptions.value.length ? selectedSize.value : "";
   const res = await cartStore.addToCart(product.value.id, quantity.value, size);
  if (res.success) {
    showToast(
      t("product.toast.added", {
        qty: quantity.value,
        name: `${product.value.name}${size ? ` (${size})` : ""}`,
      }),
      "success",
    );
  } else {
    showToast(res.message || t("product.toast.addFailed"), "error");
  }
};

const toggleWishlist = () => {
  if (product.value) {
    wishlistStore.toggleWishlist(product.value);
  }
};

const shareProduct = () => {
  navigator.clipboard?.writeText(window.location.href);
  showToast(t("product.toast.linkCopied"), "success");
};
</script>
