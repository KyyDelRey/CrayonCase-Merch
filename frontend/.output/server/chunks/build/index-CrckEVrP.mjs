import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { a as useAuthStore, e as useApi, d as useLocale } from './server.mjs';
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
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    useApi();
    const { formatDate } = useFormat();
    const { t } = useLocale();
    const users = ref([]);
    const searchQuery = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs"><div class="w-full sm:flex-1 min-w-0 sm:min-w-[220px] max-w-md"><input${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("admin.user.searchPlaceholder"))} class="nb-input py-2 text-xs"></div><div class="font-mono font-bold text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.user.totalUsers"))}: <strong class="text-[var(--text-main)]">${ssrInterpolate(unref(users).length)}</strong></div></div><div class="nb-card overflow-hidden"><div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region"${ssrRenderAttr("aria-label", unref(t)("admin.user.tableAria"))}><table class="w-full min-w-[800px] text-left border-collapse"><thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase"><tr><th class="p-4">${ssrInterpolate(unref(t)("admin.user.colId"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.user.colName"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.user.colEmail"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.user.colPhone"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.user.colAddress"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.user.colRole"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.user.colJoined"))}</th></tr></thead><tbody class="divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
      ssrRenderList(unref(users), (u) => {
        _push(`<tr class="hover:bg-[var(--bg-muted)]/50 transition-colors"><td class="p-4 font-mono font-bold">${ssrInterpolate(u.id)}</td><td class="p-4 font-bold flex items-center gap-2.5"><div class="w-7 h-7 bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] flex items-center justify-center font-mono font-bold text-xs flex-shrink-0">${ssrInterpolate(u.name.charAt(0).toUpperCase())}</div><span>${ssrInterpolate(u.name)}</span></td><td class="p-4 font-mono text-[var(--text-muted)] whitespace-nowrap">${ssrInterpolate(u.email)}</td><td class="p-4 font-mono whitespace-nowrap">${ssrInterpolate(u.phone || "-")}</td><td class="p-4 max-w-xs truncate"${ssrRenderAttr("title", u.address)}>${ssrInterpolate(u.address || "-")}</td><td class="p-4"><span class="${ssrRenderClass([u.role === "admin" ? "bg-[#6C9CE6] text-[#0F172A]" : "bg-[#7DD3FC] text-[#0F172A]", "nb-sticker"])}">${ssrInterpolate(u.role === "admin" ? unref(t)("admin.user.roleAdmin") : unref(t)("admin.user.roleUser"))}</span></td><td class="p-4 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap">${ssrInterpolate(unref(formatDate)(u.created_at))}</td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(users).length === 0) {
        _push(`<tr><td colspan="7" class="p-12 text-center font-mono text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.user.noUsers"))}</td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/user/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CrckEVrP.mjs.map
