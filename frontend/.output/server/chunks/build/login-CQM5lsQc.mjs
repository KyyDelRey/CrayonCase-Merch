import { _ as __nuxt_component_0 } from './TheHeader-C8V7OYJY.mjs';
import { _ as __nuxt_component_0$1 } from './nuxt-link-DV2LXsCM.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { a as useAuthStore, f as useTheme, d as useLocale } from './server.mjs';
import 'lucide-vue-next';
import './wishlist-56NHPood.mjs';
import 'pinia';
import './LanguageToggle-BCa5QG36.mjs';
import './useMobileDrawer-DhFTciqN.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    useTheme();
    const { t, translateError } = useLocale();
    const email = ref("");
    const password = ref("");
    const loading = ref(false);
    const errorSource = ref(null);
    const errorFallbackKey = ref("auth.loginFailed");
    const hasError = ref(false);
    const errorMessage = computed(
      () => hasError.value ? translateError(errorSource.value, errorFallbackKey.value) : ""
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_TheHeader = __nuxt_component_0;
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-halftone text-[var(--text-main)] flex flex-col justify-between transition-colors duration-150" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_TheHeader, null, null, _parent));
      _push(`<main class="flex-1 min-w-0 flex items-center justify-center px-4 py-8 sm:py-12"><div class="nb-card w-full max-w-md overflow-hidden"><div class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3"><div><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-1">${ssrInterpolate(unref(t)("auth.loginTitle"))}</span><h1 class="font-display text-2xl uppercase tracking-tight">${ssrInterpolate(unref(t)("auth.signIn"))}</h1></div><span class="font-mono text-xs font-bold bg-[#0F172A] text-[#6C9CE6] px-2.5 py-1"> 2026 </span></div><div class="p-4 sm:p-8 space-y-5">`);
      if (unref(errorMessage)) {
        _push(`<div class="bg-[#FDA4AF] text-[#0F172A] border-[3px] border-[var(--border-main)] p-3 text-xs font-bold">${ssrInterpolate(unref(errorMessage))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="space-y-4 text-xs"><div><label for="login-email" class="block font-mono font-bold uppercase mb-1.5">${ssrInterpolate(unref(t)("auth.emailAddress"))}</label><input id="login-email"${ssrRenderAttr("value", unref(email))} type="email" required${ssrRenderAttr("placeholder", unref(t)("auth.emailPlaceholder"))} class="nb-input text-sm"></div><div><label for="login-password" class="block font-mono font-bold uppercase mb-1.5">${ssrInterpolate(unref(t)("auth.password"))}</label><input id="login-password"${ssrRenderAttr("value", unref(password))} type="password" required${ssrRenderAttr("placeholder", unref(t)("auth.passwordPlaceholder"))} class="nb-input text-sm"></div><button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="nb-btn-yellow w-full py-3.5 text-xs mt-2">`);
      if (unref(loading)) {
        _push(`<span>${ssrInterpolate(unref(t)("auth.signingIn"))}</span>`);
      } else {
        _push(`<span>${ssrInterpolate(unref(t)("auth.signInBtn"))}</span>`);
      }
      _push(`</button></form><div class="bg-[var(--bg-muted)] border-[3px] border-[var(--border-main)] p-4 space-y-2.5 text-xs"><p class="font-mono font-bold uppercase text-[11px]">${ssrInterpolate(unref(t)("auth.quickAccounts"))}</p><div class="flex flex-col min-[360px]:flex-row gap-2"><button type="button" class="nb-btn-cyan flex-1 py-2 text-[11px]">${ssrInterpolate(unref(t)("auth.demoAdmin"))}</button><button type="button" class="nb-btn-white flex-1 py-2 text-[11px]">${ssrInterpolate(unref(t)("auth.demoCrew"))}</button></div></div><div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 text-center text-xs font-medium">${ssrInterpolate(unref(t)("auth.newHere"))} `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/register",
        class: "font-bold underline hover:text-[#6C9CE6] ml-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("auth.createAccountLink"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("auth.createAccountLink")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></main><footer class="bg-[var(--bg-surface)] text-[var(--text-muted)] border-t-[3px] border-[var(--border-main)] px-4 py-4 text-center font-mono text-[11px]"> \xA9 2026 <span class="text-[#6C9CE6] font-bold">CRAYON CASE</span>. ${ssrInterpolate(unref(t)("auth.rights"))}</footer></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=login-CQM5lsQc.mjs.map
