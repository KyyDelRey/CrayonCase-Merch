<template>
  <div class="min-h-screen min-w-0 bg-[var(--bg-canvas)] text-[var(--text-main)] flex transition-colors duration-150">
    <!-- Mobile Drawer Backdrop -->
    <div
      v-if="mobileDrawerOpen"
      @click="mobileDrawerOpen = false"
      class="fixed inset-0 bg-[#0F172A]/70 z-40 lg:hidden"
    ></div>

    <!-- Left Sidebar -->
    <aside
      id="admin-mobile-menu"
      ref="drawerPanelRef"
      :role="isDesktop ? undefined : 'dialog'"
      :aria-modal="mobileDrawerOpen ? true : undefined"
      :aria-label="t('admin.adminNavAria')"
      :inert="!mobileDrawerOpen && !isDesktop"
      tabindex="-1"
      :class="[
        'fixed lg:sticky top-0 left-0 z-50 h-[100dvh] lg:h-screen w-72 max-w-[calc(100vw-2rem)] lg:w-64 bg-[var(--bg-surface)] border-r-[3px] border-[var(--border-main)] flex flex-col justify-between transition-transform duration-200 flex-shrink-0 focus:outline-none',
        mobileDrawerOpen ? 'translate-x-0 visible' : '-translate-x-full invisible lg:visible lg:translate-x-0'
      ]"
    >
      <div class="overflow-y-auto overscroll-contain flex-1 min-h-0">
        <!-- Brand Logo -->
        <div class="p-4 border-b-[3px] border-[var(--border-main)] bg-[#6C9CE6] text-[#0F172A] flex items-center justify-between gap-2">
          <NuxtLink to="/admin" class="block">
            <span class="font-display text-lg uppercase tracking-tight block leading-none">
              CRAYON//ADMIN
            </span>
            <span class="font-mono text-[10px] font-bold uppercase tracking-wider block mt-1">
              {{ t('admin.portalBrand') }}
            </span>
          </NuxtLink>
          <button
            type="button"
            @click="mobileDrawerOpen = false"
            class="lg:hidden w-11 h-11 shrink-0 bg-[#6C9CE6] border-2 border-[#0F172A] font-bold text-xs flex items-center justify-center"
            :aria-label="t('admin.closeSidebar')"
          >
            ✕
          </button>
        </div>

        <!-- Navigation Groups -->
        <nav class="p-3.5 space-y-5 text-xs">
          <!-- Group 1: ANALYTICS -->
          <div>
            <div class="px-2 pb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
              {{ t('admin.analytics') }}
            </div>
            <NuxtLink
              to="/admin"
              @click="mobileDrawerOpen = false"
              :class="[
                'flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all',
                route.path === '/admin'
                  ? 'bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span>{{ t('admin.overview') }}</span>
              <span class="font-mono text-[10px]">01</span>
            </NuxtLink>
          </div>

          <!-- Group 2: STORE MANAGEMENT -->
          <div class="space-y-1.5">
            <div class="px-2 pb-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
              {{ t('admin.storeManagement') }}
            </div>

            <NuxtLink
              to="/admin/transaksi"
              @click="mobileDrawerOpen = false"
              :class="[
                'flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all',
                route.path.startsWith('/admin/transaksi')
                  ? 'bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span>{{ t('admin.navOrders') }}</span>
              <span
                v-if="pendingCount > 0"
                class="font-mono text-[10px] font-bold bg-[#FDA4AF] text-[#0F172A] border border-[#0F172A] px-1.5 py-0.5 leading-none"
              >
                {{ pendingCount }}
              </span>
            </NuxtLink>

            <NuxtLink
              to="/admin/product"
              @click="mobileDrawerOpen = false"
              :class="[
                'flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all',
                route.path.startsWith('/admin/product')
                  ? 'bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span>{{ t('admin.merchCatalog') }}</span>
              <span class="font-mono text-[10px]">SKU</span>
            </NuxtLink>

            <NuxtLink
              to="/admin/kategori"
              @click="mobileDrawerOpen = false"
              :class="[
                'flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all',
                route.path.startsWith('/admin/kategori')
                  ? 'bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span>{{ t('admin.categories') }}</span>
              <span class="font-mono text-[10px]">TAG</span>
            </NuxtLink>

            <NuxtLink
              to="/admin/user"
              @click="mobileDrawerOpen = false"
              :class="[
                'flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all',
                route.path.startsWith('/admin/user')
                  ? 'bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]'
                  : 'border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]'
              ]"
            >
              <span>{{ t('admin.crewFans') }}</span>
              <span class="font-mono text-[10px]">USR</span>
            </NuxtLink>

          </div>
        </nav>
      </div>

      <!-- Footer Sidebar -->
      <div class="p-3.5 shrink-0 border-t-[3px] border-[var(--border-main)] bg-[var(--bg-muted)] space-y-2.5 text-xs">
        <div class="bg-[var(--bg-surface)] border-2 border-[var(--border-main)] p-2.5">
          <span class="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)] block">{{ t('admin.loggedInAs') }}</span>
          <span class="font-mono text-[11px] font-bold truncate block">
            {{ authStore.user?.email || "admin@crayoncase.id" }}
          </span>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <ThemeToggle class="w-full" />
          <LanguageToggle class="w-full" />
        </div>

        <div class="grid grid-cols-2 gap-2">
          <NuxtLink
            to="/"
            class="nb-btn-yellow py-2 text-center text-[11px]"
          >
            {{ t('admin.viewStore') }}
          </NuxtLink>
          <button
            type="button"
            @click="authStore.logout()"
            class="nb-btn-pink py-2 text-[11px]"
          >
            {{ t('admin.signOut') }}
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Top Bar -->
      <header class="sticky top-0 z-30 bg-[var(--bg-surface)] border-b-[3px] border-[var(--border-main)] px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex min-w-0 flex-wrap items-center gap-3">
          <button
            type="button"
            ref="drawerTriggerRef"
            @click="mobileDrawerOpen = true"
            class="lg:hidden nb-btn-white min-h-11 px-2.5 py-1.5 text-xs"
            aria-controls="admin-mobile-menu"
            :aria-expanded="mobileDrawerOpen"
          >
            {{ t('admin.adminMenu') }}
          </button>
          <div class="min-w-0">
            <h1 class="font-display text-lg sm:text-xl uppercase tracking-tight leading-tight lg:leading-none break-words">
              {{ pageTitle }}
            </h1>
            <p class="font-mono text-[10px] font-bold text-[var(--text-muted)] uppercase mt-1">
              {{ t('admin.portalTagline') }}
            </p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <span class="hidden sm:inline-block font-mono text-[11px] font-bold bg-[var(--bg-muted)] border-2 border-[var(--border-main)] px-3 py-1.5">
            {{ t('admin.last30Days') }}
          </span>
          <NuxtLink
            to="/admin/product"
            class="nb-btn-yellow px-4 py-2 text-xs"
          >
            {{ t('admin.newMerch') }}
          </NuxtLink>
        </div>
      </header>

      <main class="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import ThemeToggle from "~/components/ThemeToggle.vue";
import LanguageToggle from "~/components/LanguageToggle.vue";

const route = useRoute();
const authStore = useAuthStore();
const { apiFetch } = useApi();
const { t } = useLocale();
const { initTheme } = useTheme();

const {
  isOpen: mobileDrawerOpen,
  isDesktop,
  triggerRef: drawerTriggerRef,
  panelRef: drawerPanelRef,
} = useMobileDrawer(1024);
const pendingCount = ref(0);

const pageTitle = computed(() => {
  if (route.path.startsWith("/admin/transaksi")) return t("admin.pageOrders");
  if (route.path.startsWith("/admin/product")) return t("admin.pageProduct");
  if (route.path.startsWith("/admin/kategori")) return t("admin.pageCategory");
  if (route.path.startsWith("/admin/user")) return t("admin.pageUser");
  return t("admin.pageOverview");
});

onMounted(async () => {
  initTheme();
  if (authStore.isAuthenticated && authStore.isAdmin) {
    try {
      const res: any = await apiFetch("/admin/transactions?status=pending");
      pendingCount.value = Array.isArray(res?.data) ? res.data.length : 0;
    } catch {
      // ignore badge fetch errors
    }
  }
});
</script>
