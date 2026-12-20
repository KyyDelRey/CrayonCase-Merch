import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass, ssrRenderComponent, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';
import { g as useRoute, a as useAuthStore, e as useApi, d as useLocale, f as useTheme } from './server.mjs';
import { _ as _sfc_main$1, a as _sfc_main$2 } from './LanguageToggle-BCa5QG36.mjs';
import { u as useMobileDrawer } from './useMobileDrawer-DhFTciqN.mjs';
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
import 'lucide-vue-next';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "admin",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const authStore = useAuthStore();
    useApi();
    const { t } = useLocale();
    useTheme();
    const {
      isOpen: mobileDrawerOpen,
      isDesktop
    } = useMobileDrawer(1024);
    const pendingCount = ref(0);
    const pageTitle = computed(() => {
      if (route.path.startsWith("/admin/transaksi")) return t("admin.pageOrders");
      if (route.path.startsWith("/admin/product")) return t("admin.pageProduct");
      if (route.path.startsWith("/admin/kategori")) return t("admin.pageCategory");
      if (route.path.startsWith("/admin/user")) return t("admin.pageUser");
      return t("admin.pageOverview");
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen min-w-0 bg-[var(--bg-canvas)] text-[var(--text-main)] flex transition-colors duration-150" }, _attrs))}>`);
      if (unref(mobileDrawerOpen)) {
        _push(`<div class="fixed inset-0 bg-[#0F172A]/70 z-40 lg:hidden"></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<aside id="admin-mobile-menu"${ssrRenderAttr("role", unref(isDesktop) ? void 0 : "dialog")}${ssrRenderAttr("aria-modal", unref(mobileDrawerOpen) ? true : void 0)}${ssrRenderAttr("aria-label", unref(t)("admin.adminNavAria"))}${ssrIncludeBooleanAttr(!unref(mobileDrawerOpen) && !unref(isDesktop)) ? " inert" : ""} tabindex="-1" class="${ssrRenderClass([
        "fixed lg:sticky top-0 left-0 z-50 h-[100dvh] lg:h-screen w-72 max-w-[calc(100vw-2rem)] lg:w-64 bg-[var(--bg-surface)] border-r-[3px] border-[var(--border-main)] flex flex-col justify-between transition-transform duration-200 flex-shrink-0 focus:outline-none",
        unref(mobileDrawerOpen) ? "translate-x-0 visible" : "-translate-x-full invisible lg:visible lg:translate-x-0"
      ])}"><div class="overflow-y-auto overscroll-contain flex-1 min-h-0"><div class="p-4 border-b-[3px] border-[var(--border-main)] bg-[#6C9CE6] text-[#0F172A] flex items-center justify-between gap-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        class: "block"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="font-display text-lg uppercase tracking-tight block leading-none"${_scopeId}> CRAYON//ADMIN </span><span class="font-mono text-[10px] font-bold uppercase tracking-wider block mt-1"${_scopeId}>${ssrInterpolate(unref(t)("admin.portalBrand"))}</span>`);
          } else {
            return [
              createVNode("span", { class: "font-display text-lg uppercase tracking-tight block leading-none" }, " CRAYON//ADMIN "),
              createVNode("span", { class: "font-mono text-[10px] font-bold uppercase tracking-wider block mt-1" }, toDisplayString(unref(t)("admin.portalBrand")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="lg:hidden w-11 h-11 shrink-0 bg-[#6C9CE6] border-2 border-[#0F172A] font-bold text-xs flex items-center justify-center"${ssrRenderAttr("aria-label", unref(t)("admin.closeSidebar"))}> \u2715 </button></div><nav class="p-3.5 space-y-5 text-xs"><div><div class="px-2 pb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.analytics"))}</div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin",
        onClick: ($event) => mobileDrawerOpen.value = false,
        class: [
          "flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all",
          unref(route).path === "/admin" ? "bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]" : "border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(unref(t)("admin.overview"))}</span><span class="font-mono text-[10px]"${_scopeId}>01</span>`);
          } else {
            return [
              createVNode("span", null, toDisplayString(unref(t)("admin.overview")), 1),
              createVNode("span", { class: "font-mono text-[10px]" }, "01")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="space-y-1.5"><div class="px-2 pb-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.storeManagement"))}</div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/transaksi",
        onClick: ($event) => mobileDrawerOpen.value = false,
        class: [
          "flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all",
          unref(route).path.startsWith("/admin/transaksi") ? "bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]" : "border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(unref(t)("admin.navOrders"))}</span>`);
            if (unref(pendingCount) > 0) {
              _push2(`<span class="font-mono text-[10px] font-bold bg-[#FDA4AF] text-[#0F172A] border border-[#0F172A] px-1.5 py-0.5 leading-none"${_scopeId}>${ssrInterpolate(unref(pendingCount))}</span>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              createVNode("span", null, toDisplayString(unref(t)("admin.navOrders")), 1),
              unref(pendingCount) > 0 ? (openBlock(), createBlock("span", {
                key: 0,
                class: "font-mono text-[10px] font-bold bg-[#FDA4AF] text-[#0F172A] border border-[#0F172A] px-1.5 py-0.5 leading-none"
              }, toDisplayString(unref(pendingCount)), 1)) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/product",
        onClick: ($event) => mobileDrawerOpen.value = false,
        class: [
          "flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all",
          unref(route).path.startsWith("/admin/product") ? "bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]" : "border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(unref(t)("admin.merchCatalog"))}</span><span class="font-mono text-[10px]"${_scopeId}>SKU</span>`);
          } else {
            return [
              createVNode("span", null, toDisplayString(unref(t)("admin.merchCatalog")), 1),
              createVNode("span", { class: "font-mono text-[10px]" }, "SKU")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/kategori",
        onClick: ($event) => mobileDrawerOpen.value = false,
        class: [
          "flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all",
          unref(route).path.startsWith("/admin/kategori") ? "bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]" : "border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(unref(t)("admin.categories"))}</span><span class="font-mono text-[10px]"${_scopeId}>TAG</span>`);
          } else {
            return [
              createVNode("span", null, toDisplayString(unref(t)("admin.categories")), 1),
              createVNode("span", { class: "font-mono text-[10px]" }, "TAG")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/user",
        onClick: ($event) => mobileDrawerOpen.value = false,
        class: [
          "flex items-center justify-between px-3 py-2.5 border-2 font-bold uppercase transition-all",
          unref(route).path.startsWith("/admin/user") ? "bg-[#6C9CE6] text-[#0F172A] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)]" : "border-transparent hover:border-[var(--border-main)] hover:bg-[var(--bg-muted)]"
        ]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(unref(t)("admin.crewFans"))}</span><span class="font-mono text-[10px]"${_scopeId}>USR</span>`);
          } else {
            return [
              createVNode("span", null, toDisplayString(unref(t)("admin.crewFans")), 1),
              createVNode("span", { class: "font-mono text-[10px]" }, "USR")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></nav></div><div class="p-3.5 shrink-0 border-t-[3px] border-[var(--border-main)] bg-[var(--bg-muted)] space-y-2.5 text-xs"><div class="bg-[var(--bg-surface)] border-2 border-[var(--border-main)] p-2.5"><span class="font-mono text-[10px] font-bold uppercase text-[var(--text-muted)] block">${ssrInterpolate(unref(t)("admin.loggedInAs"))}</span><span class="font-mono text-[11px] font-bold truncate block">${ssrInterpolate(((_a = unref(authStore).user) == null ? void 0 : _a.email) || "admin@crayoncase.id")}</span></div><div class="grid grid-cols-2 gap-2">`);
      _push(ssrRenderComponent(_sfc_main$1, { class: "w-full" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$2, { class: "w-full" }, null, _parent));
      _push(`</div><div class="grid grid-cols-2 gap-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "nb-btn-yellow py-2 text-center text-[11px]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("admin.viewStore"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("admin.viewStore")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="nb-btn-pink py-2 text-[11px]">${ssrInterpolate(unref(t)("admin.signOut"))}</button></div></div></aside><div class="flex-1 flex flex-col min-w-0"><header class="sticky top-0 z-30 bg-[var(--bg-surface)] border-b-[3px] border-[var(--border-main)] px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3"><div class="flex min-w-0 flex-wrap items-center gap-3"><button type="button" class="lg:hidden nb-btn-white min-h-11 px-2.5 py-1.5 text-xs" aria-controls="admin-mobile-menu"${ssrRenderAttr("aria-expanded", unref(mobileDrawerOpen))}>${ssrInterpolate(unref(t)("admin.adminMenu"))}</button><div class="min-w-0"><h1 class="font-display text-lg sm:text-xl uppercase tracking-tight leading-tight lg:leading-none break-words">${ssrInterpolate(unref(pageTitle))}</h1><p class="font-mono text-[10px] font-bold text-[var(--text-muted)] uppercase mt-1">${ssrInterpolate(unref(t)("admin.portalTagline"))}</p></div></div><div class="flex flex-wrap items-center gap-2.5"><span class="hidden sm:inline-block font-mono text-[11px] font-bold bg-[var(--bg-muted)] border-2 border-[var(--border-main)] px-3 py-1.5">${ssrInterpolate(unref(t)("admin.last30Days"))}</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/product",
        class: "nb-btn-yellow px-4 py-2 text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("admin.newMerch"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("admin.newMerch")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></header><main class="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/admin.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=admin-DhG2YmTz.mjs.map
