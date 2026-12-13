import { defineComponent, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { u as useAuthStore, c as useApi, b as useToast } from './server.mjs';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';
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
    const transactions = ref([]);
    const searchQuery = ref("");
    const selectedStatus = ref("all");
    const statusModalOpen = ref(false);
    const detailModalOpen = ref(false);
    const activeTransaction = ref(null);
    const newStatus = ref("pending");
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
    ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs"><div class="w-full sm:flex-1 min-w-0 sm:min-w-[240px] max-w-md"><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Search by invoice number or customer name..." class="nb-input py-2 text-xs"></div><div class="flex max-w-full flex-wrap items-center gap-2.5"><span class="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]"> STATUS: </span><select aria-label="Filter order status" class="nb-input py-2 text-xs font-mono font-bold uppercase w-auto"><option value="all"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "all") : ssrLooseEqual(unref(selectedStatus), "all")) ? " selected" : ""}>ALL STATUS</option><option value="pending" class="bg-[#FDE047] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "pending") : ssrLooseEqual(unref(selectedStatus), "pending")) ? " selected" : ""}>PENDING</option><option value="processing" class="bg-[#7DD3FC] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "processing") : ssrLooseEqual(unref(selectedStatus), "processing")) ? " selected" : ""}>PROCESSING</option><option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "shipped") : ssrLooseEqual(unref(selectedStatus), "shipped")) ? " selected" : ""}>SHIPPED</option><option value="completed" class="bg-[#86EFAC] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "completed") : ssrLooseEqual(unref(selectedStatus), "completed")) ? " selected" : ""}>COMPLETED</option><option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedStatus)) ? ssrLooseContain(unref(selectedStatus), "cancelled") : ssrLooseEqual(unref(selectedStatus), "cancelled")) ? " selected" : ""}>CANCELLED</option></select></div></div><div class="nb-card overflow-hidden"><div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" aria-label="Orders table, scroll horizontally"><table class="w-full min-w-[960px] text-left border-collapse"><thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase"><tr><th class="p-4 whitespace-nowrap">Invoice</th><th class="p-4">Customer</th><th class="p-4">Shipping Address</th><th class="p-4">Payment &amp; Courier</th><th class="p-4 whitespace-nowrap">Grand Total</th><th class="p-4 whitespace-nowrap">Status</th><th class="p-4 text-right whitespace-nowrap">Actions</th></tr></thead><tbody class="divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
      ssrRenderList(unref(transactions), (t) => {
        _push(`<tr class="hover:bg-[var(--bg-muted)]/50 transition-colors"><td class="p-4 font-mono font-bold whitespace-nowrap">${ssrInterpolate(t.invoice_number)}</td><td class="p-4"><div class="font-bold">${ssrInterpolate(t.customer_name)}</div><div class="font-mono text-[10px] text-[var(--text-muted)]">${ssrInterpolate(t.customer_phone)}</div></td><td class="p-4 max-w-xs truncate"${ssrRenderAttr("title", t.shipping_address)}>${ssrInterpolate(t.shipping_address)}</td><td class="p-4"><div class="font-bold">${ssrInterpolate(t.payment_method)}</div><div class="font-mono text-[10px] text-[var(--text-muted)]">${ssrInterpolate(t.shipping_method)}</div></td><td class="p-4 font-mono font-bold whitespace-nowrap">${ssrInterpolate(unref(formatRupiah)(t.grand_total))}</td><td class="p-4 whitespace-nowrap"><span class="${ssrRenderClass([getStatusBadgeClass(t.status), "nb-sticker"])}">${ssrInterpolate(t.status)}</span></td><td class="p-4 text-right whitespace-nowrap space-x-2"><button type="button" class="nb-btn-white px-3 py-1.5 text-[11px]"> DETAIL </button><button type="button"${ssrIncludeBooleanAttr(t.status === "cancelled") ? " disabled" : ""} class="nb-btn-yellow px-3 py-1.5 text-[11px]"> STATUS </button></td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(transactions).length === 0) {
        _push(`<tr><td colspan="7" class="p-12 text-center font-mono text-[var(--text-muted)]"> No transactions match the current filter. </td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div>`);
      if (unref(statusModalOpen) && unref(activeTransaction)) {
        _push(`<div class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"><div class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs"><div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><div class="min-w-0"><h3 class="font-display text-base uppercase">UPDATE ORDER STATUS</h3><p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(activeTransaction).invoice_number)}</p></div><button type="button" class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold" aria-label="Close status form"> \u2715 </button></div><div><label for="order-status-select" class="block font-mono font-bold uppercase mb-1.5"> Select Status </label><select id="order-status-select" class="${ssrRenderClass([getStatusBadgeClass(unref(newStatus)), "w-full min-h-11 border-[3px] border-[var(--border-main)] px-3.5 py-2.5 font-mono font-bold uppercase text-xs"])}"><option value="pending" class="bg-[#FDE047] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "pending") : ssrLooseEqual(unref(newStatus), "pending")) ? " selected" : ""}>pending</option><option value="processing" class="bg-[#7DD3FC] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "processing") : ssrLooseEqual(unref(newStatus), "processing")) ? " selected" : ""}>processing</option><option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "shipped") : ssrLooseEqual(unref(newStatus), "shipped")) ? " selected" : ""}>shipped</option><option value="completed" class="bg-[#86EFAC] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "completed") : ssrLooseEqual(unref(newStatus), "completed")) ? " selected" : ""}>completed</option><option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]"${ssrIncludeBooleanAttr(Array.isArray(unref(newStatus)) ? ssrLooseContain(unref(newStatus), "cancelled") : ssrLooseEqual(unref(newStatus), "cancelled")) ? " selected" : ""}>cancelled</option></select></div><div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2"><button type="button" class="nb-btn-white px-4 py-2 text-xs"> CANCEL </button><button type="button" class="nb-btn-yellow px-5 py-2 text-xs"> SAVE STATUS </button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(detailModalOpen) && unref(activeTransaction)) {
        _push(`<div class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"><div class="nb-card nb-modal-panel max-w-xl w-full p-4 sm:p-6 space-y-4 text-xs"><div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><div class="min-w-0"><h3 class="font-display text-base uppercase">ORDER TICKET DETAIL</h3><p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(activeTransaction).invoice_number)}</p></div><button type="button" class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold" aria-label="Close order details"> \u2715 </button></div><div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3 space-y-1"><p class="font-bold">${ssrInterpolate(unref(activeTransaction).customer_name)} (${ssrInterpolate(unref(activeTransaction).customer_phone)})</p><p>${ssrInterpolate(unref(activeTransaction).shipping_address)}</p>`);
        if (unref(activeTransaction).notes) {
          _push(`<p class="font-mono text-[11px] text-[var(--text-muted)]"> NOTE: &quot;${ssrInterpolate(unref(activeTransaction).notes)}&quot; </p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="border-2 border-[var(--border-main)] divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
        ssrRenderList(unref(activeTransaction).items, (item) => {
          _push(`<div class="p-3 flex flex-wrap items-center justify-between gap-3"><div><p class="font-bold">${ssrInterpolate(item.product_name)}</p>`);
          if (item.size) {
            _push(`<p class="font-mono text-xs font-bold">Size: ${ssrInterpolate(item.size)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<p class="font-mono text-[10px] text-[var(--text-muted)]">${ssrInterpolate(item.quantity)} \xD7 ${ssrInterpolate(unref(formatRupiah)(item.product_price))}</p></div><span class="font-mono font-bold">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</span></div>`);
        });
        _push(`<!--]--></div><div class="bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] p-3 flex flex-wrap justify-between gap-2 font-mono font-bold text-sm"><span>GRAND TOTAL</span><span>${ssrInterpolate(unref(formatRupiah)(unref(activeTransaction).grand_total))}</span></div><div class="flex justify-end"><button type="button" class="nb-btn-white px-5 py-2 text-xs"> CLOSE </button></div></div></div>`);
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
//# sourceMappingURL=index-CRsdNZ-C.mjs.map
