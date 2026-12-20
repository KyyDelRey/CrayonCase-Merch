import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { Sun, Moon } from 'lucide-vue-next';
import { f as useTheme, d as useLocale } from './server.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ThemeToggle",
  __ssrInlineRender: true,
  setup(__props) {
    const { isDark } = useTheme();
    const { t } = useLocale();
    const label = computed(
      () => isDark.value ? t("theme.switchToLight") : t("theme.switchToDark")
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        "aria-label": unref(label),
        title: unref(label),
        class: "nb-btn-white h-10 px-2.5 sm:px-3 flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold whitespace-nowrap"
      }, _attrs))}>`);
      if (unref(isDark)) {
        _push(ssrRenderComponent(unref(Sun), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      } else {
        _push(ssrRenderComponent(unref(Moon), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      }
      _push(`<span class="hidden sm:inline">${ssrInterpolate(unref(isDark) ? unref(t)("theme.light") : unref(t)("theme.dark"))}</span></button>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ThemeToggle.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "LanguageToggle",
  __ssrInlineRender: true,
  setup(__props) {
    const { locale, t } = useLocale();
    const ariaLabel = computed(
      () => locale.value === "en" ? t("nav.switchToId") : t("nav.switchToEn")
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        "aria-label": unref(ariaLabel),
        title: unref(ariaLabel),
        class: "nb-btn-white h-10 px-2 flex items-center justify-center gap-1 font-mono text-[11px] font-bold whitespace-nowrap"
      }, _attrs))}><span class="${ssrRenderClass(
        unref(locale) === "en" ? "bg-[#FDE047] text-[#0F172A] border-2 border-[var(--border-main)] px-1 leading-none" : "px-1 leading-none text-[var(--text-muted)]"
      )}"> EN </span><span aria-hidden="true" class="opacity-40">/</span><span class="${ssrRenderClass(
        unref(locale) === "id" ? "bg-[#FDE047] text-[#0F172A] border-2 border-[var(--border-main)] px-1 leading-none" : "px-1 leading-none text-[var(--text-muted)]"
      )}"> ID </span></button>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LanguageToggle.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main$1 as _, _sfc_main as a };
//# sourceMappingURL=LanguageToggle-BCa5QG36.mjs.map
