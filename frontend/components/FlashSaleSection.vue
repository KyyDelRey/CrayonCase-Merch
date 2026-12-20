<template>
  <section v-if="products.length > 0" class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 my-8">
    <div class="nb-card overflow-hidden p-3 sm:p-6 bg-[var(--bg-muted)]">
      <!-- Section Header with Countdown Timer -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-5 border-b-[3px] border-[var(--border-main)] gap-4">
        <div class="flex flex-wrap items-center gap-3">
          <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] -rotate-2">{{ t('flashSale.badge') }}</span>
          <h2 class="font-display text-lg sm:text-xl text-[var(--text-main)] tracking-tight uppercase">
            {{ t('flashSale.title') }}
          </h2>
        </div>

        <!-- Countdown Timer -->
        <div class="flex items-center gap-2">
          <span class="font-mono text-xs text-[var(--text-main)] font-bold mr-1 hidden sm:inline uppercase">
            {{ t('flashSale.endsIn') }}
          </span>
          <div class="flex items-center gap-1.5 font-mono text-xs font-bold">
            <div class="bg-[var(--text-main)] text-[var(--bg-canvas)] border-2 border-[var(--border-main)] px-2.5 py-1 text-center min-w-[38px]">
              <span class="block leading-none text-sm">{{ days }}</span>
              <span class="block text-[9px] uppercase">{{ t('flashSale.days') }}</span>
            </div>
            <span class="font-bold text-[var(--text-main)]">:</span>
            <div class="bg-[var(--text-main)] text-[var(--bg-canvas)] border-2 border-[var(--border-main)] px-2.5 py-1 text-center min-w-[38px]">
              <span class="block leading-none text-sm">{{ hours }}</span>
              <span class="block text-[9px] uppercase">{{ t('flashSale.hours') }}</span>
            </div>
            <span class="font-bold text-[var(--text-main)]">:</span>
            <div class="bg-[var(--text-main)] text-[var(--bg-canvas)] border-2 border-[var(--border-main)] px-2.5 py-1 text-center min-w-[38px]">
              <span class="block leading-none text-sm">{{ minutes }}</span>
              <span class="block text-[9px] uppercase">{{ t('flashSale.minutes') }}</span>
            </div>
            <span class="font-bold text-[var(--text-main)]">:</span>
            <div class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] px-2.5 py-1 text-center min-w-[38px]">
              <span class="block leading-none text-sm">{{ seconds }}</span>
              <span class="block text-[9px] uppercase">{{ t('flashSale.seconds') }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Deals Grid -->
      <div class="merch-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
        <ProductCard
          v-for="item in products.slice(0, 6)"
          :key="item.id"
          :product="item"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProductItem } from "./ProductCard.vue";

defineProps<{
  products: ProductItem[];
}>();

const { t } = useLocale();

const days = ref("02");
const hours = ref("14");
const minutes = ref("35");
const seconds = ref("48");

let timer: any = null;

onMounted(() => {
  let totalSeconds = 2 * 86400 + 14 * 3600 + 35 * 60 + 48;
  timer = setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      const d = Math.floor(totalSeconds / 86400);
      const h = Math.floor((totalSeconds % 86400) / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = totalSeconds % 60;
      days.value = String(d).padStart(2, "0");
      hours.value = String(h).padStart(2, "0");
      minutes.value = String(m).padStart(2, "0");
      seconds.value = String(s).padStart(2, "0");
    }
  }, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>
