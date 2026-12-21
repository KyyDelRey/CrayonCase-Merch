import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
import { a as useAuthStore, e as useApi, c as useToast, d as useLocale } from './server.mjs';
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
    const { formatRupiah } = useFormat();
    useToast();
    const { t } = useLocale();
    const transactions = ref([]);
    const searchQuery = ref("");
    const selectedStatus = ref("all");
    const statusModalOpen = ref(false);
    const detailModalOpen = ref(false);
    const activeTransaction = ref(null);
    const newStatus = ref("pending");
    const trackingNumber = ref("");
    const trackingError = ref("");
    ref(false);
    const displayTracking = (value) => {
      const trimmed = (value || "").trim();
      return trimmed || "\u2014";
    };
    const statusLabel = (status) => {
      switch (status) {
        case "pending":
          return t("status.orderPending");
        case "processing":
          return t("status.orderProcessing");
        case "shipped":
          return t("status.orderShipped");
        case "completed":
          return t("status.orderCompleted");
        case "cancelled":
          return t("status.orderCancelled");
        default:
          return status;
      }
    };
    const getStatusBadgeClass = (status) => {
      switch (status) {
        case "pending":
          return "bg-[#FDE047] text-[#0F172A]";
        case "processing":
          return "bg-[#7DD3FC] text-[#0F172A]";
        case "shipped":
          return "bg-[#6C9CE6] text-[#0F172A]";
        case "completed":
          return "bg-[#86EFAC] text-[#0F172A]";
        case "cancelled":
          return "bg-[#FDA4AF] text-[#0F172A]";
        default:
          return "bg-[var(--bg-surface)] text-[var(--text-main)]";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs"><div class="w-full sm:flex-1 min-w-0 sm:min-w-[240px] max-w-md"><input${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("admin.transaction.searchPlaceholder"))} class="nb-input py-2 text-xs"></div><div class="flex max-w-full flex-wrap items-center gap-2.5"><span class="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.transaction.statusLabel"))}</span><select${ssrRenderAttr("aria-label", unref(t)("admin.transaction.filterAria"))} class="nb-input py-2 text-xs font-mono font-bold uppercase w-auto"><option value="all"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "all") : ssrLooseEqual(unref(selectedStatus), "all")) ? " selected" : ""}>${ssrInterpolate(unref(t)("admin.transaction.allStatus"))}</option><option value="pending" class="bg-[#FDE047] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "pending") : ssrLooseEqual(unref(selectedStatus), "pending")) ? " selected" : ""}>${ssrInterpolate(unref(t)("status.pending"))}</option><option value="processing" class="bg-[#7DD3FC] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "processing") : ssrLooseEqual(unref(selectedStatus), "processing")) ? " selected" : ""}>${ssrInterpolate(unref(t)("status.processing"))}</option><option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "shipped") : ssrLooseEqual(unref(selectedStatus), "shipped")) ? " selected" : ""}>${ssrInterpolate(unref(t)("status.shipped"))}</option><option value="completed" class="bg-[#86EFAC] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "completed") : ssrLooseEqual(unref(selectedStatus), "completed")) ? " selected" : ""}>${ssrInterpolate(unref(t)("status.completed"))}</option><option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "cancelled") : ssrLooseEqual(unref(selectedStatus), "cancelled")) ? " selected" : ""}>${ssrInterpolate(unref(t)("status.cancelled"))}</option></select></div></div><div class="nb-card overflow-hidden"><div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region"${ssrRenderAttr("aria-label", unref(t)("admin.transaction.tableAria"))}><table class="w-full min-w-[1120px] text-left border-collapse"><thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase"><tr><th class="p-4 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.transaction.colInvoice"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.transaction.colCustomer"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.transaction.colAddress"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.transaction.colPayment"))}</th><th class="p-4 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.transaction.colTracking"))}</th><th class="p-4 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.transaction.colGrandTotal"))}</th><th class="p-4 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.transaction.colStatus"))}</th><th class="p-4 text-right whitespace-nowrap">${ssrInterpolate(unref(t)("admin.transaction.colActions"))}</th></tr></thead><tbody class="divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
      ssrRenderList(unref(transactions), (trx) => {
        _push(`<tr class="hover:bg-[var(--bg-muted)]/50 transition-colors"><td class="p-4 font-mono font-bold whitespace-nowrap">${ssrInterpolate(trx.invoice_number)}</td><td class="p-4"><div class="font-bold">${ssrInterpolate(trx.customer_name)}</div><div class="font-mono text-[10px] text-[var(--text-muted)]">${ssrInterpolate(trx.customer_phone)}</div></td><td class="p-4 max-w-xs truncate"${ssrRenderAttr("title", trx.shipping_address)}>${ssrInterpolate(trx.shipping_address)}</td><td class="p-4"><div class="font-bold">${ssrInterpolate(trx.payment_method)}</div><div class="font-mono text-[10px] text-[var(--text-muted)]">${ssrInterpolate(trx.shipping_method)}</div></td><td class="p-4 whitespace-nowrap font-mono text-[11px]">`);
        if (trx.tracking_number && trx.tracking_number.trim()) {
          _push(`<span${ssrRenderAttr("title", trx.tracking_number.trim())} class="inline-block max-w-[180px] truncate align-middle border-2 border-[var(--border-main)] bg-[var(--bg-muted)] px-2 py-1 font-bold text-[var(--text-main)]">${ssrInterpolate(trx.tracking_number.trim())}</span>`);
        } else {
          _push(`<span class="font-bold text-[var(--text-muted)]">\u2014</span>`);
        }
        _push(`</td><td class="p-4 font-mono font-bold whitespace-nowrap">${ssrInterpolate(unref(formatRupiah)(trx.grand_total))}</td><td class="p-4 whitespace-nowrap"><span class="${ssrRenderClass([getStatusBadgeClass(trx.status), "nb-sticker"])}">${ssrInterpolate(statusLabel(trx.status))}</span></td><td class="p-4 text-right whitespace-nowrap space-x-2"><button type="button" class="nb-btn-white px-3 py-1.5 text-[11px]">${ssrInterpolate(unref(t)("admin.transaction.detail"))}</button><button type="button"${ssrIncludeBooleanAttr(trx.status === "cancelled") ? " disabled" : ""} class="nb-btn-yellow px-3 py-1.5 text-[11px]">${ssrInterpolate(unref(t)("admin.transaction.status"))}</button></td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(transactions).length === 0) {
        _push(`<tr><td colspan="8" class="p-12 text-center font-mono text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.transaction.noTransactions"))}</td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div>`);
      if (unref(statusModalOpen) && unref(activeTransaction)) {
        _push(`<div class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"><div class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs"><div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><div class="min-w-0"><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(t)("admin.transaction.updateTitle"))}</h3><p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(activeTransaction).invoice_number)}</p></div><button type="button" class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"${ssrRenderAttr("aria-label", unref(t)("admin.transaction.closeStatusAria"))}> \u2715 </button></div><div><label for="order-status-select" class="block font-mono font-bold uppercase mb-1.5">${ssrInterpolate(unref(t)("admin.transaction.selectStatus"))}</label><select id="order-status-select" class="${ssrRenderClass([getStatusBadgeClass(unref(newStatus)), "w-full min-h-11 border-[3px] border-[var(--border-main)] px-3.5 py-2.5 font-mono font-bold uppercase text-xs"])}"><option value="pending" class="bg-[#FDE047] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "pending") : ssrLooseEqual(unref(newStatus), "pending")) ? " selected" : ""}>${ssrInterpolate(statusLabel("pending"))}</option><option value="processing" class="bg-[#7DD3FC] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "processing") : ssrLooseEqual(unref(newStatus), "processing")) ? " selected" : ""}>${ssrInterpolate(statusLabel("processing"))}</option><option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "shipped") : ssrLooseEqual(unref(newStatus), "shipped")) ? " selected" : ""}>${ssrInterpolate(statusLabel("shipped"))}</option><option value="completed" class="bg-[#86EFAC] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "completed") : ssrLooseEqual(unref(newStatus), "completed")) ? " selected" : ""}>${ssrInterpolate(statusLabel("completed"))}</option><option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "cancelled") : ssrLooseEqual(unref(newStatus), "cancelled")) ? " selected" : ""}>${ssrInterpolate(statusLabel("cancelled"))}</option></select></div><div class="${ssrRenderClass([unref(newStatus) === "shipped" ? "bg-[#FDE047]/20 shadow-[4px_4px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)]", "space-y-1.5 border-2 p-3 transition-all"])}" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><label for="order-tracking-input" class="flex flex-wrap items-center justify-between gap-2 font-mono font-bold uppercase"><span>${ssrInterpolate(unref(t)("admin.transaction.trackingNumberLabel"))}</span>`);
        if (unref(newStatus) === "shipped") {
          _push(`<span class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">${ssrInterpolate(unref(t)("admin.transaction.shippedTrackingBadge"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</label><div class="flex flex-wrap items-stretch gap-2"><input id="order-tracking-input"${ssrRenderAttr("value", unref(trackingNumber))} type="text" autocomplete="off"${ssrRenderAttr("placeholder", unref(t)("admin.transaction.trackingPlaceholder"))}${ssrRenderAttr("aria-invalid", Boolean(unref(trackingError)))} aria-describedby="order-tracking-hint" class="${ssrRenderClass([unref(trackingError) ? "!border-[#FDA4AF]" : "", "nb-input flex-1 min-w-0 w-auto"])}">`);
        if (unref(newStatus) === "shipped") {
          _push(`<button type="button"${ssrRenderAttr("aria-label", unref(t)("admin.transaction.autoAria"))} class="nb-btn-white shrink-0 px-3 py-2 font-mono text-[10px] font-bold">${ssrInterpolate(unref(t)("admin.transaction.auto"))}</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><p id="order-tracking-hint" class="${ssrRenderClass([unref(trackingError) ? "inline-block border-2 border-[var(--border-main)] bg-[#FDA4AF] px-2 py-1 font-bold text-[#0F172A]" : "text-[var(--text-muted)]", "font-mono text-[10px] leading-relaxed"])}">${ssrInterpolate(unref(trackingError) || (unref(newStatus) === "shipped" ? unref(t)("admin.transaction.trackingShippedHint") : unref(t)("admin.transaction.trackingHint")))}</p>`);
        if (unref(newStatus) === "shipped" && !unref(trackingError)) {
          _push(`<p class="font-mono text-[10px] leading-relaxed" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("admin.transaction.autoTrackingHint"))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2"><button type="button" class="nb-btn-white px-4 py-2 text-xs">${ssrInterpolate(unref(t)("common.cancel"))}</button><button type="button" class="nb-btn-yellow px-5 py-2 text-xs">${ssrInterpolate(unref(t)("admin.transaction.saveStatus"))}</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(detailModalOpen) && unref(activeTransaction)) {
        _push(`<div class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"><div class="nb-card nb-modal-panel max-w-xl w-full p-4 sm:p-6 space-y-4 text-xs"><div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><div class="min-w-0"><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(t)("admin.transaction.detailTitle"))}</h3><p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(activeTransaction).invoice_number)}</p></div><button type="button" class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"${ssrRenderAttr("aria-label", unref(t)("admin.transaction.closeDetailsAria"))}> \u2715 </button></div><div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3 space-y-1"><p class="font-bold">${ssrInterpolate(unref(activeTransaction).customer_name)} (${ssrInterpolate(unref(activeTransaction).customer_phone)})</p><p>${ssrInterpolate(unref(activeTransaction).shipping_address)}</p>`);
        if (unref(activeTransaction).notes) {
          _push(`<p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.transaction.note"))}: &quot;${ssrInterpolate(unref(activeTransaction).notes)}&quot; </p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="border-2 p-3 shadow-[3px_3px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "border-color": "var(--border-main)" })}"><p class="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.transaction.trackingNumberLabel"))}</p><p class="font-mono font-bold text-sm [overflow-wrap:anywhere]">${ssrInterpolate(displayTracking(unref(activeTransaction).tracking_number))}</p></div><div class="border-2 border-[var(--border-main)] divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
        ssrRenderList(unref(activeTransaction).items, (item) => {
          _push(`<div class="p-3 flex flex-wrap items-center justify-between gap-3"><div><p class="font-bold">${ssrInterpolate(item.product_name)}</p>`);
          if (item.size) {
            _push(`<p class="font-mono text-xs font-bold">${ssrInterpolate(unref(t)("common.sizeLabel", { size: item.size }))}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<p class="font-mono text-[10px] text-[var(--text-muted)]">${ssrInterpolate(item.quantity)} \xD7 ${ssrInterpolate(unref(formatRupiah)(item.product_price))}</p></div><span class="font-mono font-bold">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</span></div>`);
        });
        _push(`<!--]--></div><div class="bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] p-3 flex flex-wrap justify-between gap-2 font-mono font-bold text-sm"><span>${ssrInterpolate(unref(t)("checkout.grandTotal"))}</span><span>${ssrInterpolate(unref(formatRupiah)(unref(activeTransaction).grand_total))}</span></div><div class="flex justify-end"><button type="button" class="nb-btn-white px-5 py-2 text-xs">${ssrInterpolate(unref(t)("admin.transaction.close"))}</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/transaksi/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CTQtXj6k.mjs.map
