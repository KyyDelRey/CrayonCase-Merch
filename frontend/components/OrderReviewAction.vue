<template>
  <div v-if="status === 'completed'" class="mt-2">
    <span v-if="item.is_reviewed" class="inline-block bg-[#FACC15] text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] px-2.5 py-1 font-mono text-[10px] font-bold">{{ t('reviews.reviewed', { rating: Number(item.review_rating).toFixed(1) }) }}</span>
    <button v-else-if="item.is_reviewed === false" type="button" class="bg-[#FACC15] text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] px-3 py-2 font-mono text-[10px] font-bold" @click="emit('write')">{{ t('reviews.writeReview') }}</button>
  </div>
</template>

<script setup lang="ts">
defineProps<{ status: string; item: { is_reviewed: boolean; review_rating?: number } }>();
const emit = defineEmits<{ write: [] }>();
const { t } = useLocale();
</script>
