<template>
  <section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 my-8">
    <div class="nb-card p-4 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b-[3px] border-[var(--border-main)]">
        <div class="flex items-center gap-3">
          <span class="w-4 h-7 shrink-0 bg-[#7DD3FC] border-2 border-[var(--border-main)] inline-block"></span>
          <h2 class="font-display text-lg sm:text-xl text-[var(--text-main)] tracking-tight uppercase">
            {{ t('categoryGrid.browseByCategory') }}
          </h2>
        </div>
        <NuxtLink
          to="/products"
          class="nb-btn-white px-4 py-1.5 text-xs flex items-center gap-1"
        >
          <span>{{ t('categoryGrid.allDrops') }}</span>
          <span>→</span>
        </NuxtLink>
      </div>

      <!-- Categories Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3 sm:gap-4">
        <NuxtLink
          v-for="cat in categories"
          :key="cat.id"
          :to="`/products?category_id=${cat.id}`"
          class="min-w-0 flex flex-col items-center text-center p-2 sm:p-3 bg-[var(--bg-muted)] text-[var(--text-main)] border-2 sm:border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-card)] hover:bg-[#7DD3FC] hover:text-[#0F172A] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[5px_5px_0px_var(--shadow-hover)] transition-all group cursor-pointer"
        >
          <div class="w-14 h-14 bg-[var(--bg-surface)] border-2 border-[var(--border-main)] overflow-hidden mb-2.5 flex items-center justify-center p-1">
            <img
              :src="cat.icon_url || '/images/merch/blackshirt-front.jpg'"
              :alt="cat.name"
              class="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <span class="max-w-full break-words text-xs font-bold uppercase line-clamp-2 leading-tight">
            {{ cat.name }}
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  icon_url: string;
  description?: string;
}

defineProps<{
  categories: CategoryItem[];
}>();

const { t } = useLocale();
</script>
