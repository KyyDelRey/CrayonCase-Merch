import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderAttr, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { e as useApi, c as useToast, d as useLocale } from './server.mjs';
import { u as useFormat } from './useFormat-DezZ3Ixy.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DemoPaymentModal",
  __ssrInlineRender: true,
  props: {
    transaction: {}
  },
  emits: ["close", "paid"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    useApi();
    const { formatRupiah } = useFormat();
    useToast();
    const { t } = useLocale();
    const paying = ref(false);
    const error = ref("");
    const copied = ref(false);
    const paymentMethod = computed(() => props.transaction.payment_method || "");
    const isQris = computed(
      () => /qris|e-wallet|ewallet|instant pay/i.test(paymentMethod.value)
    );
    const isTransfer = computed(
      () => !isQris.value && /transfer|virtual account|\bva\b|bank/i.test(paymentMethod.value)
    );
    const hashSeed = (value) => {
      let hash = 2166136261;
      for (let i = 0; i < value.length; i++) {
        hash ^= value.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      return hash >>> 0;
    };
    const qrCells = computed(() => {
      const size = 11;
      const cells = [];
      const grid = Array.from(
        { length: size },
        () => Array(size).fill(false)
      );
      const finderOrigins = [
        [0, 0],
        [size - 3, 0],
        [0, size - 3]
      ];
      const isFinderCell = (x, y) => finderOrigins.some(
        ([ox, oy]) => x >= ox && x < ox + 3 && y >= oy && y < oy + 3
      );
      for (const [ox, oy] of finderOrigins) {
        for (let y = 0; y < 3; y++) {
          for (let x = 0; x < 3; x++) {
            grid[oy + y][ox + x] = !(x === 1 && y === 1);
          }
        }
      }
      let state = hashSeed(props.transaction.invoice_number || String(props.transaction.id)) || 1;
      const next = () => {
        state = Math.imul(state, 1664525) + 1013904223 >>> 0;
        return state / 4294967296;
      };
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (!isFinderCell(x, y)) grid[y][x] = next() > 0.5;
          if (grid[y][x]) cells.push({ x, y });
        }
      }
      return cells;
    });
    const vaDigits = computed(() => {
      var _a;
      const invoiceDigits = (props.transaction.invoice_number || "").replace(
        /\D/g,
        ""
      );
      let source = invoiceDigits || String((_a = props.transaction.id) != null ? _a : 0);
      let value = "";
      while (value.length < 12) value += source;
      return value.slice(0, 12);
    });
    const formattedVa = computed(
      () => vaDigits.value.replace(/(\d{4})(?=\d)/g, "$1 ")
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 bg-[#0F172A]/75 z-[90] flex items-center justify-center p-4" }, _attrs))}><div class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs" role="dialog" aria-modal="true" aria-labelledby="demo-pay-title" style="${ssrRenderStyle({ "color": "var(--text-main)" })}"><div class="flex items-start justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><div class="min-w-0 space-y-1.5"><span class="inline-block bg-[#FDA4AF] text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">${ssrInterpolate(unref(t)("demoPay.badge"))}</span><h3 id="demo-pay-title" class="font-display text-base uppercase leading-tight">${ssrInterpolate(unref(t)("demoPay.title"))}</h3></div><button type="button"${ssrIncludeBooleanAttr(unref(paying)) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("demoPay.closeAria"))} class="w-11 h-11 md:w-8 md:h-8 shrink-0 border-2 font-bold disabled:opacity-50" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> \u2715 </button></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div class="border-2 p-3 min-w-0" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><p class="font-mono text-[10px] font-bold uppercase" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("demoPay.invoice"))}</p><p class="font-mono font-bold text-sm [overflow-wrap:anywhere]">${ssrInterpolate(__props.transaction.invoice_number)}</p></div><div class="border-2 p-3 min-w-0 bg-[#FACC15] text-[#0F172A]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" })}"><p class="font-mono text-[10px] font-bold uppercase">${ssrInterpolate(unref(t)("demoPay.grandTotal"))}</p><p class="font-mono font-bold text-base break-words">${ssrInterpolate(unref(formatRupiah)(__props.transaction.grand_total))}</p></div></div><div class="border-2 p-3 min-w-0" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "border-color": "var(--border-main)" })}"><p class="font-mono text-[10px] font-bold uppercase" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("demoPay.method"))}</p><p class="font-bold [overflow-wrap:anywhere]">${ssrInterpolate(__props.transaction.payment_method)}</p></div>`);
      if (unref(isQris)) {
        _push(`<div class="border-2 p-3 space-y-3" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><p class="font-mono text-[10px] font-bold uppercase" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("demoPay.qrisTitle"))}</p><div class="flex flex-col sm:flex-row items-center gap-4"><div class="w-36 h-36 shrink-0 p-2 bg-white border-[3px]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)" })}"><svg viewBox="-1 -1 13 13" class="w-full h-auto block" role="img"${ssrRenderAttr("aria-label", unref(t)("demoPay.qrisAlt"))} shape-rendering="crispEdges"><rect x="-1" y="-1" width="13" height="13" fill="#FFFFFF"></rect><!--[-->`);
        ssrRenderList(unref(qrCells), (cell) => {
          _push(`<rect${ssrRenderAttr("x", cell.x)}${ssrRenderAttr("y", cell.y)} width="1" height="1" fill="#0F172A"></rect>`);
        });
        _push(`<!--]--></svg></div><p class="font-mono text-[11px] leading-relaxed" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("demoPay.qrisInstruction"))}</p></div></div>`);
      } else if (unref(isTransfer)) {
        _push(`<div class="border-2 p-3 space-y-2" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><p class="font-mono text-[10px] font-bold uppercase" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("demoPay.vaTitle"))}</p><div class="flex flex-wrap items-center gap-2.5"><span class="font-mono font-bold text-base sm:text-lg tracking-wider [overflow-wrap:anywhere] border-2 px-3 py-2 flex-1 min-w-0" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "border-color": "var(--border-main)", "color": "var(--text-main)" })}">${ssrInterpolate(unref(formattedVa))}</span><button type="button"${ssrRenderAttr("aria-label", unref(t)("demoPay.copyVaAria", { number: unref(formattedVa) }))} class="${ssrRenderClass([unref(copied) ? "bg-[#86EFAC] text-[#0F172A]" : "", "nb-btn-white shrink-0 px-3 py-2 text-[10px] font-mono uppercase"])}">${ssrInterpolate(unref(copied) ? unref(t)("demoPay.copied") : unref(t)("demoPay.copy"))}</button></div><p class="font-mono text-[11px] leading-relaxed" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("demoPay.vaInstruction"))}</p></div>`);
      } else {
        _push(`<div class="border-2 p-3" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><p class="font-mono text-[11px] leading-relaxed">${ssrInterpolate(unref(t)("demoPay.genericInstruction"))}</p></div>`);
      }
      if (unref(error)) {
        _push(`<p role="alert" class="border-2 bg-[#FDA4AF] text-[#0F172A] p-3 font-mono font-bold" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "2px 2px 0px var(--shadow-btn)" })}">${ssrInterpolate(unref(error))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<p class="font-mono text-[10px] text-center" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("demoPay.noRealCharge"))}</p><div class="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-1"><button type="button"${ssrIncludeBooleanAttr(unref(paying)) ? " disabled" : ""} class="nb-btn-white px-4 py-2.5 text-xs disabled:opacity-50 disabled:cursor-not-allowed">${ssrInterpolate(unref(t)("demoPay.payLater"))}</button><button type="button"${ssrIncludeBooleanAttr(unref(paying)) ? " disabled" : ""} class="nb-btn-yellow px-5 py-2.5 text-xs disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2">`);
      if (unref(paying)) {
        _push(`<span class="inline-block w-3 h-3 border-2 border-[#0F172A] border-t-transparent animate-spin" aria-hidden="true"></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(` ${ssrInterpolate(unref(paying) ? unref(t)("demoPay.paying") : unref(t)("demoPay.payNow"))}</button></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DemoPaymentModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=DemoPaymentModal-BVQ5Dd45.mjs.map
