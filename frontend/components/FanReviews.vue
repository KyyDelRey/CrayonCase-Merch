<template>
  <div class="fan-reviews space-y-5" aria-live="polite">
    <form v-if="auth.isAuthenticated && canReview && !loading && !loadError" class="fan-review-card space-y-4" @submit.prevent="submitReview">
      <h2 class="font-display text-sm uppercase">{{ t('reviews.shareThoughts') }}</h2>
      <fieldset :disabled="posting">
        <legend class="font-mono font-bold mb-2">{{ t('reviews.yourRating') }} <span class="text-[var(--text-muted)]">{{ t('reviews.required') }}</span></legend>
        <div class="flex flex-wrap gap-2" role="radiogroup" :aria-label="t('reviews.ratingGroupAria')">
          <label v-for="star in 5" :key="star" class="relative cursor-pointer">
            <input v-model="rating" type="radio" name="review-rating" :value="star" :aria-label="`${star} ${star === 1 ? t('reviews.star') : t('reviews.stars')}`" required class="peer sr-only" />
            <span :class="['fan-rating-star flex w-10 h-10 items-center justify-center text-2xl border-2 shadow-[2px_2px_0px_var(--shadow-btn)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4', rating >= star ? 'is-selected' : '']" aria-hidden="true">★</span>
          </label>
        </div>
      </fieldset>
      <div>
        <label :for="`review-comment-${productId}`" class="block mb-2 font-mono font-bold">{{ t('reviews.yourReview') }}</label>
        <textarea :id="`review-comment-${productId}`" v-model="comment" required :disabled="posting" rows="4" class="fan-review-input w-full min-w-0 border-2 p-3 text-sm focus:outline focus:outline-2 focus:outline-[#6C9CE6] disabled:opacity-60" :placeholder="t('reviews.placeholder')"></textarea>
      </div>
      <button type="submit" :disabled="posting || !rating || !comment.trim() || loading || !!loadError" class="fan-review-submit bg-[#6C9CE6] text-[#0F172A] border-2 px-4 py-3 font-bold shadow-[3px_3px_0px_var(--shadow-btn)] disabled:opacity-50 disabled:cursor-not-allowed">{{ posting ? t('reviews.posting') : t('reviews.postReview') }}</button>
    </form>
    <p v-else-if="auth.isAuthenticated && hasReviewed" class="fan-review-card font-bold">{{ t('reviews.alreadyReviewed') }}</p>
    <div v-else-if="!loading && !loadError" class="fan-review-card flex flex-wrap items-center justify-between gap-4">
      <p class="font-bold">{{ t('reviews.onlyVerified') }}</p>
      <NuxtLink :to="auth.isAuthenticated ? '/orders' : '/login'" class="fan-review-submit bg-[#6C9CE6] text-[#0F172A] border-2 px-4 py-3 font-bold shadow-[3px_3px_0px_var(--shadow-btn)]">{{ t('reviews.checkOrders') }}</NuxtLink>
    </div>

    <p v-if="actionError" role="alert" class="fan-review-card font-bold">{{ actionError }}</p>
    <p v-if="loading" class="font-mono font-bold">{{ t('reviews.loading') }}</p>
    <div v-else-if="loadError" role="alert" class="fan-review-card space-y-3">
      <p>{{ loadError }}</p>
      <button type="button" class="nb-btn-white px-3 py-2" @click="loadReviews">{{ t('reviews.tryAgain') }}</button>
    </div>
    <p v-else-if="!reviews.length" class="fan-review-card font-mono font-bold">{{ t('reviews.noReviews') }}</p>
    <article v-for="review in reviews" :key="review.id" class="fan-review-card space-y-3">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="flex min-w-0 items-center gap-3">
          <div class="fan-review-avatar w-10 h-10 shrink-0 bg-[#6C9CE6] text-[#0F172A] border-2 flex items-center justify-center font-mono font-bold text-lg" aria-hidden="true">{{ Array.from(review.user.name.trim())[0]?.toUpperCase() || '?' }}</div>
          <div class="min-w-0 space-y-1">
            <strong class="block uppercase break-words">{{ review.user.name }}</strong>
            <time :datetime="review.created_at" class="block font-mono text-[10px] text-[var(--text-muted)]">{{ formatDate(review.created_at) }}</time>
            <span v-if="review.verified_buyer" class="fan-review-verified inline-block bg-[#86EFAC] text-[#0F172A] border-2 px-1.5 py-0.5 font-mono text-[9px] font-bold">{{ t('reviews.verifiedBuyer') }}</span>
          </div>
        </div>
        <span class="fan-review-score bg-[#FACC15] text-[#0F172A] border-2 px-2.5 py-0.5 font-mono font-bold shadow-[2px_2px_0px_var(--shadow-btn)]" :aria-label="t('reviews.ratingAria', { rating: review.rating })">★ {{ review.rating.toFixed(1) }}</span>
      </div>
      <p class="text-sm whitespace-pre-wrap break-words">{{ review.comment }}</p>
      <button v-if="auth.isAuthenticated && (review.user_id === auth.user?.id || auth.isAdmin)" type="button" :disabled="deleting !== null" :aria-label="t('reviews.deleteByAria', { name: review.user.name })" class="font-mono text-[10px] font-bold underline underline-offset-4 disabled:opacity-50" @click="deleteReview(review.id)">{{ deleting === review.id ? t('reviews.deleting') : t('reviews.deleteReview') }}</button>
    </article>
  </div>
</template>

<script setup lang="ts">
interface FanReview {
  id: number;
  user_id: number;
  user: { id: number; name: string };
  rating: number;
  comment: string;
  created_at: string;
  verified_buyer: boolean;
}
interface ReviewsResponse { data: FanReview[]; average_rating: number; total_reviews: number; can_review: boolean; has_reviewed: boolean }
const props = defineProps<{ productId: number }>();
const emit = defineEmits<{ summary: [summary: { average_rating: number; total_reviews: number }] }>();
const auth = useAuthStore();
const api = useApi();
const { showToast } = useToast();
const { t, dateLocale, translateError } = useLocale();
const reviews = ref<FanReview[]>([]);
const rating = ref(0);
const comment = ref('');
const loading = ref(true);
const posting = ref(false);
const deleting = ref<number | null>(null);
const loadErrorKey = ref('');
const errorSource = ref('');
const errorFallbackKey = ref('reviews.postError');
const hasActionError = ref(false);
const loadError = computed(() => (loadErrorKey.value ? t(loadErrorKey.value) : ''));
const actionError = computed(() =>
  hasActionError.value
    ? translateError(errorSource.value, errorFallbackKey.value)
    : '',
);
const canReview = ref(false);
const hasReviewed = ref(false);
const formatDate = (value: string) => new Intl.DateTimeFormat(dateLocale.value, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(value));
const loadReviews = async () => {
  loading.value = true;
  loadErrorKey.value = '';
  try {
    const res = await api.get<ReviewsResponse>(`/products/${props.productId}/reviews`);
    reviews.value = res.data;
    canReview.value = res.can_review;
    hasReviewed.value = res.has_reviewed;
    emit('summary', res);
  } catch {
    loadErrorKey.value = 'reviews.loadError';
  } finally { loading.value = false; }
};
const submitReview = async () => {
  if (posting.value || !canReview.value || !rating.value || !comment.value.trim()) return;
  posting.value = true;
  errorSource.value = '';
  hasActionError.value = false;
  try {
    await api.post(`/products/${props.productId}/reviews`, { rating: rating.value, comment: comment.value.trim() });
    rating.value = 0;
    comment.value = '';
    showToast(t('reviews.toastPosted'), 'success');
    await loadReviews();
  } catch (err: any) {
    errorFallbackKey.value = 'reviews.postError';
    errorSource.value = err?.data?.error || '';
    hasActionError.value = true;
    if ([403, 409].includes(err.statusCode || err.status)) await loadReviews();
  } finally { posting.value = false; }
};
const deleteReview = async (id: number) => {
  if (deleting.value !== null) return;
  deleting.value = id;
  errorSource.value = '';
  hasActionError.value = false;
  try {
    await api.delete(`/reviews/${id}`);
    showToast(t('reviews.toastDeleted'), 'success');
    await loadReviews();
  } catch (err: any) {
    errorFallbackKey.value = 'reviews.deleteError';
    errorSource.value = err?.data?.error || '';
    hasActionError.value = true;
  } finally { deleting.value = null; }
};
onMounted(loadReviews);
watch(() => auth.user?.id, loadReviews);
</script>

<style scoped>
.fan-reviews { --review-border: #0F172A; }
:global(html.dark .fan-reviews),
:global([data-theme="dark"] .fan-reviews) { --review-border: #FFFFFF; }
.fan-review-card {
  background: var(--bg-surface);
  color: var(--text-main);
  border: 2px solid var(--review-border);
  box-shadow: 3px 3px 0 var(--shadow-btn);
  padding: 1rem;
}
.fan-review-input { background: var(--bg-surface); color: var(--text-main); }
.fan-review-input, .fan-review-submit, .fan-review-avatar,
.fan-review-score, .fan-review-verified, .fan-rating-star { border-color: var(--review-border); border-radius: 0; }
.fan-rating-star { background: var(--bg-muted); color: var(--text-muted); }
.fan-rating-star.is-selected { background: #FACC15; color: #0F172A; }
</style>
