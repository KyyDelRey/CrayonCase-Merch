<template>
  <header
    class="sticky top-0 z-50 border-b-[3px]"
    style="background-color: var(--bg-canvas); border-color: var(--border-main);"
  >
    <!-- Top Marquee Banner (Yellow) -->
    <div
      v-if="!isBandHome"
      class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] border-[#0F172A] overflow-hidden py-1.5"
    >
      <div
        class="animate-marquee items-center gap-10 text-[11px] font-mono font-bold uppercase tracking-widest whitespace-nowrap"
      >
        <span>{{ t('nav.marquee') }}</span>
        <span>{{ t('nav.marquee') }}</span>
      </div>
    </div>

    <!-- Main Header -->
    <div v-if="isBandHome" class="py-3" style="background-color: var(--bg-surface);">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
        <NuxtLink to="/" :aria-label="t('nav.homeAria')" class="nb-btn-yellow px-2.5 py-2 font-display text-base sm:text-xl leading-none shrink-0">CRAYON<span class="block sm:inline">//CASE</span></NuxtLink>
        <div class="flex items-center gap-2 sm:gap-3">
          <nav :aria-label="t('nav.bandNavAria')" class="hidden md:flex items-center gap-5 lg:gap-8 font-mono text-xs font-bold uppercase">
            <NuxtLink v-for="link in bandLinks" :key="link.to" :to="link.to" class="inline-flex items-center min-h-11 hover:underline underline-offset-4">{{ link.label }}</NuxtLink>
            <NuxtLink to="/shop" class="nb-btn-yellow px-4 py-3">{{ t('nav.merchShopArrow') }}</NuxtLink>
          </nav>
          <div class="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
          <button ref="menuTriggerRef" type="button" class="nb-btn-white md:hidden px-2.5 min-h-11 text-[11px]" aria-controls="store-mobile-menu" :aria-expanded="mobileMenuOpen" @click="mobileMenuOpen = true">{{ t('nav.menuButton') }}</button>
        </div>
      </div>
    </div>
    <div v-else class="py-3" style="background-color: var(--bg-surface);">
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-2 md:gap-4"
      >
        <!-- Brand Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 flex-shrink-0 group">
          <div
            class="px-2 py-1.5 sm:px-2.5 bg-[#6C9CE6] border-2 md:border-[3px] group-hover:bg-[#6C9CE6] transition-colors"
            style="border-color: var(--border-main); box-shadow: var(--button-shadow-size) var(--button-shadow-size) 0 var(--shadow-btn);"
          >
            <span
              class="font-display text-base sm:text-xl tracking-tight uppercase block leading-none"
              style="color: #0F172A;"
            >
              CRAYON<span class="block sm:inline">//CASE</span>
            </span>
          </div>
          <span
            class="font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block"
            style="color: var(--text-main);"
          >
            {{ t('nav.musicArtMerch') }}
          </span>
        </NuxtLink>

        <!-- Search Bar (Desktop) -->
        <div class="header-search flex-1 min-w-0 max-w-xl hidden md:block">
          <form
            @submit.prevent="handleSearch"
            class="flex items-stretch border-[3px] shadow-[4px_4px_0px_var(--shadow-btn)]"
            style="border-color: var(--border-main); background-color: var(--bg-surface);"
          >
            <div
              class="header-search-category relative flex-shrink-0 border-r-[3px]"
              style="background-color: var(--bg-muted); border-color: var(--border-main);"
            >
              <select
                v-model="selectedCategory"
                :aria-label="t('nav.categoryFilterAria')"
                class="bg-transparent text-xs py-2.5 pl-3 pr-8 font-bold uppercase focus:outline-none cursor-pointer appearance-none max-w-[110px] lg:max-w-[165px] truncate"
                style="color: var(--text-main);"
              >
                <option value="">{{ t('nav.allMerch') }}</option>
                <option
                  v-for="cat in categories"
                  :key="cat.id"
                  :value="String(cat.id)"
                >
                  {{ cat.name }}
                </option>
              </select>
              <ChevronDown
                class="w-3.5 h-3.5 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                style="color: var(--text-main);"
              />
            </div>

            <div class="relative flex-1 min-w-0 flex items-center">
              <input
                v-model="searchQuery"
                type="text"
                :placeholder="t('nav.searchPlaceholder')"
                class="w-full min-w-0 px-3.5 py-2 text-xs font-medium focus:outline-none"
                style="color: var(--text-main); background-color: var(--bg-surface);"
              />
              <button
                v-if="searchQuery"
                type="button"
                @click="searchQuery = ''"
                :aria-label="t('nav.clearSearch')"
                class="p-1 mr-1"
                style="color: var(--text-main);"
              >
                <X class="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="submit"
              class="bg-[#6C9CE6] hover:bg-[#7DD3FC] border-l-[3px] px-3 lg:px-5 py-2 transition-colors flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider cursor-pointer"
              style="color: #0F172A; border-color: var(--border-main);"
            >
              <Search class="w-4 h-4 stroke-[2.5]" />
              <span class="hidden lg:inline">{{ t('nav.find') }}</span>
            </button>
          </form>
        </div>

        <!-- Utility Actions -->
        <div class="flex items-center gap-2 md:gap-2.5 lg:gap-3 flex-shrink-0">
          <!-- Orders -->
          <NuxtLink
            to="/orders"
            class="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 border-[3px] text-xs font-bold uppercase tracking-wider transition-colors"
            style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
          >
            <PackageCheck class="w-4 h-4" />
            <span>{{ t('nav.orders') }}</span>
          </NuxtLink>

          <!-- Wishlist -->
          <NuxtLink
            to="/wishlist"
            :aria-label="t('nav.wishlist')"
            class="relative w-10 h-10 border-[3px] hidden md:flex items-center justify-center transition-colors"
            style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
          >
            <Heart class="w-4 h-4 stroke-[2.5]" />
            <span
              v-if="wishlistStore.totalCount > 0"
              class="absolute -top-2 -right-2 bg-[#6C9CE6] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight"
              style="color: #0F172A; border-color: var(--border-main);"
            >
              {{ wishlistStore.totalCount }}
            </span>
          </NuxtLink>

          <!-- Bag -->
          <NuxtLink
            to="/cart"
            :aria-label="t('nav.shoppingBag')"
            class="nb-btn-yellow relative flex items-center gap-1.5 md:gap-2 px-2 md:px-3 h-11 md:h-10 font-bold text-[11px] md:text-xs uppercase"
          >
            <ShoppingBag class="hidden sm:block w-4 h-4 stroke-[2.5]" />
            <span>{{ t('common.bag') }}</span>
            <span
              class="font-mono px-1.5 py-0.5 text-[11px] leading-none"
              style="background-color: #0F172A; color: #6C9CE6;"
            >
              {{ cartStore.totalCount }}
            </span>
          </NuxtLink>

          <!-- Theme & Language Toggles -->
          <div class="hidden md:flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>

          <button
            ref="menuTriggerRef"
            type="button"
            class="nb-btn-white md:hidden px-2.5 py-2 text-[11px] whitespace-nowrap"
            aria-controls="store-mobile-menu"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = true; accountMenuOpen = false"
          >
            {{ t('nav.menuButton') }}
          </button>

          <!-- Account Dropdown -->
          <div class="relative hidden md:block">
            <button
              type="button"
              @click="accountMenuOpen = !accountMenuOpen"
              class="flex items-center gap-2 px-2.5 h-10 border-[3px] transition-colors text-xs font-bold uppercase"
              style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
            >
              <div
                class="w-6 h-6 flex items-center justify-center font-mono text-xs font-bold"
                style="background-color: #0F172A; color: #6C9CE6;"
              >
                <template
                  v-if="authStore.isAuthenticated && authStore.user?.name"
                >
                  {{ authStore.user.name.charAt(0).toUpperCase() }}
                </template>
                <User v-else class="w-3.5 h-3.5" />
              </div>
              <span class="hidden lg:inline max-w-[96px] truncate">
                {{
                  authStore.isAuthenticated ? authStore.user?.name : t('nav.signInUpper')
                }}
              </span>
              <ChevronDown class="w-3.5 h-3.5" />
            </button>

            <div
              v-if="accountMenuOpen"
              class="absolute right-0 mt-2 w-60 border-[3px] z-50 text-xs"
              style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main); box-shadow: 5px 5px 0px var(--shadow-btn);"
            >
              <template v-if="authStore.isAuthenticated">
                <div
                  class="px-4 py-3 bg-[#6C9CE6] border-b-[3px] border-[#0F172A]"
                >
                  <p class="font-bold text-[#0F172A] truncate uppercase">
                    {{ authStore.user?.name }}
                  </p>
                  <p class="font-mono text-[11px] text-[#0F172A]/85 truncate">
                    {{ authStore.user?.email }}
                  </p>
                </div>
                <NuxtLink
                  to="/profile"
                  @click="accountMenuOpen = false"
                  class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#7DD3FC]/30 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
                >
                  <User class="w-4 h-4" />
                  <span>{{ t('nav.crewProfile') }}</span>
                </NuxtLink>
                <NuxtLink
                  to="/orders"
                  @click="accountMenuOpen = false"
                  class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#7DD3FC]/30 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
                >
                  <Package class="w-4 h-4" />
                  <span>{{ t('nav.myOrders') }}</span>
                </NuxtLink>
                <NuxtLink
                  to="/wishlist"
                  @click="accountMenuOpen = false"
                  class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#6C9CE6]/20 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
                >
                  <Heart class="w-4 h-4" />
                  <span>{{ t('nav.savedWishlistCount', { count: wishlistStore.totalCount }) }}</span>
                </NuxtLink>
                <NuxtLink
                  v-if="authStore.isAdmin"
                  to="/admin"
                  @click="accountMenuOpen = false"
                  class="flex items-center gap-2.5 px-4 py-2.5 bg-[#7DD3FC]/20 hover:bg-[#7DD3FC] font-bold border-b-2 border-[#0F172A]/15 transition-colors"
                >
                  <LayoutDashboard class="w-4 h-4" />
                  <span>{{ t('nav.adminPortal') }}</span>
                </NuxtLink>
                <button
                  type="button"
                  @click="handleLogout"
                  class="w-full flex items-center gap-2.5 px-4 py-2.5 text-left font-bold text-[#FDA4AF] hover:bg-[#FDA4AF] hover:text-[#0F172A] transition-colors"
                >
                  <LogOut class="w-4 h-4" />
                  <span>{{ t('nav.signOut') }}</span>
                </button>
              </template>

              <template v-else>
                <div class="p-3 space-y-2">
                  <NuxtLink
                    to="/login"
                    @click="accountMenuOpen = false"
                    class="nb-btn-yellow w-full py-2 text-center block text-xs"
                  >
                    {{ t('nav.signIn') }}
                  </NuxtLink>
                  <NuxtLink
                    to="/register"
                    @click="accountMenuOpen = false"
                    class="nb-btn-white w-full py-2 text-center block text-xs"
                  >
                    {{ t('nav.joinFanClub') }}
                  </NuxtLink>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>

    </div>

    <nav v-if="!isBandHome" :aria-label="t('nav.shopNavAria')" class="border-t-2 border-[var(--border-main)]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap gap-x-5 gap-y-1 py-2 font-mono text-[10px] sm:text-xs font-bold uppercase">
        <NuxtLink v-for="link in shopLinks" :key="link.to" :to="link.to" class="inline-flex items-center min-h-9 hover:underline underline-offset-4">{{ link.label }}</NuxtLink>
      </div>
    </nav>

    <!-- Mobile navigation drawer -->
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 z-[70] bg-[#0F172A]/70 p-3 sm:p-6 md:hidden"
      @click.self="closeMobileMenu"
    >
      <section
        id="store-mobile-menu"
        ref="menuPanelRef"
        role="dialog"
        aria-modal="true"
        aria-labelledby="store-menu-title"
        tabindex="-1"
        class="nb-card nb-modal-panel w-full p-4 space-y-5 focus:outline-none"
      >
        <div class="flex items-center justify-between gap-3 border-b-2 border-[var(--border-main)] pb-3">
          <h2 id="store-menu-title" class="font-display text-base uppercase">{{ t('nav.menuTitle') }}</h2>
          <button type="button" class="nb-btn-white w-11 h-11 shrink-0" :aria-label="t('nav.closeMenu')" @click="closeMobileMenu">✕</button>
        </div>

        <form
          v-if="!isBandHome"
          @submit.prevent="handleSearch"
          class="flex items-stretch border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]"
          style="border-color: var(--border-main); background-color: var(--bg-surface);"
        >
          <input
            v-model="searchQuery"
            type="search"
            :aria-label="t('nav.searchAria')"
            :placeholder="t('nav.searchPlaceholderMobile')"
            class="flex-1 min-w-0 min-h-11 px-3 py-2 text-sm font-medium focus:outline-none"
            style="color: var(--text-main); background-color: var(--bg-surface);"
          />
          <button
            type="submit"
            class="shrink-0 bg-[#6C9CE6] border-l-[3px] px-4 py-2 font-bold text-xs uppercase"
            style="color: #0F172A; border-color: var(--border-main);"
          >
            {{ t('nav.find') }}
          </button>
        </form>

        <nav :aria-label="isBandHome ? t('nav.mobileBandNav') : t('nav.mobileStoreNav')" class="grid gap-2 text-xs font-bold uppercase">
          <NuxtLink v-for="link in isBandHome ? bandLinks : shopLinks" :key="link.to" :to="link.to" class="nb-btn-white flex items-center px-3 py-3" @click="closeMobileMenu">{{ link.label }}</NuxtLink>
          <NuxtLink v-if="isBandHome" to="/shop" class="nb-btn-yellow flex items-center px-3 py-3" @click="closeMobileMenu">{{ t('nav.merchShopArrow') }}</NuxtLink>
          <NuxtLink v-if="!isBandHome" to="/wishlist" class="nb-btn-white flex flex-wrap items-center justify-between gap-2 px-3 py-3" @click="closeMobileMenu">
            <span>{{ t('nav.savedWishlist') }}</span><span class="font-mono">{{ wishlistStore.totalCount }}</span>
          </NuxtLink>
          <NuxtLink v-if="!isBandHome" to="/orders" class="nb-btn-white flex items-center px-3 py-3" @click="closeMobileMenu">{{ t('nav.myOrders') }}</NuxtLink>
        </nav>

        <div class="border-t-2 border-[var(--border-main)] pt-4 space-y-3">
          <div class="grid grid-cols-2 gap-3">
            <ThemeToggle class="w-full" />
            <LanguageToggle class="w-full" />
          </div>
          <template v-if="!isBandHome && authStore.isAuthenticated">
            <p class="font-mono text-xs break-words">{{ authStore.user?.name }}</p>
            <NuxtLink to="/profile" class="nb-btn-white flex items-center gap-2 px-3 py-3 text-xs" @click="closeMobileMenu"><User class="w-4 h-4" />{{ t('nav.profile') }}</NuxtLink>
            <NuxtLink v-if="authStore.isAdmin" to="/admin" class="nb-btn-cyan flex items-center px-3 py-3 text-xs" @click="closeMobileMenu">{{ t('nav.adminPortal') }}</NuxtLink>
            <button type="button" class="nb-btn-white flex items-center justify-center gap-2 w-full px-3 py-3 text-xs !text-[#FDA4AF] hover:!bg-[#FDA4AF] hover:!text-[#0F172A]" @click="handleLogout"><LogOut class="w-4 h-4" />{{ t('nav.signOut') }}</button>
          </template>
          <div v-else-if="!isBandHome" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <NuxtLink to="/login" class="nb-btn-yellow flex items-center justify-center px-3 py-3 text-xs" @click="closeMobileMenu">{{ t('nav.login') }}</NuxtLink>
            <NuxtLink to="/register" class="nb-btn-white flex items-center justify-center px-3 py-3 text-xs" @click="closeMobileMenu">{{ t('nav.joinFanClub') }}</NuxtLink>
          </div>
        </div>
      </section>
    </div>
  </header>
</template>

<script setup lang="ts">
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  Package,
  PackageCheck,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-vue-next";
import { useAuthStore } from "~/stores/auth";
import { useCartStore } from "~/stores/cart";
import { useWishlistStore } from "~/stores/wishlist";
import { useApi } from "~/composables/useApi";
import ThemeToggle from "~/components/ThemeToggle.vue";
import LanguageToggle from "~/components/LanguageToggle.vue";

const { t } = useLocale();
const authStore = useAuthStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const api = useApi();
const route = useRoute();
const isBandHome = computed(() => route.path === '/');
watch(() => route.fullPath, () => { closeMobileMenu(); accountMenuOpen.value = false; });
const bandLinks = computed(() => [
  { label: t('nav.music'), to: '/#music' },
  { label: t('nav.story'), to: '/#story' },
  { label: t('nav.tour'), to: '/#tour' },
]);
const shopLinks = computed(() => [
  { label: t('nav.bandHome'), to: '/' },
  { label: t('nav.shopHome'), to: '/shop' },
  { label: t('nav.allCatalog'), to: '/products' },
]);

const searchQuery = ref("");
const selectedCategory = ref("");
const categories = ref<Array<{ id: number; name: string }>>([]);
const accountMenuOpen = ref(false);
const {
  isOpen: mobileMenuOpen,
  triggerRef: menuTriggerRef,
  panelRef: menuPanelRef,
  close: closeMobileMenu,
} = useMobileDrawer();

onMounted(async () => {
  try {
    const res: any = await api.get("/categories");
    if (res?.data) {
      categories.value = res.data;
    }
  } catch (err) {
    console.error("Failed to fetch categories in header", err);
  }
});

const handleSearch = () => {
  closeMobileMenu();
  const query: Record<string, string> = {};
  if (searchQuery.value.trim()) query.q = searchQuery.value.trim();
  if (selectedCategory.value) query.category_id = selectedCategory.value;
  navigateTo({ path: "/products", query });
};

const handleLogout = () => {
  closeMobileMenu();
  accountMenuOpen.value = false;
  cartStore.clearCart();
  authStore.logout();
};
</script>

<style scoped>
.header-search {
  container-type: inline-size;
}

@container (max-width: 340px) {
  .header-search-category {
    display: none;
  }
}
</style>
