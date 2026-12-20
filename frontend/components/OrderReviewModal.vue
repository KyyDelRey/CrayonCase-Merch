<template>
  <dialog ref="dialog" aria-labelledby="order-review-title" class="order-review-modal nb-modal-panel w-[calc(100%_-_2rem)] max-w-lg m-auto p-4 sm:p-6 space-y-5" @cancel="cancel" @click="backdropClick" @close="emit('close')">
    <div class="flex items-center justify-between gap-3">
      <h2 id="order-review-title" class="font-display text-lg uppercase">{{ t('reviews.writeTitle') }}</h2>
      <button type="button" :disabled="posting" :aria-label="t('reviews.closeAria')" class="border-2 border-[var(--review-border)] w-10 h-10 shrink-0 font-bold disabled:opacity-50" @click="close">✕</button>
    </div>
    <div class="flex items-center gap-3 min-w-0">
      <img :src="item.product?.image_url || '/images/merch/blackshirt-front.jpg'" :alt="item.product_name" class="w-16 h-16 shrink-0 object-cover border-2 border-[var(--review-border)]" />
      <p class="font-bold text-sm break-words min-w-0">{{ item.product_name }}</p>
    </div>
    <form class="space-y-4 text-xs" @submit.prevent="submit">
      <fieldset :disabled="posting">
        <legend class="font-mono font-bold mb-2">{{ t('reviews.yourRating') }}</legend>
        <div class="flex gap-2" role="radiogroup" :aria-label="t('reviews.ratingGroupAria')">
          <label v-for="star in 5" :key="star" class="relative cursor-pointer">
            <input v-model="rating" type="radio" name="order-review-rating" :value="star" :aria-label="`${star} ${star === 1 ? t('reviews.star') : t('reviews.stars')}`" required class="peer sr-only" />
            <span :class="['flex items-center justify-center w-10 h-10 border-2 border-[var(--review-border)] text-2xl shadow-[2px_2px_0px_var(--shadow-btn)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4', rating >= star ? 'bg-[#FACC15] text-[#0F172A]' : 'bg-[var(--bg-muted)] text-[var(--text-muted)]']" aria-hidden="true">★</span>
          </label>
        </div>
      </fieldset>
      <div>
        <label for="order-review-comment" class="block font-mono font-bold mb-2">{{ t('reviews.yourReview') }}</label>
        <textarea id="order-review-comment" v-model="comment" required :disabled="posting" rows="4" class="w-full min-w-0 bg-[var(--bg-surface)] text-[var(--text-main)] border-2 border-[var(--review-border)] p-3 text-sm focus:outline focus:outline-2 focus:outline-[#6C9CE6] disabled:opacity-60" :placeholder="t('reviews.modalPlaceholder')"></textarea>
      </div>
      <p v-if="error" role="alert" class="border-2 border-[var(--review-border)] p-3 font-bold">{{ error }}</p>
      <button type="submit" :disabled="posting || !rating || !comment.trim()" class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--review-border)] shadow-[3px_3px_0px_var(--shadow-btn)] px-4 py-3 font-bold disabled:opacity-50 disabled:cursor-not-allowed">{{ posting ? t('reviews.submitting') : t('reviews.submit') }}</button>
    </form>
  </dialog>
</template>

<script setup lang="ts">
const props = defineProps<{ item: { product_id: number; product_name: string; product?: { image_url: string } } }>();
const emit = defineEmits<{ close: []; posted: [review: { product_id: number; rating: number }]; refresh: [] }>();
const api = useApi();
const { showToast } = useToast();
const { t, translateError } = useLocale();
const dialog = ref<HTMLDialogElement | null>(null);
const rating = ref(0);
const comment = ref('');
const errorSource = ref('');
const hasError = ref(false);
const error = computed(() =>
  hasError.value ? translateError(errorSource.value, 'reviews.submitError') : '',
);
const posting = ref(false);
let previousOverflow = '';
const close = () => { if (!posting.value) dialog.value?.close(); };
const cancel = (event: Event) => { if (posting.value) event.preventDefault(); };
const backdropClick = (event: MouseEvent) => {
  if (event.target !== dialog.value) return;
  const rect = dialog.value!.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
};
const submit = async () => {
  if (posting.value || !rating.value || !comment.value.trim()) return;
  posting.value = true;
  errorSource.value = '';
  hasError.value = false;
  try {
    const res = await api.post<{ data: { product_id: number; rating: number } }>(`/products/${props.item.product_id}/reviews`, { rating: rating.value, comment: comment.value.trim() });
    showToast(t('reviews.postedToast'), 'success');
    emit('posted', res.data);
    dialog.value?.close();
  } catch (err: any) {
    errorSource.value = err?.data?.error || '';
    hasError.value = true;
    if ([403, 409].includes(err.statusCode || err.status)) emit('refresh');
  } finally { posting.value = false; }
};
onMounted(() => {
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  dialog.value?.showModal();
});
onBeforeUnmount(() => { document.body.style.overflow = previousOverflow; });
</script>

<style scoped>
.order-review-modal {
  --review-border: #0F172A;
  background: var(--bg-surface);
  color: var(--text-main);
  border: 2px solid var(--review-border);
  border-radius: 0;
  box-shadow: 5px 5px 0 var(--shadow-btn);
  max-height: calc(100dvh - 2rem);
}
:global(html.dark .order-review-modal),
:global([data-theme="dark"] .order-review-modal) { --review-border: #FFFFFF; }
.order-review-modal::backdrop { background: rgb(15 23 42 / 75%); }
</style>
