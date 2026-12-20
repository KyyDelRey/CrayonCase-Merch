<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 w-full">
    <!-- Breadcrumb & Header -->
    <div
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
    >
      <div class="min-w-0">
        <nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-2" style="color: var(--text-main);">
          <NuxtLink
            to="/"
            class="border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] hover:text-[#0F172A] transition-colors"
            style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);"
          >
            {{ t('nav.bandHome') }}
          </NuxtLink>
          <span>/</span><NuxtLink to="/shop" class="underline underline-offset-4">{{ t('nav.merchShop') }}</NuxtLink>
          <span>/</span>
          <span class="bg-[#7DD3FC] border-2 px-2.5 py-0.5" style="color: #0F172A; border-color: var(--border-main);">
            {{ t('shop.catalogTitle') }}
          </span>
        </nav>
        <h1 class="font-display text-2xl sm:text-3xl uppercase tracking-tight break-words" style="color: var(--text-main);">
          {{ t('product.catalogTitleFull') }}
        </h1>
      </div>

      <div
        class="shrink-0 self-start font-mono text-xs font-bold border-[3px] px-4 py-2"
        style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
      >
        {{ t('product.showingPrefix') }}
        <span class="bg-[#6C9CE6] px-1.5 border" style="color: #0F172A; border-color: var(--border-main);">{{
          products.length
        }}</span>
        {{ t('product.showingSuffix') }}
      </div>
    </div>

    <button
      ref="filterTrigger"
      type="button"
      class="nb-btn-white lg:hidden w-full px-4 py-3 mb-5 text-xs"
      aria-controls="catalog-filter-panel"
      :aria-expanded="filtersOpen"
      @click="filtersOpen = !filtersOpen"
    >
      {{ filtersOpen ? t('product.closeFilters') : t('product.openFilters') }}
    </button>

    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Sidebar Filter -->
      <aside id="catalog-filter-panel" class="w-full lg:w-72 flex-shrink-0 nb-card p-4 sm:p-5 h-fit space-y-6 lg:block" :class="filtersOpen ? 'block' : 'hidden'">
        <div
          class="flex items-center justify-between pb-3 border-b-[3px]"
          style="border-color: var(--border-main);"
        >
          <div class="flex items-center gap-2">
            <span
              class="w-3 h-5 bg-[#6C9CE6] border-2 inline-block"
              style="border-color: var(--border-main);"
            ></span>
            <h2 class="font-display text-sm uppercase tracking-wider">
              {{ t('product.filterPanel') }}
            </h2>
          </div>
          <button
            type="button"
            @click="resetFilters"
            class="font-mono text-[11px] font-bold underline hover:text-[#FDA4AF]"
          >
            {{ t('product.reset') }}
          </button>
        </div>

        <!-- Search Input -->
        <div>
          <label
            for="catalog-search"
            class="block font-mono text-[11px] font-bold uppercase mb-2"
          >
            {{ t('product.keywordSearch') }}
          </label>
          <div class="flex min-w-0 gap-2">
            <input
              id="catalog-search"
              v-model="searchQuery"
              type="text"
              :placeholder="t('product.searchPlaceholder')"
              class="nb-input py-2 text-xs"
              @keyup.enter="applyFilters"
            />
            <button
              type="button"
              @click="applyFilters"
              class="nb-btn-yellow px-3 py-2 text-xs flex-shrink-0"
            >
              {{ t('common.go') }}
            </button>
          </div>
        </div>

        <!-- Categories -->
        <div>
          <h3 class="font-mono text-[11px] font-bold uppercase mb-2.5">
            {{ t('product.categories') }}
          </h3>
          <div class="space-y-1.5 text-xs max-h-64 overflow-y-auto pr-1">
            <button
              type="button"
              @click="selectCategory('')"
              :class="[
                'w-full min-h-11 lg:min-h-0 text-left py-2 px-3 border-2 border-[var(--border-main)] font-bold uppercase transition-colors flex items-center justify-between',
                selectedCategory === ''
                  ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-muted)]',
              ]"
            >
              <span>{{ t('shop.allDrops') }}</span>
              <span v-if="selectedCategory === ''" class="font-mono">✓</span>
            </button>
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              @click="selectCategory(String(cat.id))"
              :class="[
                'w-full min-h-11 lg:min-h-0 text-left py-2 px-3 border-2 border-[var(--border-main)] font-bold uppercase transition-colors flex items-center justify-between',
                selectedCategory === String(cat.id)
                  ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]'
                  : 'bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-muted)]',
              ]"
            >
              <span class="truncate">{{ cat.name }}</span>
              <span v-if="selectedCategory === String(cat.id)" class="font-mono"
                >✓</span
              >
            </button>
          </div>
        </div>

        <!-- Price Range -->
        <div class="lg:hidden">
          <label for="mobile-catalog-sort" class="block font-mono text-[11px] font-bold uppercase mb-2">{{ t('product.sortBy') }}</label>
          <select id="mobile-catalog-sort" v-model="sortOption" class="nb-input text-xs" @change="applyFilters">
            <option value="latest">{{ t('product.sortLatest') }}</option>
            <option value="popular">{{ t('product.sortPopular') }}</option>
            <option value="price_asc">{{ t('product.sortPriceAsc') }}</option>
            <option value="price_desc">{{ t('product.sortPriceDesc') }}</option>
          </select>
        </div>

        <div class="pt-4 border-t-[3px] border-dashed border-[var(--border-soft)]">
          <h3 class="font-mono text-[11px] font-bold uppercase mb-2.5">
            {{ t('product.priceRange') }}
          </h3>
          <div class="space-y-2.5">
            <input
              v-model="minPrice"
              type="number"
              :placeholder="t('product.minPrice')"
              :aria-label="t('product.minPriceAria')"
              class="nb-input py-2 text-xs font-mono"
            />
            <input
              v-model="maxPrice"
              type="number"
              :placeholder="t('product.maxPrice')"
              :aria-label="t('product.maxPriceAria')"
              class="nb-input py-2 text-xs font-mono"
            />
            <button
              type="button"
              @click="applyFilters"
              class="nb-btn-yellow w-full py-2.5 text-xs"
            >
              {{ t('product.applyFilter') }}
            </button>
          </div>
        </div>

        <button
          type="button"
          @click="resetFilters"
          class="nb-btn-white w-full py-2 text-xs"
        >
          {{ t('product.clearAllFilters') }}
        </button>
      </aside>

      <!-- Product Area -->
      <div class="flex-1 min-w-0 space-y-5">
        <!-- Top Sort Bar -->
        <div
          class="nb-card p-3.5 hidden lg:flex flex-wrap items-center justify-between gap-3 text-xs"
        >
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-mono font-bold uppercase mr-1">{{ t('product.sortByLabel') }}</span>
            <button
              type="button"
              @click="changeSort('latest')"
              :class="[
                'px-3 py-1.5 border-2 font-bold uppercase transition-colors',
                sortOption === 'latest'
                  ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]'
                  : 'hover:bg-[#6C9CE6]',
              ]"
              :style="sortOption === 'latest' ? 'color: #0F172A; border-color: var(--border-main);' : 'background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);'"
            >
              {{ t('product.sortLatest') }}
            </button>
            <button
              type="button"
              @click="changeSort('popular')"
              :class="[
                'px-3 py-1.5 border-2 font-bold uppercase transition-colors',
                sortOption === 'popular'
                  ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]'
                  : 'hover:bg-[#6C9CE6]',
              ]"
              :style="sortOption === 'popular' ? 'color: #0F172A; border-color: var(--border-main);' : 'background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);'"
            >
              {{ t('product.sortPopular') }}
            </button>
            <button
              type="button"
              @click="changeSort('price_asc')"
              :class="[
                'px-3 py-1.5 border-2 font-bold uppercase transition-colors',
                sortOption === 'price_asc'
                  ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]'
                  : 'hover:bg-[#6C9CE6]',
              ]"
              :style="sortOption === 'price_asc' ? 'color: #0F172A; border-color: var(--border-main);' : 'background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);'"
            >
              {{ t('product.sortPriceAsc') }}
            </button>
            <button
              type="button"
              @click="changeSort('price_desc')"
              :class="[
                'px-3 py-1.5 border-2 font-bold uppercase transition-colors',
                sortOption === 'price_desc'
                  ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]'
                  : 'hover:bg-[#6C9CE6]',
              ]"
              :style="sortOption === 'price_desc' ? 'color: #0F172A; border-color: var(--border-main);' : 'background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);'"
            >
              {{ t('product.sortPriceDesc') }}
            </button>
          </div>
        </div>

        <!-- Search Query Info -->
        <div
          v-if="searchQuery"
          class="nb-card bg-[#6C9CE6]/30 p-3 text-xs font-mono font-bold flex flex-wrap items-center justify-between gap-3 break-words"
        >
          <span class="min-w-0 [overflow-wrap:anywhere]">{{ t('product.searchResultsFor', { query: searchQuery }) }}</span>
          <button
            type="button"
            @click="
              searchQuery = '';
              applyFilters();
            "
            class="underline"
          >
            {{ t('common.clear') }}
          </button>
        </div>

        <!-- Loading -->
        <div
          v-if="loading"
          class="nb-card p-6 sm:p-16 text-center font-mono text-xs font-bold uppercase"
        >
          {{ t('product.loadingCatalog') }}
        </div>

        <!-- Products Grid -->
        <div
          v-else-if="products.length > 0"
          class="merch-grid grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4"
        >
          <ProductCard
            v-for="product in products"
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- Empty -->
        <div v-else class="nb-card p-6 sm:p-14 text-center space-y-4">
          <span class="nb-sticker bg-[#FDA4AF] text-[#0F172A]">{{ t('product.noMatches') }}</span>
          <h3 class="font-display text-xl uppercase">{{ t('product.noMerchFound') }}</h3>
          <p class="text-xs text-neutral-600 max-w-sm mx-auto">
            {{ t('product.noMerchDesc') }}
          </p>
          <button
            type="button"
            @click="resetFilters"
            class="nb-btn-yellow px-6 py-2.5 text-xs"
          >
            {{ t('product.resetFilters') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useApi } from "~/composables/useApi";
import type { ProductItem } from "~/components/ProductCard.vue";
import type { CategoryItem } from "~/components/CategoryGrid.vue";

const route = useRoute();
const router = useRouter();
const api = useApi();
const { t } = useLocale();

const products = ref<ProductItem[]>([]);
const categories = ref<CategoryItem[]>([]);
const loading = ref(true);
const filtersOpen = ref(false);
const filterTrigger = ref<HTMLButtonElement | null>(null);

const closeFilters = () => {
  if (!filtersOpen.value) return;
  filtersOpen.value = false;
  nextTick(() => filterTrigger.value?.focus());
};

const searchQuery = ref(String(route.query.q || ""));
const selectedCategory = ref(String(route.query.category_id || ""));
const minPrice = ref(String(route.query.min_price || ""));
const maxPrice = ref(String(route.query.max_price || ""));
const sortOption = ref(String(route.query.sort || "latest"));

const fetchCategories = async () => {
  try {
    const res: any = await api.get("/categories");
    if (res?.data) {
      categories.value = res.data;
    }
  } catch (err) {
    console.error("Error fetching categories", err);
  }
};

const fetchProducts = async () => {
  loading.value = true;
  try {
    const queryParams: Record<string, string> = {};
    if (searchQuery.value) queryParams.q = searchQuery.value;
    if (selectedCategory.value)
      queryParams.category_id = selectedCategory.value;
    if (minPrice.value) queryParams.min_price = minPrice.value;
    if (maxPrice.value) queryParams.max_price = maxPrice.value;
    if (sortOption.value) queryParams.sort = sortOption.value;

    const qs = new URLSearchParams(queryParams).toString();
    const res: any = await api.get(`/products${qs ? "?" + qs : ""}`);
    if (res?.data) {
      products.value = res.data;
    }
  } catch (err) {
    console.error("Error fetching products", err);
  } finally {
    loading.value = false;
  }
};

watch(
  () => route.query,
  () => {
    searchQuery.value = String(route.query.q || "");
    selectedCategory.value = String(route.query.category_id || "");
    minPrice.value = String(route.query.min_price || "");
    maxPrice.value = String(route.query.max_price || "");
    sortOption.value = String(route.query.sort || "latest");
    fetchProducts();
  },
);

const selectCategory = (catId: string) => {
  selectedCategory.value = catId;
  applyFilters();
};

const changeSort = (sort: string) => {
  sortOption.value = sort;
  applyFilters();
};

const applyFilters = () => {
  closeFilters();
  const query: Record<string, string> = {};
  if (searchQuery.value) query.q = searchQuery.value;
  if (selectedCategory.value) query.category_id = selectedCategory.value;
  if (minPrice.value) query.min_price = minPrice.value;
  if (maxPrice.value) query.max_price = maxPrice.value;
  if (sortOption.value && sortOption.value !== "latest")
    query.sort = sortOption.value;

  router.push({ path: "/products", query });
};

const resetFilters = () => {
  closeFilters();
  searchQuery.value = "";
  selectedCategory.value = "";
  minPrice.value = "";
  maxPrice.value = "";
  sortOption.value = "latest";
  router.push({ path: "/products" });
};

onMounted(() => {
  fetchCategories();
  fetchProducts();
});
</script>
