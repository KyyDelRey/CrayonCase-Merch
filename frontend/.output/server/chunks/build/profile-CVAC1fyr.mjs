import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { a as useAuthStore, b as useCartStore, d as useLocale } from './server.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "profile",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    const wishlistStore = useWishlistStore();
    const { t } = useLocale();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-halftone py-12 px-4 flex items-center justify-center" }, _attrs))}>`);
      if (!unref(authStore).isAuthenticated) {
        _push(`<div class="nb-card p-5 sm:p-10 max-w-md w-full text-center space-y-4"><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">${ssrInterpolate(unref(t)("common.authRequired"))}</span><h1 class="font-display text-2xl uppercase">${ssrInterpolate(unref(t)("auth.profile.title"))}</h1><p class="text-xs text-[var(--text-muted)]">${ssrInterpolate(unref(t)("auth.profile.desc"))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "nb-btn-yellow inline-block px-8 py-3 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("auth.heroSignIn"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("auth.heroSignIn")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="nb-card w-full max-w-lg overflow-hidden"><div class="bg-[#7DD3FC] text-[#0F172A] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4"><div class="flex min-w-0 items-center gap-3 sm:gap-4"><div class="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-[#6C9CE6] border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)] flex items-center justify-center font-display text-2xl">${ssrInterpolate(((_b = (_a = unref(authStore).user) == null ? void 0 : _a.name) == null ? void 0 : _b.charAt(0).toUpperCase()) || "K")}</div><div class="min-w-0 [overflow-wrap:anywhere]"><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-1">${ssrInterpolate(unref(authStore).isAdmin ? unref(t)("auth.profile.staff") : unref(t)("auth.profile.crew"))}</span><h1 class="font-display text-xl uppercase leading-tight">${ssrInterpolate((_c = unref(authStore).user) == null ? void 0 : _c.name)}</h1></div></div><span class="font-mono text-xs font-bold bg-[#0F172A] text-[#6C9CE6] px-2.5 py-1"> ID #${ssrInterpolate((_d = unref(authStore).user) == null ? void 0 : _d.id)}</span></div><div class="p-4 sm:p-6 space-y-4 text-xs [overflow-wrap:anywhere]"><div class="grid grid-cols-1 gap-3 font-mono"><div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3"><span class="text-[10px] font-bold uppercase text-[var(--text-muted)] block">${ssrInterpolate(unref(t)("auth.profile.email"))}</span><span class="font-bold text-sm">${ssrInterpolate((_e = unref(authStore).user) == null ? void 0 : _e.email)}</span></div><div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3"><span class="text-[10px] font-bold uppercase text-[var(--text-muted)] block">${ssrInterpolate(unref(t)("auth.profile.phone"))}</span><span class="font-bold text-sm">${ssrInterpolate(((_f = unref(authStore).user) == null ? void 0 : _f.phone) || "-")}</span></div><div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3"><span class="text-[10px] font-bold uppercase text-[var(--text-muted)] block">${ssrInterpolate(unref(t)("auth.profile.address"))}</span><span class="font-bold text-sm">${ssrInterpolate(((_g = unref(authStore).user) == null ? void 0 : _g.address) || "-")}</span></div></div><div class="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-3 pt-2">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/orders",
          class: "nb-btn-yellow py-2.5 text-center text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("auth.profile.myOrders"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("auth.profile.myOrders")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/wishlist",
          class: "nb-btn-cyan py-2.5 text-center text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("auth.profile.wishlistCount", { count: unref(wishlistStore).totalCount }))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("auth.profile.wishlistCount", { count: unref(wishlistStore).totalCount })), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/cart",
          class: "nb-btn-white py-2.5 text-center text-xs min-[360px]:col-span-2 sm:col-span-1"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("auth.profile.bagCount", { count: unref(cartStore).totalCount }))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("auth.profile.bagCount", { count: unref(cartStore).totalCount })), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
        if (unref(authStore).isAdmin) {
          _push(`<div class="pt-2">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/admin",
            class: "nb-btn-pink w-full py-2.5 text-center block text-xs"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("auth.profile.openAdmin"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("auth.profile.openAdmin")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 flex justify-end"><button type="button" class="nb-btn-white px-5 py-2 text-xs hover:!bg-[#FDA4AF] hover:!text-[#0F172A]">${ssrInterpolate(unref(t)("auth.profile.signOut"))}</button></div></div></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/profile.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=profile-CVAC1fyr.mjs.map
