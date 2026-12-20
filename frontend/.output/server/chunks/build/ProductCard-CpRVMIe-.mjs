import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useFormat } from './useFormat-DezZ3Ixy.mjs';
import { b as useCartStore, a as useAuthStore, c as useToast, d as useLocale } from './server.mjs';
import { u as useWishlistStore } from './wishlist-56NHPood.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ProductCard",
  __ssrInlineRender: true,
  props: {
    product: {}
  },
  setup(__props) {
    const props = __props;
    const { formatRupiah, calcDiscountPercent } = useFormat();
    useCartStore();
    useAuthStore();
    const wishlistStore = useWishlistStore();
    useToast();
    const { t } = useLocale();
    const isWishlisted = computed(() => {
      return wishlistStore.isInWishlist(props.product.id);
    });
    const isOutOfStock = computed(() => {
      return props.product.stock <= 0;
    });
    const currentPrice = computed(() => {
      if (props.product.discount_price > 0 && props.product.discount_price < props.product.price) {
        return props.product.discount_price;
      }
      return props.product.price;
    });
    const discountPercent = computed(() => {
      return calcDiscountPercent(props.product.price, props.product.discount_price);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "nb-card-hover min-w-0 flex flex-col justify-between overflow-hidden cursor-pointer group p-2.5 sm:p-3.5 relative" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-2.5 z-10 [&amp;&gt;.nb-sticker]:max-w-full [&amp;&gt;.nb-sticker]:px-1 sm:[&amp;&gt;.nb-sticker]:px-2.5 [&amp;&gt;.nb-sticker]:text-[9px] sm:[&amp;&gt;.nb-sticker]:text-[11px]">`);
      if (unref(isOutOfStock)) {
        _push(`<span class="nb-sticker bg-[#FDA4AF] -rotate-2" style="${ssrRenderStyle({ "color": "#0F172A" })}">${ssrInterpolate(unref(t)("common.soldOut"))}</span>`);
      } else if (unref(discountPercent) > 0) {
        _push(`<span class="nb-sticker bg-[#FDA4AF] -rotate-2" style="${ssrRenderStyle({ "color": "#0F172A" })}"> -${ssrInterpolate(unref(discountPercent))}% </span>`);
      } else {
        _push(`<span class="nb-sticker bg-[#FDE047] -rotate-1" style="${ssrRenderStyle({ "color": "#0F172A" })}">${ssrInterpolate(unref(t)("common.limitedDrop"))}</span>`);
      }
      _push(`<button type="button" class="${ssrRenderClass([unref(isWishlisted) ? "bg-[#6C9CE6]" : "", "w-11 h-11 md:w-8 md:h-8 shrink-0 flex items-center justify-center border-2 shadow-[2px_2px_0px_var(--shadow-btn)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"])}" style="${ssrRenderStyle(unref(isWishlisted) ? "color: #0F172A; border-color: var(--border-main);" : "background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);")}"${ssrRenderAttr("title", unref(isWishlisted) ? unref(t)("wishlist.removeFromWishlist") : unref(t)("wishlist.addToWishlist"))}${ssrRenderAttr("aria-label", unref(isWishlisted) ? unref(t)("wishlist.removeFromWishlist") : unref(t)("wishlist.addToWishlist"))}><svg class="${ssrRenderClass([unref(isWishlisted) ? "fill-[#0F172A]" : "fill-none stroke-current", "w-4 h-4"])}" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg></button></div><div class="relative w-full aspect-[4/5] border-[3px] overflow-hidden flex items-center justify-center mb-3" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><img${ssrRenderAttr("src", __props.product.image_url)}${ssrRenderAttr("alt", __props.product.name)} class="${ssrRenderClass([{ "grayscale opacity-70": unref(isOutOfStock) }, "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"])}" loading="lazy">`);
      if (!unref(isOutOfStock) && __props.product.stock <= 10) {
        _push(`<span class="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 max-w-[calc(100%-0.5rem)] bg-[#FDA4AF] border-2 font-mono text-[9px] sm:text-[10px] font-bold px-1 sm:px-2 py-0.5 uppercase" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}">${ssrInterpolate(unref(t)("common.lowStock", { count: __props.product.stock }))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex-1 flex flex-col justify-between"><div><div class="inline-block max-w-full break-words bg-[#7DD3FC] border-2 font-mono text-[9px] sm:text-[10px] font-bold uppercase px-1.5 py-0.5 mb-1.5" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}">${ssrInterpolate(((_a = __props.product.category) == null ? void 0 : _a.name) || unref(t)("common.merch"))}</div><h3 class="text-xs sm:text-sm font-bold line-clamp-2 break-words leading-snug group-hover:underline decoration-2 underline-offset-2" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(__props.product.name)}</h3></div><div class="mt-3 pt-2.5 border-t-2 border-dashed" style="${ssrRenderStyle({ "border-color": "var(--border-soft)" })}"><div class="flex flex-wrap items-center justify-between gap-1 mb-1.5 font-mono text-[9px] sm:text-[10px] font-bold" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}"><span>SKU: CC-${ssrInterpolate(String(__props.product.id).padStart(3, "0"))}</span><span>${ssrInterpolate(unref(t)("common.soldCount", { count: __props.product.sold_count || 0 }))}</span></div><div class="flex items-baseline gap-2 flex-wrap"><span class="font-mono text-xs sm:text-base break-words font-bold" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(formatRupiah)(unref(currentPrice)))}</span>`);
      if (__props.product.discount_price > 0 && __props.product.price > __props.product.discount_price) {
        _push(`<span class="font-mono text-[11px] line-through" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(formatRupiah)(__props.product.price))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button type="button"${ssrIncludeBooleanAttr(unref(isOutOfStock)) ? " disabled" : ""} class="${ssrRenderClass([unref(isOutOfStock) ? "cursor-not-allowed" : "nb-btn-yellow hover:bg-[#6C9CE6]", "w-full min-h-11 md:min-h-0 mt-3 py-2 px-3 text-xs flex items-center justify-center gap-1.5 border-2 sm:border-[3px]"])}" style="${ssrRenderStyle(unref(isOutOfStock) ? "background-color: var(--bg-muted); color: var(--text-muted); border-color: var(--border-main); font-weight: 700; text-transform: uppercase;" : "")}"><span>${ssrInterpolate(unref(isOutOfStock) ? unref(t)("common.soldOut") : ((_b = __props.product.sizes) == null ? void 0 : _b.length) ? unref(t)("common.selectSize") : unref(t)("common.addToBag"))}</span></button></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProductCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=ProductCard-CpRVMIe-.mjs.map
