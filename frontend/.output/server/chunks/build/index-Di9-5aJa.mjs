import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { _ as _sfc_main$1 } from './ProductCard-CpRVMIe-.mjs';
import { defineComponent, ref, watch, mergeProps, withCtx, unref, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderClass, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { g as useRoute, h as useRouter, e as useApi, d as useLocale } from './server.mjs';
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
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    const api = useApi();
    const { t } = useLocale();
    const products = ref([]);
    const categories = ref([]);
    const loading = ref(true);
    const filtersOpen = ref(false);
    ref(null);
    const searchQuery = ref(String(route.query.q || ""));
    const selectedCategory = ref(String(route.query.category_id || ""));
    const minPrice = ref(String(route.query.min_price || ""));
    const maxPrice = ref(String(route.query.max_price || ""));
    const sortOption = ref(String(route.query.sort || "latest"));
    const fetchProducts = async () => {
      loading.value = true;
      try {
        const queryParams = {};
        if (searchQuery.value) queryParams.q = searchQuery.value;
        if (selectedCategory.value)
          queryParams.category_id = selectedCategory.value;
        if (minPrice.value) queryParams.min_price = minPrice.value;
        if (maxPrice.value) queryParams.max_price = maxPrice.value;
        if (sortOption.value) queryParams.sort = sortOption.value;
        const qs = new URLSearchParams(queryParams).toString();
        const res = await api.get(`/products${qs ? "?" + qs : ""}`);
        if (res == null ? void 0 : res.data) {
          products.value = res.data;
        }
      } catch (err) {
        console.error("Error fetching products", err);
      } finally {
        loading.value = false;
      }
    };
    watch(
      () => route.query,
      () => {
        searchQuery.value = String(route.query.q || "");
        selectedCategory.value = String(route.query.category_id || "");
        minPrice.value = String(route.query.min_price || "");
        maxPrice.value = String(route.query.max_price || "");
        sortOption.value = String(route.query.sort || "latest");
        fetchProducts();
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ProductCard = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 w-full" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"><div class="min-w-0"><nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-2" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] hover:text-[#0F172A] transition-colors",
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
      _push(`<span>/</span><span class="bg-[#7DD3FC] border-2 px-2.5 py-0.5" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}">${ssrInterpolate(unref(t)("shop.catalogTitle"))}</span></nav><h1 class="font-display text-2xl sm:text-3xl uppercase tracking-tight break-words" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("product.catalogTitleFull"))}</h1></div><div class="shrink-0 self-start font-mono text-xs font-bold border-[3px] px-4 py-2" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" })}">${ssrInterpolate(unref(t)("product.showingPrefix"))} <span class="bg-[#6C9CE6] px-1.5 border" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}">${ssrInterpolate(unref(products).length)}</span> ${ssrInterpolate(unref(t)("product.showingSuffix"))}</div></div><button type="button" class="nb-btn-white lg:hidden w-full px-4 py-3 mb-5 text-xs" aria-controls="catalog-filter-panel"${ssrRenderAttr("aria-expanded", unref(filtersOpen))}>${ssrInterpolate(unref(filtersOpen) ? unref(t)("product.closeFilters") : unref(t)("product.openFilters"))}</button><div class="flex flex-col lg:flex-row gap-6"><aside id="catalog-filter-panel" class="${ssrRenderClass([unref(filtersOpen) ? "block" : "hidden", "w-full lg:w-72 flex-shrink-0 nb-card p-4 sm:p-5 h-fit space-y-6 lg:block"])}"><div class="flex items-center justify-between pb-3 border-b-[3px]" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><div class="flex items-center gap-2"><span class="w-3 h-5 bg-[#6C9CE6] border-2 inline-block" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"></span><h2 class="font-display text-sm uppercase tracking-wider">${ssrInterpolate(unref(t)("product.filterPanel"))}</h2></div><button type="button" class="font-mono text-[11px] font-bold underline hover:text-[#FDA4AF]">${ssrInterpolate(unref(t)("product.reset"))}</button></div><div><label for="catalog-search" class="block font-mono text-[11px] font-bold uppercase mb-2">${ssrInterpolate(unref(t)("product.keywordSearch"))}</label><div class="flex min-w-0 gap-2"><input id="catalog-search"${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("product.searchPlaceholder"))} class="nb-input py-2 text-xs"><button type="button" class="nb-btn-yellow px-3 py-2 text-xs flex-shrink-0">${ssrInterpolate(unref(t)("common.go"))}</button></div></div><div><h3 class="font-mono text-[11px] font-bold uppercase mb-2.5">${ssrInterpolate(unref(t)("product.categories"))}</h3><div class="space-y-1.5 text-xs max-h-64 overflow-y-auto pr-1"><button type="button" class="${ssrRenderClass([
        "w-full min-h-11 lg:min-h-0 text-left py-2 px-3 border-2 border-[var(--border-main)] font-bold uppercase transition-colors flex items-center justify-between",
        unref(selectedCategory) === "" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]" : "bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-muted)]"
      ])}"><span>${ssrInterpolate(unref(t)("shop.allDrops"))}</span>`);
      if (unref(selectedCategory) === "") {
        _push(`<span class="font-mono">\u2713</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button><!--[-->`);
      ssrRenderList(unref(categories), (cat) => {
        _push(`<button type="button" class="${ssrRenderClass([
          "w-full min-h-11 lg:min-h-0 text-left py-2 px-3 border-2 border-[var(--border-main)] font-bold uppercase transition-colors flex items-center justify-between",
          unref(selectedCategory) === String(cat.id) ? "bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]" : "bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-muted)]"
        ])}"><span class="truncate">${ssrInterpolate(cat.name)}</span>`);
        if (unref(selectedCategory) === String(cat.id)) {
          _push(`<span class="font-mono">\u2713</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
      });
      _push(`<!--]--></div></div><div class="lg:hidden"><label for="mobile-catalog-sort" class="block font-mono text-[11px] font-bold uppercase mb-2">${ssrInterpolate(unref(t)("product.sortBy"))}</label><select id="mobile-catalog-sort" class="nb-input text-xs"><option value="latest"${ssrIncludeBooleanAttr(Array.isArray(unref(sortOption)) ? ssrLooseContain(unref(sortOption), "latest") : ssrLooseEqual(unref(sortOption), "latest")) ? " selected" : ""}>${ssrInterpolate(unref(t)("product.sortLatest"))}</option><option value="popular"${ssrIncludeBooleanAttr(Array.isArray(unref(sortOption)) ? ssrLooseContain(unref(sortOption), "popular") : ssrLooseEqual(unref(sortOption), "popular")) ? " selected" : ""}>${ssrInterpolate(unref(t)("product.sortPopular"))}</option><option value="price_asc"${ssrIncludeBooleanAttr(Array.isArray(unref(sortOption)) ? ssrLooseContain(unref(sortOption), "price_asc") : ssrLooseEqual(unref(sortOption), "price_asc")) ? " selected" : ""}>${ssrInterpolate(unref(t)("product.sortPriceAsc"))}</option><option value="price_desc"${ssrIncludeBooleanAttr(Array.isArray(unref(sortOption)) ? ssrLooseContain(unref(sortOption), "price_desc") : ssrLooseEqual(unref(sortOption), "price_desc")) ? " selected" : ""}>${ssrInterpolate(unref(t)("product.sortPriceDesc"))}</option></select></div><div class="pt-4 border-t-[3px] border-dashed border-[var(--border-soft)]"><h3 class="font-mono text-[11px] font-bold uppercase mb-2.5">${ssrInterpolate(unref(t)("product.priceRange"))}</h3><div class="space-y-2.5"><input${ssrRenderAttr("value", unref(minPrice))} type="number"${ssrRenderAttr("placeholder", unref(t)("product.minPrice"))}${ssrRenderAttr("aria-label", unref(t)("product.minPriceAria"))} class="nb-input py-2 text-xs font-mono"><input${ssrRenderAttr("value", unref(maxPrice))} type="number"${ssrRenderAttr("placeholder", unref(t)("product.maxPrice"))}${ssrRenderAttr("aria-label", unref(t)("product.maxPriceAria"))} class="nb-input py-2 text-xs font-mono"><button type="button" class="nb-btn-yellow w-full py-2.5 text-xs">${ssrInterpolate(unref(t)("product.applyFilter"))}</button></div></div><button type="button" class="nb-btn-white w-full py-2 text-xs">${ssrInterpolate(unref(t)("product.clearAllFilters"))}</button></aside><div class="flex-1 min-w-0 space-y-5"><div class="nb-card p-3.5 hidden lg:flex flex-wrap items-center justify-between gap-3 text-xs"><div class="flex items-center gap-2 flex-wrap"><span class="font-mono font-bold uppercase mr-1">${ssrInterpolate(unref(t)("product.sortByLabel"))}</span><button type="button" class="${ssrRenderClass([
        "px-3 py-1.5 border-2 font-bold uppercase transition-colors",
        unref(sortOption) === "latest" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]" : "hover:bg-[#6C9CE6]"
      ])}" style="${ssrRenderStyle(unref(sortOption) === "latest" ? "color: #0F172A; border-color: var(--border-main);" : "background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);")}">${ssrInterpolate(unref(t)("product.sortLatest"))}</button><button type="button" class="${ssrRenderClass([
        "px-3 py-1.5 border-2 font-bold uppercase transition-colors",
        unref(sortOption) === "popular" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]" : "hover:bg-[#6C9CE6]"
      ])}" style="${ssrRenderStyle(unref(sortOption) === "popular" ? "color: #0F172A; border-color: var(--border-main);" : "background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);")}">${ssrInterpolate(unref(t)("product.sortPopular"))}</button><button type="button" class="${ssrRenderClass([
        "px-3 py-1.5 border-2 font-bold uppercase transition-colors",
        unref(sortOption) === "price_asc" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]" : "hover:bg-[#6C9CE6]"
      ])}" style="${ssrRenderStyle(unref(sortOption) === "price_asc" ? "color: #0F172A; border-color: var(--border-main);" : "background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);")}">${ssrInterpolate(unref(t)("product.sortPriceAsc"))}</button><button type="button" class="${ssrRenderClass([
        "px-3 py-1.5 border-2 font-bold uppercase transition-colors",
        unref(sortOption) === "price_desc" ? "bg-[#6C9CE6] text-[#0F172A] shadow-[2px_2px_0px_var(--shadow-btn)]" : "hover:bg-[#6C9CE6]"
      ])}" style="${ssrRenderStyle(unref(sortOption) === "price_desc" ? "color: #0F172A; border-color: var(--border-main);" : "background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);")}">${ssrInterpolate(unref(t)("product.sortPriceDesc"))}</button></div></div>`);
      if (unref(searchQuery)) {
        _push(`<div class="nb-card bg-[#6C9CE6]/30 p-3 text-xs font-mono font-bold flex flex-wrap items-center justify-between gap-3 break-words"><span class="min-w-0 [overflow-wrap:anywhere]">${ssrInterpolate(unref(t)("product.searchResultsFor", { query: unref(searchQuery) }))}</span><button type="button" class="underline">${ssrInterpolate(unref(t)("common.clear"))}</button></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(loading)) {
        _push(`<div class="nb-card p-6 sm:p-16 text-center font-mono text-xs font-bold uppercase">${ssrInterpolate(unref(t)("product.loadingCatalog"))}</div>`);
      } else if (unref(products).length > 0) {
        _push(`<div class="merch-grid grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4"><!--[-->`);
        ssrRenderList(unref(products), (product) => {
          _push(ssrRenderComponent(_component_ProductCard, {
            key: product.id,
            product
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="nb-card p-6 sm:p-14 text-center space-y-4"><span class="nb-sticker bg-[#FDA4AF] text-[#0F172A]">${ssrInterpolate(unref(t)("product.noMatches"))}</span><h3 class="font-display text-xl uppercase">${ssrInterpolate(unref(t)("product.noMerchFound"))}</h3><p class="text-xs text-neutral-600 max-w-sm mx-auto">${ssrInterpolate(unref(t)("product.noMerchDesc"))}</p><button type="button" class="nb-btn-yellow px-6 py-2.5 text-xs">${ssrInterpolate(unref(t)("product.resetFilters"))}</button></div>`);
      }
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-Di9-5aJa.mjs.map
