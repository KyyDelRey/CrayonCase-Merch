import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { _ as _sfc_main$1 } from './ProductCard-CpRVMIe-.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrIncludeBooleanAttr, ssrRenderClass, ssrRenderList } from 'vue/server-renderer';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
import { e as useApi, d as useLocale } from './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import './useFormat-DezZ3Ixy.mjs';
import './wishlist-56NHPood.mjs';
import 'pinia';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _imports_0 = publicAssetsURL("/videos/crayon-case-reel.mp4");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "shop",
  __ssrInlineRender: true,
  setup(__props) {
    useApi();
    const { t } = useLocale();
    ref(null);
    const isMuted = ref(true);
    const products = ref([]);
    const categories = ref([]);
    const activeCategoryId = ref(null);
    const loading = ref(true);
    const filteredProducts = computed(() => {
      if (activeCategoryId.value === null) {
        return products.value;
      }
      return products.value.filter((p) => p.category_id === activeCategoryId.value);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ProductCard = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "pb-16 space-y-10" }, _attrs))}><nav${ssrRenderAttr("aria-label", unref(t)("shop.breadcrumbAria"))} class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 font-mono text-xs font-bold flex flex-wrap gap-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "underline underline-offset-4"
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
      _push(`<span aria-hidden="true">/</span><span aria-current="page">${ssrInterpolate(unref(t)("nav.merchShop"))}</span></nav><section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6"><div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"><div class="lg:col-span-7 nb-card bg-[#6C9CE6] p-4 sm:p-10 flex flex-col justify-between relative overflow-hidden" style="${ssrRenderStyle({ "color": "#0F172A" })}"><div class="space-y-4 z-10"><div class="flex flex-wrap items-center gap-2"><span class="nb-sticker bg-[#FDE047] -rotate-1" style="${ssrRenderStyle({ "color": "#0F172A" })}">${ssrInterpolate(unref(t)("shop.officialBandMerch"))}</span><span class="nb-sticker" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("shop.indieAlt"))}</span></div><h1 class="font-display text-3xl sm:text-5xl xl:text-6xl uppercase tracking-tight leading-[0.95] [overflow-wrap:anywhere]" style="${ssrRenderStyle({ "color": "#0F172A" })}"> CRAYON//<wbr>CASE <span class="block border-[3px] px-2 sm:px-3 py-1 mt-2 w-fit max-w-full" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)" })}">${ssrInterpolate(unref(t)("shop.liveDrop"))}</span></h1><p class="text-sm sm:text-base font-bold max-w-xl leading-relaxed border-[3px] p-4" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)", "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)" })}">${ssrInterpolate(unref(t)("shop.heroDesc"))}</p></div><div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-6 mt-6 border-t-2 border-dashed border-[#0F172A] z-10"><a href="#band-merch-catalog" class="nb-btn-white nb-btn-hero w-full sm:w-auto px-4 sm:px-7 py-3.5 text-xs sm:text-sm inline-flex items-center justify-center gap-2"><span>${ssrInterpolate(unref(t)("shop.shopTheDrop"))}</span><span>\u2193</span></a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "nb-btn-white nb-btn-hero w-full sm:w-auto px-4 sm:px-7 py-3.5 text-xs sm:text-sm inline-flex items-center justify-center gap-2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(unref(t)("shop.fullCatalog"))}</span><span${_scopeId}>\u2192</span>`);
          } else {
            return [
              createVNode("span", null, toDisplayString(unref(t)("shop.fullCatalog")), 1),
              createVNode("span", null, "\u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="lg:col-span-5 nb-card bg-[#6C9CE6] text-[#0F172A] p-4 pt-6 sm:p-6 flex flex-col justify-between gap-4 relative"><span class="nb-sticker bg-[#FDA4AF] text-[#0F172A] rotate-3 absolute -top-3 right-4 sm:right-6 z-10">${ssrInterpolate(unref(t)("shop.liveReelSticker"))}</span><h2 class="font-display text-base sm:text-lg uppercase leading-tight">${ssrInterpolate(unref(t)("shop.liveReelTitle"))}</h2><div class="aspect-video w-full bg-[#0C1118] border-[3px] border-[#0F172A] overflow-hidden relative"><video${ssrRenderAttr("src", _imports_0)} autoplay${ssrIncludeBooleanAttr(unref(isMuted)) ? " muted" : ""} loop playsinline${ssrRenderAttr("aria-label", unref(t)("shop.liveReelAria"))} class="w-full h-full object-cover"></video><div class="absolute inset-x-2 bottom-2 flex items-end justify-between gap-2"><span class="min-w-0 bg-[#0F172A]/90 text-[#F1F5F9] px-1.5 py-1 font-mono text-[8px] sm:text-[10px] leading-relaxed">${ssrInterpolate(unref(t)("shop.liveReelTitle"))}</span><button type="button" class="nb-btn-white nb-btn-hero shrink-0 px-3 py-1.5 text-xs"${ssrRenderAttr("aria-label", unref(t)("shop.teaserSoundAria"))}${ssrRenderAttr("aria-pressed", !unref(isMuted))}>${ssrInterpolate(unref(isMuted) ? unref(t)("shop.muted") : unref(t)("shop.soundOn"))}</button></div></div><div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-dashed border-[#0F172A]"><div class="min-w-0"><span class="font-mono text-[10px] font-bold uppercase block">${ssrInterpolate(unref(t)("shop.headliner"))}</span><h3 class="font-display text-xl uppercase">${ssrInterpolate(unref(t)("shop.dropVol"))}</h3></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "nb-btn-white nb-btn-hero w-full sm:w-auto px-4 py-3 text-xs inline-flex items-center justify-center"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("shop.shopTheDropArrow"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("shop.shopTheDropArrow")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></section><section class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"><div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 [&amp;&gt;.nb-card]:text-[#0F172A]"><div class="nb-card bg-[#FDA4AF] p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"><div><span class="font-mono text-[10px] font-bold uppercase block">${ssrInterpolate(unref(t)("shop.collection1Label"))}</span><strong class="font-display text-sm uppercase">${ssrInterpolate(unref(t)("shop.collection1Title"))}</strong></div><span class="nb-sticker" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("shop.viewIndex", { index: "01" }))}</span></div><div class="nb-card bg-[#FDE047] p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"><div><span class="font-mono text-[10px] font-bold uppercase block">${ssrInterpolate(unref(t)("shop.collection2Label"))}</span><strong class="font-display text-sm uppercase">${ssrInterpolate(unref(t)("shop.collection2Title"))}</strong></div><span class="nb-sticker" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("shop.viewIndex", { index: "02" }))}</span></div><div class="nb-card bg-[#7DD3FC] p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"><div><span class="font-mono text-[10px] font-bold uppercase block">${ssrInterpolate(unref(t)("shop.collection3Label"))}</span><strong class="font-display text-sm uppercase">${ssrInterpolate(unref(t)("shop.collection3Title"))}</strong></div><span class="nb-sticker" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("shop.viewIndex", { index: "03" }))}</span></div><div class="nb-card bg-[#86EFAC] p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"><div><span class="font-mono text-[10px] font-bold uppercase block">${ssrInterpolate(unref(t)("shop.collection4Label"))}</span><strong class="font-display text-sm uppercase">${ssrInterpolate(unref(t)("shop.collection4Title"))}</strong></div><span class="nb-sticker" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("shop.viewIndex", { index: "04" }))}</span></div></div></section><section id="band-merch-catalog" class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"><div class="nb-card p-3 sm:p-8"><div class="flex flex-col md:flex-row md:items-center justify-between pb-5 mb-6 border-b-[3px] gap-4" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><div class="flex min-w-0 items-center gap-3"><span class="w-4 h-8 shrink-0 bg-[#6C9CE6] border-2 inline-block" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"></span><div><h2 class="font-display text-xl sm:text-2xl uppercase tracking-tight">${ssrInterpolate(unref(t)("shop.catalogTitle"))}</h2><p class="font-mono text-[11px] font-bold" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("shop.catalogSub"))}</p></div></div><div class="flex flex-wrap items-center gap-2 text-xs font-bold"><button type="button" class="${ssrRenderClass([
        "min-h-11 md:min-h-0 px-3.5 py-2 border-2 uppercase transition-all",
        unref(activeCategoryId) === null ? "bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[#6C9CE6] hover:text-[#0F172A]"
      ])}" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}">${ssrInterpolate(unref(t)("shop.allDrops"))}</button><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<button type="button" class="${ssrRenderClass([
          "min-h-11 md:min-h-0 px-3.5 py-2 border-2 uppercase transition-all",
          unref(activeCategoryId) === cat.id ? "bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[#6C9CE6] hover:text-[#0F172A]"
        ])}" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}">${ssrInterpolate(cat.name)}</button>`);
      });
      _push(`<!--]--></div></div>`);
      if (unref(loading)) {
        _push(`<div class="py-16 text-center font-mono text-xs font-bold uppercase">${ssrInterpolate(unref(t)("shop.loadingCatalog"))}</div>`);
      } else if (unref(filteredProducts).length > 0) {
        _push(`<div class="merch-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5"><!--[-->`);
        ssrRenderList(unref(filteredProducts), (product) => {
          _push(ssrRenderComponent(_component_ProductCard, {
            key: product.id,
            product
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="py-14 text-center font-mono text-xs font-bold" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("shop.noCategoryMerch"))}</div>`);
      }
      _push(`<div class="text-center mt-8 pt-6 border-t-[3px] border-dashed" style="${ssrRenderStyle({ "border-color": "var(--border-soft)" })}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "nb-btn-yellow inline-block w-full sm:w-auto px-3 sm:px-8 py-3 text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("shop.openArchive"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("shop.openArchive")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/shop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=shop-3MhRXdKa.mjs.map
