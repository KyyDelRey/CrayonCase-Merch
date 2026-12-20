import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { defineComponent, mergeProps, withCtx, unref, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { a as useAuthStore, b as useCartStore, c as useToast, d as useLocale } from './server.mjs';
import { u as useFormat } from './useFormat-DezZ3Ixy.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "cart",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    const { formatRupiah } = useFormat();
    useToast();
    const { t } = useLocale();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full" }, _attrs))}><nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-6" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] transition-colors",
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
      _push(`<span>/</span><span class="bg-[#6C9CE6] border-2 px-2.5 py-0.5" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}">${ssrInterpolate(unref(t)("cart.shoppingBag"))}</span></nav>`);
      if (!unref(authStore).isAuthenticated) {
        _push(`<div class="nb-card p-6 sm:p-12 text-center space-y-4"><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">${ssrInterpolate(unref(t)("common.authRequired"))}</span><h1 class="font-display text-2xl uppercase">${ssrInterpolate(unref(t)("cart.authTitle"))}</h1><p class="text-xs text-neutral-600 max-w-sm mx-auto">${ssrInterpolate(unref(t)("cart.authDesc"))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "nb-btn-yellow inline-block px-8 py-3 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("cart.signInNow"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("cart.signInNow")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (unref(cartStore).items.length === 0) {
        _push(`<div class="nb-card p-6 sm:p-12 text-center space-y-4"><div class="w-16 h-16 bg-[#6C9CE6] border-[3px] border-[#0F172A] shadow-[4px_4px_0px_#0F172A] flex items-center justify-center mx-auto"><svg class="w-8 h-8 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg></div><h1 class="font-display text-2xl uppercase">${ssrInterpolate(unref(t)("cart.emptyTitle"))}</h1><p class="text-xs text-neutral-600 max-w-sm mx-auto">${ssrInterpolate(unref(t)("cart.emptyDesc"))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "nb-btn-yellow inline-block px-8 py-3 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("cart.exploreMerch"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("cart.exploreMerch")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"><div class="lg:col-span-8 min-w-0 space-y-4"><div class="flex flex-wrap items-center justify-between gap-3"><h1 class="font-display text-2xl uppercase tracking-tight">${ssrInterpolate(unref(t)("cart.yourBag", { count: unref(cartStore).totalCount }))}</h1>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "font-mono text-xs font-bold underline hover:text-[#6C9CE6]"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("cart.addMore"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("cart.addMore")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><!--[-->`);
        ssrRenderList(unref(cartStore).items, (item) => {
          var _a;
          _push(`<div class="nb-card p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"><div class="flex items-center gap-4 flex-1 min-w-0">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.product.id}`,
            class: "w-16 h-16 sm:w-20 sm:h-20 border-[3px] p-1 flex-shrink-0 flex items-center justify-center overflow-hidden",
            style: { "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" }
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", item.product.image_url)}${ssrRenderAttr("alt", item.product.name)} class="w-full h-full object-cover"${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: item.product.image_url,
                    alt: item.product.name,
                    class: "w-full h-full object-cover",
                    onError: (e) => e.target.src = "/images/merch/blackshirt-front.jpg"
                  }, null, 40, ["src", "alt", "onError"])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div class="min-w-0 space-y-1"><span class="inline-block bg-[#7DD3FC] border font-mono text-[10px] font-bold uppercase px-1.5 py-0.5" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}">${ssrInterpolate(((_a = item.product.category) == null ? void 0 : _a.name) || unref(t)("common.merch"))}</span>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/products/${item.product.id}`,
            class: "font-bold text-sm hover:underline block truncate",
            style: { "color": "var(--text-main)" }
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.product.name)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.product.name), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          if (item.size) {
            _push(`<p class="font-mono text-xs font-bold mt-1">${ssrInterpolate(unref(t)("common.sizeLabel", { size: item.size }))}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="font-mono text-xs text-neutral-600"> SKU: CC-${ssrInterpolate(String(item.product.id).padStart(3, "0"))} \u2022 ${ssrInterpolate(unref(formatRupiah)(
            item.product.discount_price > 0 ? item.product.discount_price : item.product.price
          ))}</div></div></div><div class="flex flex-wrap items-center justify-between md:justify-end gap-3 md:gap-4"><div class="flex items-center border-[3px] shadow-[2px_2px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}"><button type="button"${ssrIncludeBooleanAttr(item.quantity <= 1) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("cart.decreaseAria"))} class="min-w-11 min-h-11 md:min-w-0 md:min-h-0 px-3 py-1.5 hover:bg-[#6C9CE6] border-r-[3px] font-mono font-bold text-xs transition-colors disabled:opacity-40" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> - </button><span class="w-10 text-center font-mono text-xs font-bold" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(item.quantity)}</span><button type="button"${ssrIncludeBooleanAttr(item.quantity >= item.product.stock) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("cart.increaseAria"))} class="min-w-11 min-h-11 md:min-w-0 md:min-h-0 px-3 py-1.5 hover:bg-[#6C9CE6] border-l-[3px] font-mono font-bold text-xs transition-colors disabled:opacity-40" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> + </button></div><div class="text-right min-w-0 md:min-w-[100px]"><span class="font-mono text-sm font-bold block">${ssrInterpolate(unref(formatRupiah)(
            (item.product.discount_price > 0 ? item.product.discount_price : item.product.price) * item.quantity
          ))}</span></div><button type="button" class="w-11 h-11 md:w-9 md:h-9 shrink-0 bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] flex items-center justify-center font-bold text-xs transition-colors"${ssrRenderAttr("title", unref(t)("cart.removeTitle"))}${ssrRenderAttr("aria-label", unref(t)("cart.removeAria"))}> \u2715 </button></div></div>`);
        });
        _push(`<!--]--></div><aside class="lg:col-span-4 nb-card p-4 sm:p-6 space-y-5"><div class="pb-3 border-b-[3px] flex flex-wrap items-center justify-between gap-2" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><h2 class="font-display text-base uppercase" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("cart.orderManifest"))}</h2><span class="nb-sticker bg-[#6C9CE6]" style="${ssrRenderStyle({ "color": "#0F172A" })}">CRAYON CASE</span></div><div class="space-y-2.5 font-mono text-xs border-b-[3px] border-dashed pb-4" style="${ssrRenderStyle({ "border-color": "var(--border-soft)", "color": "var(--text-main)" })}"><div class="flex flex-wrap justify-between gap-2"><span style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("cart.totalItems"))}</span><span class="font-bold">${ssrInterpolate(unref(t)("cart.pcs", { count: unref(cartStore).totalCount }))}</span></div><div class="flex flex-wrap justify-between gap-2"><span style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("cart.merchSubtotal"))}</span><span class="font-bold">${ssrInterpolate(unref(formatRupiah)(unref(cartStore).totalAmount))}</span></div><div class="flex flex-wrap justify-between gap-2"><span style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("cart.bonus"))}</span><span class="font-bold" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("cart.bonusValue"))}</span></div></div><div class="bg-[#6C9CE6] border-[3px] p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)" })}"><span class="font-display text-xs uppercase">${ssrInterpolate(unref(t)("cart.estSubtotal"))}</span><span class="font-mono text-xl font-bold">${ssrInterpolate(unref(formatRupiah)(unref(cartStore).totalAmount))}</span></div><button type="button" class="nb-btn-yellow w-full py-3.5 text-xs flex items-center justify-center gap-2"><span>${ssrInterpolate(unref(t)("cart.checkout"))}</span><span>\u2192</span></button></aside></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=cart-D6ltkY6L.mjs.map
