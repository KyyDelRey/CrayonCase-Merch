import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, unref, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass } from 'vue/server-renderer';
import { u as useWishlistStore } from './wishlist-ByMbK-PG.mjs';
import { a as useCartStore, u as useAuthStore, b as useToast } from './server.mjs';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'pinia';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "wishlist",
  __ssrInlineRender: true,
  setup(__props) {
    const wishlistStore = useWishlistStore();
    useCartStore();
    useAuthStore();
    const { formatRupiah } = useFormat();
    useToast();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full" }, _attrs))}><nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-6">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "bg-[var(--bg-surface)] text-[var(--text-main)] border-2 border-[var(--border-main)] px-2.5 py-0.5 hover:bg-[#6C9CE6] hover:text-[#0F172A] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` BAND HOME `);
          } else {
            return [
              createTextVNode(" BAND HOME ")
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
            _push2(`MERCH SHOP`);
          } else {
            return [
              createTextVNode("MERCH SHOP")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span><span class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] px-2.5 py-0.5"> SAVED WISHLIST </span></nav><div class="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4"><div><div class="flex items-center gap-3 flex-wrap"><h1 class="font-display text-2xl sm:text-3xl uppercase tracking-tight"> SAVED DROPS </h1><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">${ssrInterpolate(unref(wishlistStore).totalCount)} ITEMS </span></div><p class="text-xs font-medium text-[var(--text-muted)] mt-1"> Keep track of your favorite Crayon Case merch drops and move them to your bag anytime. </p></div>`);
      if (unref(wishlistStore).items.length > 0) {
        _push(`<div class="flex flex-wrap items-center gap-3"><button type="button" class="nb-btn-white px-4 py-2 text-xs hover:!bg-[#FDA4AF] hover:!text-[#0F172A]"> CLEAR ALL </button>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "nb-btn-yellow px-4 py-2 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` BROWSE MORE \u2192 `);
            } else {
              return [
                createTextVNode(" BROWSE MORE \u2192 ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(wishlistStore).items.length === 0) {
        _push(`<div class="nb-card p-5 sm:p-16 text-center space-y-4"><div class="w-16 h-16 bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] shadow-[4px_4px_0px_var(--shadow-btn)] flex items-center justify-center mx-auto"><svg class="w-8 h-8 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg></div><h2 class="font-display text-xl uppercase">Your Wishlist Is Empty</h2><p class="text-xs text-[var(--text-muted)] max-w-sm mx-auto"> You haven&#39;t saved any Crayon Case merch drops yet. Tap the heart icon on any item to save it here! </p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "nb-btn-yellow inline-block px-8 py-3 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` DISCOVER MERCH \u2192 `);
            } else {
              return [
                createTextVNode(" DISCOVER MERCH \u2192 ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"><!--[-->`);
        ssrRenderList(unref(wishlistStore).items, (item) => {
          var _a;
          _push(`<div class="nb-card-hover p-4 flex flex-col justify-between"><div><div class="flex items-center justify-between gap-2 mb-3"><span class="nb-sticker min-w-0 break-words bg-[#7DD3FC] text-[#0F172A]">${ssrInterpolate(((_a = item.category) == null ? void 0 : _a.name) || "MERCH")}</span><button type="button" class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] flex items-center justify-center font-bold text-xs transition-colors" title="Remove from wishlist" aria-label="Remove from wishlist"> \u2715 </button></div>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.id}`,
            class: "block w-full aspect-[4/5] bg-[var(--bg-muted)] border-[3px] border-[var(--border-main)] mb-3 overflow-hidden"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", item.image_url)}${ssrRenderAttr("alt", item.name)} class="w-full h-full object-cover hover:scale-105 transition-transform"${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: item.image_url,
                    alt: item.name,
                    class: "w-full h-full object-cover hover:scale-105 transition-transform",
                    onError: (e) => e.target.src = "/images/merch/blackshirt-front.jpg"
                  }, null, 40, ["src", "alt", "onError"])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.id}`,
            class: "font-bold text-sm text-[var(--text-main)] hover:underline line-clamp-2 break-words leading-snug block"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div class="flex flex-wrap items-center justify-between gap-2 mt-2 font-mono text-[11px]">`);
          if (item.stock > 10) {
            _push(`<span class="bg-[#86EFAC] text-[#0F172A] border border-[var(--border-main)] px-1.5 py-0.5 font-bold"> STOCK: ${ssrInterpolate(item.stock)}</span>`);
          } else if (item.stock > 0) {
            _push(`<span class="bg-[#FDA4AF] text-[#0F172A] border border-[var(--border-main)] px-1.5 py-0.5 font-bold"> LOW STOCK: ${ssrInterpolate(item.stock)}</span>`);
          } else {
            _push(`<span class="bg-[#FDA4AF] text-[#0F172A] border border-[var(--border-main)] px-1.5 py-0.5 font-bold"> SOLD OUT </span>`);
          }
          _push(`<span class="text-[var(--text-muted)] font-bold"> SKU: CC-${ssrInterpolate(String(item.id).padStart(3, "0"))}</span></div></div><div class="mt-4 pt-3 border-t-2 border-dashed border-[var(--border-soft)] space-y-3"><div class="flex items-baseline gap-2 flex-wrap"><span class="font-mono text-base sm:text-lg font-bold text-[var(--text-main)]">${ssrInterpolate(unref(formatRupiah)(item.discount_price > 0 ? item.discount_price : item.price))}</span>`);
          if (item.discount_price > 0 && item.discount_price < item.price) {
            _push(`<span class="font-mono text-xs text-[var(--text-muted)] line-through">${ssrInterpolate(unref(formatRupiah)(item.price))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="flex gap-2"><button type="button"${ssrIncludeBooleanAttr(item.stock <= 0) ? " disabled" : ""} class="${ssrRenderClass([
            item.stock <= 0 ? "bg-[var(--bg-muted)] text-[var(--text-muted)] border-[3px] border-[var(--border-main)] font-bold uppercase cursor-not-allowed" : "nb-btn-yellow",
            "flex-1 min-h-11 md:min-h-0 py-2.5 px-3 text-xs flex items-center justify-center gap-1.5"
          ])}"><span>${ssrInterpolate(item.stock <= 0 ? "SOLD OUT" : "+ BAG")}</span></button><button type="button" class="nb-btn-white hover:!bg-[#FDA4AF] hover:!text-[#0F172A] px-3 py-2.5 text-xs" title="Delete item" aria-label="Delete item"> DEL </button></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/wishlist.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=wishlist-DTU0YVq1.mjs.map
