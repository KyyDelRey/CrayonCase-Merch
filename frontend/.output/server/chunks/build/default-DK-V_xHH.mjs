import { _ as __nuxt_component_0$1 } from './TheHeader-DkxWHknR.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, withCtx, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderAttr, ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
import { b as useToast } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import 'lucide-vue-next';
import './wishlist-ByMbK-PG.mjs';
import 'pinia';
import './useMobileDrawer-BrXrsuZp.mjs';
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
import 'vue-router';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "TheFooter",
  __ssrInlineRender: true,
  setup(__props) {
    useToast();
    const newsletterEmail = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<footer${ssrRenderAttrs(mergeProps({
        class: "mt-16 border-t-[3px] bg-[#0F172A] text-[#F1F5F9]",
        style: { "border-color": "var(--border-main)" }
      }, _attrs))}><div class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] py-8" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"><div class="md:col-span-5 min-w-0"><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-2">CRAYON CASE DISPATCH</span><h4 class="font-display text-xl sm:text-2xl uppercase tracking-tight"> NEVER MISS A CRAYON CASE DROP </h4><p class="text-xs font-bold mt-1"> Get notified about Crayon Case live dates, physical releases, and official merch restocks. </p></div><div class="md:col-span-7 min-w-0"><form class="flex flex-col sm:flex-row gap-3"><input${ssrRenderAttr("value", unref(newsletterEmail))} type="email" placeholder="Enter your email for tour &amp; drop alerts..." required class="nb-input flex-1"><button type="submit" class="nb-btn-yellow px-6 py-3 text-xs whitespace-nowrap"> JOIN THE LIST \u2192 </button></form></div></div></div><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 text-xs [&amp;&gt;div]:min-w-0"><div class="col-span-2 md:col-span-1 space-y-3"><div class="inline-block bg-[#6C9CE6] text-[#0F172A] border-2 border-white px-2.5 py-1 font-display text-lg uppercase"> CRAYON//CASE </div><p class="text-neutral-300 leading-relaxed font-medium"> Crayon Case Merch Division \u2014 Indonesia. Official indie / alternative apparel, physical releases, and art collectibles. </p><div class="font-mono text-[11px] bg-[#141C27] border-2 border-[#7DD3FC] p-3 text-[#7DD3FC]"><a href="mailto:hello@crayoncase.id">hello@crayoncase.id</a></div></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4"> Merch Catalog </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Merch Shop`);
          } else {
            return [
              createTextVNode("Merch Shop")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`All Official Merch`);
          } else {
            return [
              createTextVNode("All Official Merch")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?sort=latest",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Latest Drops`);
          } else {
            return [
              createTextVNode("Latest Drops")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products?sort=popular",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Fan Favorites`);
          } else {
            return [
              createTextVNode("Fan Favorites")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/wishlist",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Saved Wishlist`);
          } else {
            return [
              createTextVNode("Saved Wishlist")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4"> Fan Account </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/profile",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Crew Profile`);
          } else {
            return [
              createTextVNode("Crew Profile")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Shopping Bag`);
          } else {
            return [
              createTextVNode("Shopping Bag")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/checkout",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Checkout`);
          } else {
            return [
              createTextVNode("Checkout")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/orders",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Order Manifest`);
          } else {
            return [
              createTextVNode("Order Manifest")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#7DD3FC] mb-4"> Crayon Case </h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-[#7DD3FC]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Band Home`);
          } else {
            return [
              createTextVNode("Band Home")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/#music",
        class: "hover:text-[#7DD3FC]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Music &amp; Releases`);
          } else {
            return [
              createTextVNode("Music & Releases")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/#tour",
        class: "hover:text-[#7DD3FC]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Tour`);
          } else {
            return [
              createTextVNode("Tour")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "hover:text-[#7DD3FC] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Sign In`);
          } else {
            return [
              createTextVNode("Sign In")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/register",
        class: "hover:text-[#7DD3FC] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Join Fan Club`);
          } else {
            return [
              createTextVNode("Join Fan Club")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "text-[#6C9CE6] hover:underline font-bold"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Crayon Case Admin Portal \u2192`);
          } else {
            return [
              createTextVNode("Crayon Case Admin Portal \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div></div><div class="border-t-2 py-5" style="${ssrRenderStyle({ "border-color": "#333" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono"><p class="text-neutral-400"> \xA9 2026 <strong class="text-[#6C9CE6]">CRAYON CASE</strong>. ALL RIGHTS RESERVED. </p><div class="flex flex-wrap items-center justify-center gap-2"><span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold">APPAREL</span><span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold">PHYSICAL</span><span class="bg-[#7DD3FC] text-[#0F172A] px-2 py-0.5 font-bold">ART</span><span class="bg-[#FDA4AF] text-[#0F172A] px-2 py-0.5 font-bold">MUSIC</span></div></div></div></footer>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TheFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_TheHeader = __nuxt_component_0$1;
  const _component_TheFooter = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({
    class: "min-h-screen min-w-0 flex flex-col justify-between",
    style: { "background-color": "var(--bg-canvas)", "color": "var(--text-main)" }
  }, _attrs))}>`);
  _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
  _push(`<main class="flex-1 min-w-0">`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main>`);
  _push(ssrRenderComponent(_component_TheFooter, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { _default as default };
//# sourceMappingURL=default-DK-V_xHH.mjs.map
