<template>
  <footer
    class="mt-16 border-t-[3px] bg-[#0F172A] text-[#F1F5F9]" style="border-color: var(--border-main);"
  >
    <!-- Pre-Footer Newsletter Band -->
    <div
      class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] py-8"
      style="border-color: var(--border-main);"
    >
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
      >
        <div class="md:col-span-5 min-w-0">
          <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-2"
            >{{ t('footer.dispatch') }}</span
          >
          <h4 class="font-display text-xl sm:text-2xl uppercase tracking-tight">
            {{ t('footer.neverMiss') }}
          </h4>
          <p class="text-xs font-bold mt-1">
            {{ t('footer.subscribeDesc') }}
          </p>
        </div>

        <div class="md:col-span-7 min-w-0">
          <form
            @submit.prevent="handleSubscribe"
            class="flex flex-col sm:flex-row gap-3"
          >
            <input
              v-model="newsletterEmail"
              type="email"
              :placeholder="t('footer.emailPlaceholder')"
              required
              class="nb-input flex-1"
            />
            <button
              type="submit"
              class="nb-btn-yellow px-6 py-3 text-xs whitespace-nowrap"
            >
              {{ t('footer.joinList') }}
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Main Footer Columns -->
    <div
      class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 text-xs [&>div]:min-w-0"
    >
      <!-- Brand Info -->
      <div class="col-span-2 md:col-span-1 space-y-3">
        <div
          class="inline-block bg-[#6C9CE6] text-[#0F172A] border-2 border-white px-2.5 py-1 font-display text-lg uppercase"
        >
          CRAYON//CASE
        </div>
        <p class="text-neutral-300 leading-relaxed font-medium">
          {{ t('footer.brandDesc') }}
        </p>
        <div
          class="font-mono text-[11px] bg-[#141C27] border-2 border-[#7DD3FC] p-3 text-[#7DD3FC]"
        >
          <a href="mailto:hello@crayoncase.id">hello@crayoncase.id</a>
        </div>
      </div>

      <!-- Shop -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4"
        >
          {{ t('footer.merchCatalog') }}
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li><NuxtLink to="/shop" class="hover:text-[#6C9CE6] transition-colors">{{ t('nav.merchShop') }}</NuxtLink></li>
          <li>
            <NuxtLink
              to="/products"
              class="hover:text-[#6C9CE6] transition-colors"
              >{{ t('footer.allOfficialMerch') }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?sort=latest"
              class="hover:text-[#6C9CE6] transition-colors"
              >{{ t('footer.latestDrops') }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?sort=popular"
              class="hover:text-[#6C9CE6] transition-colors"
              >{{ t('footer.fanFavorites') }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/wishlist"
              class="hover:text-[#6C9CE6] transition-colors"
              >{{ t('footer.savedWishlist') }}</NuxtLink
            >
          </li>
        </ul>
      </div>

      <!-- Account -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4"
        >
          {{ t('footer.fanAccount') }}
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li>
            <NuxtLink
              to="/profile"
              class="hover:text-[#6C9CE6] transition-colors"
              >{{ t('footer.crewProfile') }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink to="/cart" class="hover:text-[#6C9CE6] transition-colors"
              >{{ t('footer.shoppingBag') }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/checkout"
              class="hover:text-[#6C9CE6] transition-colors"
              >{{ t('footer.checkout') }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/orders"
              class="hover:text-[#6C9CE6] transition-colors"
              >{{ t('footer.orderManifest') }}</NuxtLink
            >
          </li>
        </ul>
      </div>

      <!-- Portal & Info -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#7DD3FC] mb-4"
        >
          {{ t('footer.crayonCase') }}
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li><NuxtLink to="/" class="hover:text-[#7DD3FC]">{{ t('footer.bandHome') }}</NuxtLink></li>
          <li><NuxtLink to="/#music" class="hover:text-[#7DD3FC]">{{ t('footer.musicReleases') }}</NuxtLink></li>
          <li><NuxtLink to="/#tour" class="hover:text-[#7DD3FC]">{{ t('footer.tour') }}</NuxtLink></li>
          <li>
            <NuxtLink to="/login" class="hover:text-[#7DD3FC] transition-colors"
              >{{ t('footer.signIn') }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/register"
              class="hover:text-[#7DD3FC] transition-colors"
              >{{ t('footer.joinFanClub') }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/admin"
              class="text-[#6C9CE6] hover:underline font-bold"
              >{{ t('footer.adminPortal') }}</NuxtLink
            >
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t-2 py-5" style="border-color: #333;">
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono"
      >
        <p class="text-neutral-400">
          © 2026 <strong class="text-[#6C9CE6]">CRAYON CASE</strong>.
          {{ t('footer.rights') }}
        </p>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold"
            >{{ t('footer.tagApparel') }}</span
          >
          <span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold"
            >{{ t('footer.tagPhysical') }}</span
          >
          <span class="bg-[#7DD3FC] text-[#0F172A] px-2 py-0.5 font-bold"
            >{{ t('footer.tagArt') }}</span
          >
          <span class="bg-[#FDA4AF] text-[#0F172A] px-2 py-0.5 font-bold"
            >{{ t('footer.tagMusic') }}</span
          >
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useToast } from "~/composables/useToast";

const { showToast } = useToast();
const { t } = useLocale();
const newsletterEmail = ref("");

const handleSubscribe = () => {
  if (newsletterEmail.value) {
    showToast(t("footer.toastSubscribed"), "success");
    newsletterEmail.value = "";
  }
};
</script>
