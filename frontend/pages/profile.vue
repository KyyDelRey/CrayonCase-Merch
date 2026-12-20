<template>
  <div class="bg-halftone py-12 px-4 flex items-center justify-center">
    <div v-if="!authStore.isAuthenticated" class="nb-card p-5 sm:p-10 max-w-md w-full text-center space-y-4">
      <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">{{ t('common.authRequired') }}</span>
      <h1 class="font-display text-2xl uppercase">{{ t('auth.profile.title') }}</h1>
      <p class="text-xs text-[var(--text-muted)]">
        {{ t('auth.profile.desc') }}
      </p>
      <NuxtLink to="/login" class="nb-btn-yellow inline-block px-8 py-3 text-xs">
        {{ t('auth.heroSignIn') }}
      </NuxtLink>
    </div>

    <div v-else class="nb-card w-full max-w-lg overflow-hidden">
      <!-- Header Banner -->
      <div class="bg-[#7DD3FC] text-[#0F172A] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <div class="flex min-w-0 items-center gap-3 sm:gap-4">
          <div class="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-[#6C9CE6] border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)] flex items-center justify-center font-display text-2xl">
            {{ authStore.user?.name?.charAt(0).toUpperCase() || "K" }}
          </div>
          <div class="min-w-0 [overflow-wrap:anywhere]">
            <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-1">
              {{ authStore.isAdmin ? t('auth.profile.staff') : t('auth.profile.crew') }}
            </span>
            <h1 class="font-display text-xl uppercase leading-tight">
              {{ authStore.user?.name }}
            </h1>
          </div>
        </div>
        <span class="font-mono text-xs font-bold bg-[#0F172A] text-[#6C9CE6] px-2.5 py-1">
          ID #{{ authStore.user?.id }}
        </span>
      </div>

      <!-- Profile Details -->
      <div class="p-4 sm:p-6 space-y-4 text-xs [overflow-wrap:anywhere]">
        <div class="grid grid-cols-1 gap-3 font-mono">
          <div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3">
            <span class="text-[10px] font-bold uppercase text-[var(--text-muted)] block">{{ t('auth.profile.email') }}</span>
            <span class="font-bold text-sm">{{ authStore.user?.email }}</span>
          </div>
          <div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3">
            <span class="text-[10px] font-bold uppercase text-[var(--text-muted)] block">{{ t('auth.profile.phone') }}</span>
            <span class="font-bold text-sm">{{ authStore.user?.phone || "-" }}</span>
          </div>
          <div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3">
            <span class="text-[10px] font-bold uppercase text-[var(--text-muted)] block">{{ t('auth.profile.address') }}</span>
            <span class="font-bold text-sm">{{ authStore.user?.address || "-" }}</span>
          </div>
        </div>

        <!-- Quick Navigation -->
        <div class="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
          <NuxtLink to="/orders" class="nb-btn-yellow py-2.5 text-center text-xs">
            {{ t('auth.profile.myOrders') }}
          </NuxtLink>
          <NuxtLink to="/wishlist" class="nb-btn-cyan py-2.5 text-center text-xs">
            {{ t('auth.profile.wishlistCount', { count: wishlistStore.totalCount }) }}
          </NuxtLink>
          <NuxtLink to="/cart" class="nb-btn-white py-2.5 text-center text-xs min-[360px]:col-span-2 sm:col-span-1">
            {{ t('auth.profile.bagCount', { count: cartStore.totalCount }) }}
          </NuxtLink>
        </div>

        <div v-if="authStore.isAdmin" class="pt-2">
          <NuxtLink to="/admin" class="nb-btn-pink w-full py-2.5 text-center block text-xs">
            {{ t('auth.profile.openAdmin') }}
          </NuxtLink>
        </div>

        <div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 flex justify-end">
          <button
            type="button"
            @click="handleLogout"
            class="nb-btn-white px-5 py-2 text-xs hover:!bg-[#FDA4AF] hover:!text-[#0F172A]"
          >
            {{ t('auth.profile.signOut') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useCartStore } from "~/stores/cart";
import { useWishlistStore } from "~/stores/wishlist";
import { useLocale } from "~/composables/useLocale";

const authStore = useAuthStore();
const cartStore = useCartStore();
const wishlistStore = useWishlistStore();
const { t } = useLocale();

onMounted(async () => {
  if (authStore.token) {
    await authStore.fetchMe();
  }
});

const handleLogout = () => {
  cartStore.clearCart();
  authStore.logout();
};
</script>
