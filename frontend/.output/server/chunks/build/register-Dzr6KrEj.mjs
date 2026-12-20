import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { _ as _sfc_main$1, a as _sfc_main$2 } from './LanguageToggle-BCa5QG36.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createVNode, createTextVNode, unref, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { a as useAuthStore, f as useTheme, d as useLocale } from './server.mjs';
import { u as usePhoneInput } from './usePhoneInput-B-fAGFMV.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'lucide-vue-next';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'pinia';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "register",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    useTheme();
    const { t, translateError } = useLocale();
    const name = ref("");
    const email = ref("");
    const phone = ref("");
    const { phoneError } = usePhoneInput(phone);
    const address = ref("");
    const password = ref("");
    const confirmPassword = ref("");
    const loading = ref(false);
    const errorKey = ref("");
    const errorSource = ref(null);
    const errorFallbackKey = ref("auth.registerFailed");
    const hasError = ref(false);
    const errorMessage = computed(() => {
      if (errorKey.value) return t(errorKey.value);
      return hasError.value ? translateError(errorSource.value, errorFallbackKey.value) : "";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ThemeToggle = _sfc_main$1;
      const _component_LanguageToggle = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-halftone text-[var(--text-main)] flex flex-col justify-between transition-colors duration-150" }, _attrs))}><header class="bg-[var(--bg-surface)] border-b-[3px] border-[var(--border-main)] py-3.5"><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="px-2.5 py-1.5 bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] sm:shadow-[3px_3px_0px_var(--shadow-btn)] font-display text-base sm:text-lg uppercase leading-none"${_scopeId}> CRAYON<span class="block sm:inline"${_scopeId}>//CASE</span></div>`);
          } else {
            return [
              createVNode("div", { class: "px-2.5 py-1.5 bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] sm:shadow-[3px_3px_0px_var(--shadow-btn)] font-display text-base sm:text-lg uppercase leading-none" }, [
                createTextVNode(" CRAYON"),
                createVNode("span", { class: "block sm:inline" }, "//CASE")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex flex-wrap items-center gap-2 sm:gap-2.5">`);
      _push(ssrRenderComponent(_component_ThemeToggle, null, null, _parent));
      _push(ssrRenderComponent(_component_LanguageToggle, null, null, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "nb-btn-white inline-flex items-center justify-center h-10 px-2 sm:px-4 text-[11px] sm:text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("auth.signInArrow"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("auth.signInArrow")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></header><main class="flex-1 min-w-0 flex items-center justify-center px-4 py-8 sm:py-10"><div class="nb-card w-full max-w-md overflow-hidden"><div class="bg-[#7DD3FC] text-[#0F172A] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3"><div><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-1">${ssrInterpolate(unref(t)("auth.newFanClub"))}</span><h1 class="font-display text-2xl uppercase tracking-tight">${ssrInterpolate(unref(t)("auth.joinCrew"))}</h1></div><span class="font-mono text-xs font-bold bg-[#0F172A] text-[#7DD3FC] px-2.5 py-1">${ssrInterpolate(unref(t)("auth.free"))}</span></div><div class="p-4 sm:p-8 space-y-4">`);
      if (unref(errorMessage)) {
        _push(`<div role="alert" class="bg-[#FDA4AF] text-[#0F172A] border-[3px] border-[var(--border-main)] p-3 text-xs font-bold">${ssrInterpolate(unref(errorMessage))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form class="space-y-3.5 text-xs"><div><label for="reg-name" class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("auth.fullName"))}</label><input id="reg-name"${ssrRenderAttr("value", unref(name))} type="text" required${ssrRenderAttr("placeholder", unref(t)("auth.fullNamePlaceholder"))} class="nb-input text-sm"></div><div><label for="reg-email" class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("auth.emailAddress"))}</label><input id="reg-email"${ssrRenderAttr("value", unref(email))} type="email" required placeholder="crew@crayoncase.id" class="nb-input text-sm"></div><div><label for="reg-phone" class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("auth.phoneNumber"))}</label><input id="reg-phone"${ssrRenderAttr("value", unref(phone))} type="tel" inputmode="numeric" autocomplete="tel"${ssrRenderAttr("aria-invalid", !!unref(phoneError))}${ssrRenderAttr("aria-describedby", unref(phoneError) ? "reg-phone-error" : void 0)}${ssrRenderAttr("placeholder", unref(t)("auth.phonePlaceholder"))} class="nb-input text-sm font-mono">`);
      if (unref(phoneError)) {
        _push(`<p id="reg-phone-error" role="alert" class="mt-2 border-2 border-[var(--border-main)] bg-[#FDA4AF] text-[#0F172A] p-2 font-bold shadow-[2px_2px_0px_var(--shadow-btn)]">${ssrInterpolate(unref(phoneError))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div><label for="reg-address" class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("auth.address"))}</label><input id="reg-address"${ssrRenderAttr("value", unref(address))} type="text"${ssrRenderAttr("placeholder", unref(t)("auth.addressPlaceholder"))} class="nb-input text-sm"></div><div><label for="reg-password" class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("auth.password"))}</label><input id="reg-password"${ssrRenderAttr("value", unref(password))} type="password" minlength="6" required${ssrRenderAttr("placeholder", unref(t)("auth.passwordMinPlaceholder"))} class="nb-input text-sm"></div><div><label for="reg-confirm" class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("auth.confirmPassword"))}</label><input id="reg-confirm"${ssrRenderAttr("value", unref(confirmPassword))} type="password" required${ssrRenderAttr("placeholder", unref(t)("auth.confirmPlaceholder"))} class="nb-input text-sm"></div><button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="nb-btn-yellow w-full py-3.5 text-xs mt-2">`);
      if (unref(loading)) {
        _push(`<span>${ssrInterpolate(unref(t)("auth.creatingAccount"))}</span>`);
      } else {
        _push(`<span>${ssrInterpolate(unref(t)("auth.createAccount"))}</span>`);
      }
      _push(`</button></form><div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 text-center text-xs font-medium">${ssrInterpolate(unref(t)("auth.alreadyHave"))} `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/login",
        class: "font-bold underline hover:text-[#6C9CE6] ml-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("auth.signInArrow"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("auth.signInArrow")), 1)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=register-Dzr6KrEj.mjs.map
