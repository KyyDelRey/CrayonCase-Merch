import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { defineComponent, computed, ref, watch, mergeProps, withCtx, unref, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseEqual } from 'vue/server-renderer';
import { g as useRoute, e as useApi, d as useLocale, b as useCartStore, a as useAuthStore, c as useToast, u as useHead } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { u as useFormat } from './useFormat-DezZ3Ixy.mjs';
import { u as useWishlistStore } from './wishlist-56NHPood.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'pinia';
import 'vue-router';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "FanReviews",
  __ssrInlineRender: true,
  props: {
    productId: {}
  },
  emits: ["summary"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const auth = useAuthStore();
    const api = useApi();
    useToast();
    const { t, dateLocale, translateError } = useLocale();
    const reviews = ref([]);
    const rating = ref(0);
    const comment = ref("");
    const loading = ref(true);
    const posting = ref(false);
    const deleting = ref(null);
    const loadErrorKey = ref("");
    const errorSource = ref("");
    const errorFallbackKey = ref("reviews.postError");
    const hasActionError = ref(false);
    const loadError = computed(() => loadErrorKey.value ? t(loadErrorKey.value) : "");
    const actionError = computed(
      () => hasActionError.value ? translateError(errorSource.value, errorFallbackKey.value) : ""
    );
    const canReview = ref(false);
    const hasReviewed = ref(false);
    const formatDate = (value) => new Intl.DateTimeFormat(dateLocale.value, { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
    const loadReviews = async () => {
      loading.value = true;
      loadErrorKey.value = "";
      try {
        const res = await api.get(`/products/${props.productId}/reviews`);
        reviews.value = res.data;
        canReview.value = res.can_review;
        hasReviewed.value = res.has_reviewed;
        emit("summary", res);
      } catch {
        loadErrorKey.value = "reviews.loadError";
      } finally {
        loading.value = false;
      }
    };
    watch(() => {
      var _a;
      return (_a = auth.user) == null ? void 0 : _a.id;
    }, loadReviews);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "fan-reviews space-y-5",
        "aria-live": "polite"
      }, _attrs))} data-v-05e5fa35>`);
      if (unref(auth).isAuthenticated && unref(canReview) && !unref(loading) && !unref(loadError)) {
        _push(`<form class="fan-review-card space-y-4" data-v-05e5fa35><h2 class="font-display text-sm uppercase" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.shareThoughts"))}</h2><fieldset${ssrIncludeBooleanAttr(unref(posting)) ? " disabled" : ""} data-v-05e5fa35><legend class="font-mono font-bold mb-2" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.yourRating"))} <span class="text-[var(--text-muted)]" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.required"))}</span></legend><div class="flex flex-wrap gap-2" role="radiogroup"${ssrRenderAttr("aria-label", unref(t)("reviews.ratingGroupAria"))} data-v-05e5fa35><!--[-->`);
        ssrRenderList(5, (star) => {
          _push(`<label class="relative cursor-pointer" data-v-05e5fa35><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(rating), star)) ? " checked" : ""} type="radio" name="review-rating"${ssrRenderAttr("value", star)}${ssrRenderAttr("aria-label", `${star} ${star === 1 ? unref(t)("reviews.star") : unref(t)("reviews.stars")}`)} required class="peer sr-only" data-v-05e5fa35><span class="${ssrRenderClass(["fan-rating-star flex w-10 h-10 items-center justify-center text-2xl border-2 shadow-[2px_2px_0px_var(--shadow-btn)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4", unref(rating) >= star ? "is-selected" : ""])}" aria-hidden="true" data-v-05e5fa35>\u2605</span></label>`);
        });
        _push(`<!--]--></div></fieldset><div data-v-05e5fa35><label${ssrRenderAttr("for", `review-comment-${__props.productId}`)} class="block mb-2 font-mono font-bold" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.yourReview"))}</label><textarea${ssrRenderAttr("id", `review-comment-${__props.productId}`)} required${ssrIncludeBooleanAttr(unref(posting)) ? " disabled" : ""} rows="4" class="fan-review-input w-full min-w-0 border-2 p-3 text-sm focus:outline focus:outline-2 focus:outline-[#6C9CE6] disabled:opacity-60"${ssrRenderAttr("placeholder", unref(t)("reviews.placeholder"))} data-v-05e5fa35>${ssrInterpolate(unref(comment))}</textarea></div><button type="submit"${ssrIncludeBooleanAttr(unref(posting) || !unref(rating) || !unref(comment).trim() || unref(loading) || !!unref(loadError)) ? " disabled" : ""} class="fan-review-submit bg-[#6C9CE6] text-[#0F172A] border-2 px-4 py-3 font-bold shadow-[3px_3px_0px_var(--shadow-btn)] disabled:opacity-50 disabled:cursor-not-allowed" data-v-05e5fa35>${ssrInterpolate(unref(posting) ? unref(t)("reviews.posting") : unref(t)("reviews.postReview"))}</button></form>`);
      } else if (unref(auth).isAuthenticated && unref(hasReviewed)) {
        _push(`<p class="fan-review-card font-bold" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.alreadyReviewed"))}</p>`);
      } else if (!unref(loading) && !unref(loadError)) {
        _push(`<div class="fan-review-card flex flex-wrap items-center justify-between gap-4" data-v-05e5fa35><p class="font-bold" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.onlyVerified"))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(auth).isAuthenticated ? "/orders" : "/login",
          class: "fan-review-submit bg-[#6C9CE6] text-[#0F172A] border-2 px-4 py-3 font-bold shadow-[3px_3px_0px_var(--shadow-btn)]"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("reviews.checkOrders"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("reviews.checkOrders")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(actionError)) {
        _push(`<p role="alert" class="fan-review-card font-bold" data-v-05e5fa35>${ssrInterpolate(unref(actionError))}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(loading)) {
        _push(`<p class="font-mono font-bold" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.loading"))}</p>`);
      } else if (unref(loadError)) {
        _push(`<div role="alert" class="fan-review-card space-y-3" data-v-05e5fa35><p data-v-05e5fa35>${ssrInterpolate(unref(loadError))}</p><button type="button" class="nb-btn-white px-3 py-2" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.tryAgain"))}</button></div>`);
      } else if (!unref(reviews).length) {
        _push(`<p class="fan-review-card font-mono font-bold" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.noReviews"))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(unref(reviews), (review) => {
        var _a, _b;
        _push(`<article class="fan-review-card space-y-3" data-v-05e5fa35><div class="flex flex-wrap items-start justify-between gap-3" data-v-05e5fa35><div class="flex min-w-0 items-center gap-3" data-v-05e5fa35><div class="fan-review-avatar w-10 h-10 shrink-0 bg-[#6C9CE6] text-[#0F172A] border-2 flex items-center justify-center font-mono font-bold text-lg" aria-hidden="true" data-v-05e5fa35>${ssrInterpolate(((_a = Array.from(review.user.name.trim())[0]) == null ? void 0 : _a.toUpperCase()) || "?")}</div><div class="min-w-0 space-y-1" data-v-05e5fa35><strong class="block uppercase break-words" data-v-05e5fa35>${ssrInterpolate(review.user.name)}</strong><time${ssrRenderAttr("datetime", review.created_at)} class="block font-mono text-[10px] text-[var(--text-muted)]" data-v-05e5fa35>${ssrInterpolate(formatDate(review.created_at))}</time>`);
        if (review.verified_buyer) {
          _push(`<span class="fan-review-verified inline-block bg-[#86EFAC] text-[#0F172A] border-2 px-1.5 py-0.5 font-mono text-[9px] font-bold" data-v-05e5fa35>${ssrInterpolate(unref(t)("reviews.verifiedBuyer"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><span class="fan-review-score bg-[#FACC15] text-[#0F172A] border-2 px-2.5 py-0.5 font-mono font-bold shadow-[2px_2px_0px_var(--shadow-btn)]"${ssrRenderAttr("aria-label", unref(t)("reviews.ratingAria", { rating: review.rating }))} data-v-05e5fa35>\u2605 ${ssrInterpolate(review.rating.toFixed(1))}</span></div><p class="text-sm whitespace-pre-wrap break-words" data-v-05e5fa35>${ssrInterpolate(review.comment)}</p>`);
        if (unref(auth).isAuthenticated && (review.user_id === ((_b = unref(auth).user) == null ? void 0 : _b.id) || unref(auth).isAdmin)) {
          _push(`<button type="button"${ssrIncludeBooleanAttr(unref(deleting) !== null) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("reviews.deleteByAria", { name: review.user.name }))} class="font-mono text-[10px] font-bold underline underline-offset-4 disabled:opacity-50" data-v-05e5fa35>${ssrInterpolate(unref(deleting) === review.id ? unref(t)("reviews.deleting") : unref(t)("reviews.deleteReview"))}</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</article>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FanReviews.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-05e5fa35"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    useRoute();
    useApi();
    const { t } = useLocale();
    const { formatRupiah, calcDiscountPercent } = useFormat();
    const cartStore = useCartStore();
    useAuthStore();
    const wishlistStore = useWishlistStore();
    useToast();
    const isWishlisted = computed(() => {
      return product.value ? wishlistStore.isInWishlist(product.value.id) : false;
    });
    const product = ref(null);
    const averageRating = computed(() => {
      var _a;
      return ((_a = product.value) == null ? void 0 : _a.average_rating) || 0;
    });
    const totalReviews = computed(() => {
      var _a;
      return ((_a = product.value) == null ? void 0 : _a.review_count) || 0;
    });
    const updateReviewSummary = (summary) => {
      if (!product.value) return;
      product.value.average_rating = summary.average_rating;
      product.value.review_count = summary.total_reviews;
    };
    useHead(() => ({ title: product.value ? `${product.value.name} // CRAYON CASE` : t("product.metaStoreTitle") }));
    const quantity = ref(1);
    const activeTab = ref("desc");
    const selectedImage = ref("");
    const sizeOptions = computed(() => {
      var _a;
      return ((_a = product.value) == null ? void 0 : _a.sizes) || [];
    });
    const selectedSize = ref("");
    watch(sizeOptions, (sizes) => {
      selectedSize.value = sizes[0] || "";
    });
    const galleryImages = computed(() => {
      if (!product.value) return [];
      return [.../* @__PURE__ */ new Set([product.value.image_url, ...product.value.images || []])].filter(Boolean);
    });
    const discountPercent = computed(() => {
      if (!product.value) return 0;
      return calcDiscountPercent(product.value.price, product.value.discount_price);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_FanReviews = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 w-full" }, _attrs))}><nav class="flex items-center flex-wrap gap-2 font-mono text-xs font-bold mb-6" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "border-2 px-2.5 py-1 hover:bg-[#6C9CE6] transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.bandHome"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.bandHome")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "underline underline-offset-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.merchShop"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.merchShop")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "border-2 px-2.5 py-1 hover:bg-[#7DD3FC] transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("product.catalogCrumb"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("product.catalogCrumb")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/products?category_id=${(_a = unref(product)) == null ? void 0 : _a.category_id}`,
        class: "bg-[#7DD3FC] border-2 px-2.5 py-1 uppercase",
        style: { "color": "#0F172A", "border-color": "var(--border-main)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2, _c2, _d2;
          if (_push2) {
            _push2(`${ssrInterpolate(((_b2 = (_a2 = unref(product)) == null ? void 0 : _a2.category) == null ? void 0 : _b2.name) || unref(t)("common.merch"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(((_d2 = (_c2 = unref(product)) == null ? void 0 : _c2.category) == null ? void 0 : _d2.name) || unref(t)("common.merch")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span><span class="min-w-0 truncate max-w-full sm:max-w-xs uppercase">${ssrInterpolate((_b = unref(product)) == null ? void 0 : _b.name)}</span></nav>`);
      if (unref(product)) {
        _push(`<div class="nb-card p-4 sm:p-6 md:p-8"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8"><div class="lg:col-span-6 min-w-0 flex flex-col-reverse sm:flex-row gap-4"><div class="flex sm:flex-col gap-3 flex-shrink-0 max-w-full overflow-x-auto sm:overflow-visible pb-1 sm:pb-0"><!--[-->`);
        ssrRenderList(unref(galleryImages), (img, idx) => {
          _push(`<button type="button"${ssrRenderAttr("aria-label", unref(t)("product.viewPhoto", { number: idx + 1 }))}${ssrRenderAttr("aria-pressed", (unref(selectedImage) || unref(product).image_url) === img)} class="${ssrRenderClass([
            "w-16 h-16 sm:w-20 sm:h-20 shrink-0 border-[3px] border-[var(--border-main)] p-1 bg-[var(--bg-muted)] overflow-hidden transition-all flex items-center justify-center",
            unref(selectedImage) === img ? "bg-[#6C9CE6] shadow-[3px_3px_0px_#0F172A]" : "opacity-75 hover:opacity-100"
          ])}"><img${ssrRenderAttr("src", img)}${ssrRenderAttr("alt", unref(product).name)} class="w-full h-full object-cover"></button>`);
        });
        _push(`<!--]--></div><div class="w-full sm:w-auto sm:flex-1 min-w-0 border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)] sm:shadow-[4px_4px_0px_var(--shadow-btn)] bg-[var(--bg-muted)] flex items-center justify-center relative group aspect-[4/5] max-h-[520px] overflow-hidden">`);
        if (unref(product).stock <= 0) {
          _push(`<span class="nb-sticker bg-[#FDA4AF] text-[#0F172A] absolute top-4 left-4 -rotate-2 z-10">${ssrInterpolate(unref(t)("common.soldOut"))}</span>`);
        } else if (unref(discountPercent) > 0) {
          _push(`<span class="nb-sticker bg-[#FDA4AF] text-[#0F172A] absolute top-4 left-4 -rotate-2 z-10">${ssrInterpolate(unref(t)("product.dropBadge", { percent: unref(discountPercent) }))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<img${ssrRenderAttr("src", unref(selectedImage) || unref(product).image_url)}${ssrRenderAttr("alt", unref(product).name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"></div></div><div class="lg:col-span-6 min-w-0 flex flex-col justify-between"><div class="space-y-4"><div class="flex items-center gap-2 flex-wrap"><span class="nb-sticker bg-[#FDA4AF] text-[#0F172A]">${ssrInterpolate(((_c = unref(product).category) == null ? void 0 : _c.name) || unref(t)("product.officialMerch"))}</span><span class="nb-sticker nb-sku"> SKU: CC-${ssrInterpolate(String(unref(product).id).padStart(3, "0"))}</span></div><h1 class="font-display text-2xl sm:text-3xl text-[var(--text-main)] break-words leading-tight uppercase">${ssrInterpolate(unref(product).name)}</h1><div class="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs font-bold"><div class="flex"${ssrRenderAttr("aria-label", unref(t)("product.ratingAria", { rating: unref(averageRating).toFixed(1) }))}><!--[-->`);
        ssrRenderList(5, (i) => {
          _push(`<svg class="${ssrRenderClass([i <= Math.round(unref(averageRating)) ? "fill-[#FACC15]" : "fill-transparent", "w-4 h-4 stroke-[var(--border-main)] stroke-[1.5]"])}" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>`);
        });
        _push(`<!--]--></div><span>${ssrInterpolate(unref(averageRating).toFixed(1))} ${ssrInterpolate(unref(t)("product.reviewsCount", { count: unref(totalReviews) }))}</span><span>\u2022</span><span>${ssrInterpolate(unref(t)("common.soldCount", { count: unref(product).sold_count || 0 }))}</span></div><div class="bg-[#6C9CE6] border-[3px] p-4 flex items-baseline gap-3 flex-wrap" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)", "color": "#0F172A" })}"><span class="font-mono text-2xl sm:text-3xl break-words font-bold">${ssrInterpolate(unref(formatRupiah)(
          unref(product).discount_price > 0 ? unref(product).discount_price : unref(product).price
        ))}</span>`);
        if (unref(product).discount_price > 0 && unref(product).price > unref(product).discount_price) {
          _push(`<span class="font-mono text-base line-through text-[#0F172A] bg-white/90 px-1.5">${ssrInterpolate(unref(formatRupiah)(unref(product).price))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (unref(sizeOptions).length > 0) {
          _push(`<div class="pt-1"><div class="flex flex-wrap items-center justify-between gap-2 mb-2"><span class="font-mono text-xs font-bold uppercase" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("product.selectSizeEdition"))}</span><span class="font-mono text-[11px] font-bold border px-2 py-0.5" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}">${ssrInterpolate(unref(t)("product.selectedValue", { value: unref(selectedSize) }))}</span></div><div class="grid grid-cols-4 gap-2.5"><!--[-->`);
          ssrRenderList(unref(sizeOptions), (size) => {
            _push(`<button type="button"${ssrIncludeBooleanAttr(unref(product).stock <= 0) ? " disabled" : ""} class="${ssrRenderClass([
              "min-h-11 py-2.5 border-[3px] font-mono text-xs font-bold uppercase transition-all disabled:pointer-events-none disabled:opacity-50",
              unref(selectedSize) === size ? "bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#6C9CE6] hover:text-[#0F172A]"
            ])}" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}">${ssrInterpolate(size)}</button>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="py-3 border-t-2 border-b-2 border-dashed text-xs font-medium space-y-2" style="${ssrRenderStyle({ "border-color": "var(--border-soft)", "color": "var(--text-main)" })}"><p class="flex items-center gap-2"><span class="w-2.5 h-2.5 bg-[#6C9CE6] border border-[#0F172A] inline-block"></span><span>${ssrInterpolate(unref(t)("product.spec1"))}</span></p><p class="flex items-center gap-2"><span class="w-2.5 h-2.5 bg-[#6C9CE6] border border-[#0F172A] inline-block"></span><span>${ssrInterpolate(unref(t)("product.spec2"))}</span></p><p class="flex items-center gap-2"><span class="w-2.5 h-2.5 bg-[#7DD3FC] border border-[#0F172A] inline-block"></span><span>${ssrInterpolate(unref(t)("product.spec3"))}</span></p></div><div class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold [&amp;&gt;span:not(:first-child)]:text-[#0F172A]"><span>${ssrInterpolate(unref(t)("product.stockStatus"))}</span>`);
        if (unref(product).stock > 10) {
          _push(`<span class="bg-[#86EFAC] border-2 border-[#0F172A] px-2 py-0.5">${ssrInterpolate(unref(t)("product.inStock", { count: unref(product).stock }))}</span>`);
        } else if (unref(product).stock > 0) {
          _push(`<span class="bg-[#FDA4AF] border-2 border-[#0F172A] px-2 py-0.5">${ssrInterpolate(unref(t)("product.lowStockLeft", { count: unref(product).stock }))}</span>`);
        } else {
          _push(`<span class="bg-[#FDA4AF] border-2 border-[#0F172A] px-2 py-0.5">${ssrInterpolate(unref(t)("common.soldOut"))}</span>`);
        }
        _push(`</div><div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2"><div class="flex self-start items-center border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}"><button type="button"${ssrRenderAttr("aria-label", unref(t)("product.decreaseQtyAria"))}${ssrIncludeBooleanAttr(unref(product).stock <= 0 || unref(quantity) <= 1) ? " disabled" : ""} class="min-w-11 min-h-11 px-4 py-2.5 hover:bg-[#6C9CE6] border-r-[3px] font-mono font-bold transition-colors disabled:pointer-events-none disabled:opacity-50" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> - </button><input${ssrRenderAttr("value", unref(quantity))} type="number" min="1"${ssrRenderAttr("max", unref(product).stock)}${ssrIncludeBooleanAttr(unref(product).stock <= 0) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("product.quantityAria"))} class="w-16 min-h-11 text-center py-2.5 font-mono text-sm font-bold focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}"><button type="button"${ssrRenderAttr("aria-label", unref(t)("product.increaseQtyAria"))}${ssrIncludeBooleanAttr(unref(product).stock <= 0 || unref(quantity) >= unref(product).stock) ? " disabled" : ""} class="min-w-11 min-h-11 px-4 py-2.5 hover:bg-[#6C9CE6] border-l-[3px] font-mono font-bold transition-colors disabled:pointer-events-none disabled:opacity-50" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> + </button></div><button type="button"${ssrIncludeBooleanAttr(unref(product).stock <= 0 || unref(cartStore).loading || unref(sizeOptions).length > 0 && !unref(selectedSize)) ? " disabled" : ""} class="nb-btn-yellow min-h-11 w-full sm:w-auto px-8 py-3 text-xs flex items-center justify-center gap-2"><span>${ssrInterpolate(unref(product).stock <= 0 ? unref(t)("common.soldOut") : unref(t)("product.addToBag"))}</span></button></div><div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2"><button type="button" class="${ssrRenderClass([unref(isWishlisted) ? "bg-[#6C9CE6] text-[#0F172A]" : "", "nb-btn-white px-4 py-2 text-xs flex items-center gap-1.5"])}"><span>${ssrInterpolate(unref(isWishlisted) ? unref(t)("product.inWishlist") : unref(t)("product.saveWishlist"))}</span></button><button type="button" class="nb-btn-white px-4 py-2 text-xs">${ssrInterpolate(unref(t)("product.shareLink"))}</button></div></div></div></div><div class="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t-2 border-dashed border-[var(--border-main)]"><div class="flex flex-wrap items-center gap-2 mb-6"><button type="button" class="${ssrRenderClass([
          "min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors",
          unref(activeTab) === "desc" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]"
        ])}">${ssrInterpolate(unref(t)("product.tabDescription"))}</button><button type="button" class="${ssrRenderClass([
          "min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors",
          unref(activeTab) === "info" ? "bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]"
        ])}">${ssrInterpolate(unref(t)("product.tabSpecs"))}</button><button type="button" class="${ssrRenderClass([
          "min-h-11 px-3 sm:px-5 py-2.5 border-[3px] border-[var(--border-main)] font-bold text-xs uppercase tracking-wider transition-colors",
          unref(activeTab) === "reviews" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]"
        ])}">${ssrInterpolate(unref(t)("product.tabReviews", { count: unref(totalReviews) }))}</button></div><div class="bg-[var(--bg-muted)] text-[var(--text-main)] border-[3px] border-[var(--border-main)] p-3 sm:p-6 text-xs break-words leading-relaxed">`);
        if (unref(activeTab) === "desc") {
          _push(`<div class="space-y-3"><p class="text-sm font-bold text-[var(--text-main)]">${ssrInterpolate(unref(product).description || unref(t)("product.descFallback"))}</p><p class="text-[var(--text-muted)]">${ssrInterpolate(unref(t)("product.descSub"))}</p></div>`);
        } else if (unref(activeTab) === "info") {
          _push(`<div class="nb-table-scroll"><table class="w-full max-w-lg border-collapse font-mono text-xs"><tbody><tr class="border-b-2 border-[#0F172A]/20"><td class="py-2 pr-3 font-bold w-28 sm:w-40">SKU</td><td class="py-2"> CC-${ssrInterpolate(String(unref(product).id).padStart(3, "0"))}</td></tr>`);
          if (unref(sizeOptions).length > 0) {
            _push(`<tr class="border-b-2 border-[#0F172A]/20"><td class="py-2 font-bold">${ssrInterpolate(unref(t)("product.specSelectedSize"))}</td><td class="py-2">${ssrInterpolate(unref(selectedSize))}</td></tr>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<tr class="border-b-2 border-[#0F172A]/20"><td class="py-2 font-bold">${ssrInterpolate(unref(t)("product.specCategory"))}</td><td class="py-2">${ssrInterpolate(((_d = unref(product).category) == null ? void 0 : _d.name) || unref(t)("common.merch"))}</td></tr><tr><td class="py-2 font-bold">${ssrInterpolate(unref(t)("product.specLabel"))}</td><td class="py-2">${ssrInterpolate(unref(t)("product.specLabelValue"))}</td></tr></tbody></table></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(ssrRenderComponent(_component_FanReviews, {
          style: unref(activeTab) === "reviews" ? null : { display: "none" },
          key: unref(product).id,
          "product-id": unref(product).id,
          onSummary: updateReviewSummary
        }, null, _parent));
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-CWc3E32o.mjs.map
