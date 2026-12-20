import { _ as __nuxt_component_0$1 } from './TheHeader-C8V7OYJY.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
import { c as useToast, d as useLocale } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import 'lucide-vue-next';
import './wishlist-56NHPood.mjs';
import 'pinia';
import './LanguageToggle-BCa5QG36.mjs';
import './useMobileDrawer-DhFTciqN.mjs';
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
    const { t } = useLocale();
    const newsletterEmail = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<footer${ssrRenderAttrs(mergeProps({
        class: "mt-16 border-t-[3px] bg-[#0F172A] text-[#F1F5F9]",
        style: { "border-color": "var(--border-main)" }
      }, _attrs))}><div class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] py-8" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"><div class="md:col-span-5 min-w-0"><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-2">${ssrInterpolate(unref(t)("footer.dispatch"))}</span><h4 class="font-display text-xl sm:text-2xl uppercase tracking-tight">${ssrInterpolate(unref(t)("footer.neverMiss"))}</h4><p class="text-xs font-bold mt-1">${ssrInterpolate(unref(t)("footer.subscribeDesc"))}</p></div><div class="md:col-span-7 min-w-0"><form class="flex flex-col sm:flex-row gap-3"><input${ssrRenderAttr("value", unref(newsletterEmail))} type="email"${ssrRenderAttr("placeholder", unref(t)("footer.emailPlaceholder"))} required class="nb-input flex-1"><button type="submit" class="nb-btn-yellow px-6 py-3 text-xs whitespace-nowrap">${ssrInterpolate(unref(t)("footer.joinList"))}</button></form></div></div></div><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 text-xs [&amp;&gt;div]:min-w-0"><div class="col-span-2 md:col-span-1 space-y-3"><div class="inline-block bg-[#6C9CE6] text-[#0F172A] border-2 border-white px-2.5 py-1 font-display text-lg uppercase"> CRAYON//CASE </div><p class="text-neutral-300 leading-relaxed font-medium">${ssrInterpolate(unref(t)("footer.brandDesc"))}</p><div class="font-mono text-[11px] bg-[#141C27] border-2 border-[#7DD3FC] p-3 text-[#7DD3FC]"><a href="mailto:hello@crayoncase.id">hello@crayoncase.id</a></div></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4">${ssrInterpolate(unref(t)("footer.merchCatalog"))}</h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "hover:text-[#6C9CE6] transition-colors"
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
      _push(`</li><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("footer.allOfficialMerch"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.allOfficialMerch")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.latestDrops"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.latestDrops")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.fanFavorites"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.fanFavorites")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.savedWishlist"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.savedWishlist")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4">${ssrInterpolate(unref(t)("footer.fanAccount"))}</h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/profile",
        class: "hover:text-[#6C9CE6] transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("footer.crewProfile"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.crewProfile")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.shoppingBag"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.shoppingBag")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.checkout"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.checkout")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.orderManifest"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.orderManifest")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div><h4 class="font-display text-xs uppercase tracking-wider text-[#7DD3FC] mb-4">${ssrInterpolate(unref(t)("footer.crayonCase"))}</h4><ul class="space-y-2.5 text-neutral-300 font-medium"><li>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "hover:text-[#7DD3FC]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("footer.bandHome"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.bandHome")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.musicReleases"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.musicReleases")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.tour"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.tour")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.signIn"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.signIn")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.joinFanClub"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.joinFanClub")), 1)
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
            _push2(`${ssrInterpolate(unref(t)("footer.adminPortal"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("footer.adminPortal")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div></div><div class="border-t-2 py-5" style="${ssrRenderStyle({ "border-color": "#333" })}"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono"><p class="text-neutral-400"> \xA9 2026 <strong class="text-[#6C9CE6]">CRAYON CASE</strong>. ${ssrInterpolate(unref(t)("footer.rights"))}</p><div class="flex flex-wrap items-center justify-center gap-2"><span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold">${ssrInterpolate(unref(t)("footer.tagApparel"))}</span><span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold">${ssrInterpolate(unref(t)("footer.tagPhysical"))}</span><span class="bg-[#7DD3FC] text-[#0F172A] px-2 py-0.5 font-bold">${ssrInterpolate(unref(t)("footer.tagArt"))}</span><span class="bg-[#FDA4AF] text-[#0F172A] px-2 py-0.5 font-bold">${ssrInterpolate(unref(t)("footer.tagMusic"))}</span></div></div></div></footer>`);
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
//# sourceMappingURL=default-Pwnzhqg9.mjs.map
