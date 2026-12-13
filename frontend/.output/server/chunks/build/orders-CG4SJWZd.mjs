import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, ref, mergeProps, withCtx, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseEqual } from 'vue/server-renderer';
import { u as useAuthStore, c as useApi, b as useToast, n as navigateTo } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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

const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "OrderReviewAction",
  __ssrInlineRender: true,
  props: {
    status: {},
    item: {}
  },
  emits: ["write"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.status === "completed") {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-2" }, _attrs))}>`);
        if (__props.item.is_reviewed) {
          _push(`<span class="inline-block bg-[#FACC15] text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] px-2.5 py-1 font-mono text-[10px] font-bold">REVIEWED \u2605 ${ssrInterpolate(Number(__props.item.review_rating).toFixed(1))}</span>`);
        } else if (__props.item.is_reviewed === false) {
          _push(`<button type="button" class="bg-[#FACC15] text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] px-3 py-2 font-mono text-[10px] font-bold">WRITE REVIEW</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/OrderReviewAction.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "OrderReviewModal",
  __ssrInlineRender: true,
  props: {
    item: {}
  },
  emits: ["close", "posted", "refresh"],
  setup(__props, { emit: __emit }) {
    useApi();
    useToast();
    const dialog = ref(null);
    const rating = ref(0);
    const comment = ref("");
    const error = ref("");
    const posting = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<dialog${ssrRenderAttrs(mergeProps({
        ref_key: "dialog",
        ref: dialog,
        "aria-labelledby": "order-review-title",
        class: "order-review-modal nb-modal-panel w-[calc(100%_-_2rem)] max-w-lg m-auto p-4 sm:p-6 space-y-5"
      }, _attrs))} data-v-4e8f9a89><div class="flex items-center justify-between gap-3" data-v-4e8f9a89><h2 id="order-review-title" class="font-display text-lg uppercase" data-v-4e8f9a89>WRITE A FAN REVIEW</h2><button type="button"${ssrIncludeBooleanAttr(unref(posting)) ? " disabled" : ""} aria-label="Close review modal" class="border-2 border-[var(--review-border)] w-10 h-10 shrink-0 font-bold disabled:opacity-50" data-v-4e8f9a89>\u2715</button></div><div class="flex items-center gap-3 min-w-0" data-v-4e8f9a89><img${ssrRenderAttr("src", ((_a = __props.item.product) == null ? void 0 : _a.image_url) || "/images/merch/blackshirt-front.jpg")}${ssrRenderAttr("alt", __props.item.product_name)} class="w-16 h-16 shrink-0 object-cover border-2 border-[var(--review-border)]" data-v-4e8f9a89><p class="font-bold text-sm break-words min-w-0" data-v-4e8f9a89>${ssrInterpolate(__props.item.product_name)}</p></div><form class="space-y-4 text-xs" data-v-4e8f9a89><fieldset${ssrIncludeBooleanAttr(unref(posting)) ? " disabled" : ""} data-v-4e8f9a89><legend class="font-mono font-bold mb-2" data-v-4e8f9a89>YOUR RATING</legend><div class="flex gap-2" role="radiogroup" aria-label="Your rating" data-v-4e8f9a89><!--[-->`);
      ssrRenderList(5, (star) => {
        _push(`<label class="relative cursor-pointer" data-v-4e8f9a89><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(rating), star)) ? " checked" : ""} type="radio" name="order-review-rating"${ssrRenderAttr("value", star)}${ssrRenderAttr("aria-label", `${star} ${star === 1 ? "star" : "stars"}`)} required class="peer sr-only" data-v-4e8f9a89><span class="${ssrRenderClass(["flex items-center justify-center w-10 h-10 border-2 border-[var(--review-border)] text-2xl shadow-[2px_2px_0px_var(--shadow-btn)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4", unref(rating) >= star ? "bg-[#FACC15] text-[#0F172A]" : "bg-[var(--bg-muted)] text-[var(--text-muted)]"])}" aria-hidden="true" data-v-4e8f9a89>\u2605</span></label>`);
      });
      _push(`<!--]--></div></fieldset><div data-v-4e8f9a89><label for="order-review-comment" class="block font-mono font-bold mb-2" data-v-4e8f9a89>YOUR REVIEW</label><textarea id="order-review-comment" required${ssrIncludeBooleanAttr(unref(posting)) ? " disabled" : ""} rows="4" class="w-full min-w-0 bg-[var(--bg-surface)] text-[var(--text-main)] border-2 border-[var(--review-border)] p-3 text-sm focus:outline focus:outline-2 focus:outline-[#6C9CE6] disabled:opacity-60" placeholder="How was your merch? Share your thoughts with the crew\u2026" data-v-4e8f9a89>${ssrInterpolate(unref(comment))}</textarea></div>`);
      if (unref(error)) {
        _push(`<p role="alert" class="border-2 border-[var(--review-border)] p-3 font-bold" data-v-4e8f9a89>${ssrInterpolate(unref(error))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="submit"${ssrIncludeBooleanAttr(unref(posting) || !unref(rating) || !unref(comment).trim()) ? " disabled" : ""} class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--review-border)] shadow-[3px_3px_0px_var(--shadow-btn)] px-4 py-3 font-bold disabled:opacity-50 disabled:cursor-not-allowed" data-v-4e8f9a89>${ssrInterpolate(unref(posting) ? "SUBMITTING\u2026" : "SUBMIT REVIEW")}</button></form></dialog>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/OrderReviewModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-4e8f9a89"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "orders",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const { apiFetch } = useApi();
    const { formatRupiah, formatDate } = useFormat();
    const orders = ref([]);
    const loading = ref(false);
    const activeTab = ref("all");
    const selectedOrder = ref(null);
    const cancelling = ref(null);
    useToast();
    const reviewItem = ref(null);
    const markReviewed = (review) => {
      for (const order of [...orders.value, selectedOrder.value].filter(Boolean)) {
        for (const item of order.items) {
          if (item.product_id === review.product_id) {
            item.is_reviewed = true;
            item.review_rating = review.rating;
          }
        }
      }
      reviewItem.value = null;
    };
    const tabs = [
      { label: "Semua", value: "all" },
      { label: "Belum Bayar", value: "pending" },
      { label: "Sedang Dikemas", value: "processing" },
      { label: "Dikirim", value: "shipped" },
      { label: "Selesai", value: "completed" },
      { label: "Dibatalkan", value: "cancelled" }
    ];
    const fetchOrders = async () => {
      if (!authStore.isAuthenticated) {
        navigateTo("/login");
        return;
      }
      loading.value = true;
      try {
        const url = activeTab.value === "all" ? "/orders" : `/orders?status=${activeTab.value}`;
        const res = await apiFetch(url);
        orders.value = res.data || [];
        if (selectedOrder.value) {
          const updated = orders.value.find((order) => order.id === selectedOrder.value.id);
          if (updated) selectedOrder.value = updated;
        }
      } catch (err) {
        console.error("Error orders:", err);
      } finally {
        loading.value = false;
      }
    };
    const getServiceFee = (order) => {
      const diff = (order.grand_total || 0) - (order.total_product_price || 0) - (order.shipping_cost || 0);
      return diff > 0 ? diff : 0;
    };
    const getStatusLabel = (status) => {
      switch (status) {
        case "pending":
          return "Belum Bayar";
        case "processing":
          return "Sedang Dikemas";
        case "shipped":
          return "Sedang Dikirim";
        case "completed":
          return "Pesanan Selesai";
        case "cancelled":
          return "Dibatalkan";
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
          return "bg-[var(--bg-surface)] text-[var(--text-main)] border-2 border-[var(--border-main)]";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_OrderReviewAction = _sfc_main$2;
      const _component_OrderReviewModal = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-4 mb-6"><div><nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-2" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] hover:text-[#0F172A] transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` HOME `);
          } else {
            return [
              createTextVNode(" HOME ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span><span class="bg-[#7DD3FC] border-2 px-2.5 py-0.5" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}"> ORDER MANIFEST </span></nav><h1 class="font-display text-2xl sm:text-3xl uppercase tracking-tight"> MY ORDERS &amp; TRACKING </h1></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/products",
        class: "nb-btn-yellow px-5 py-2.5 text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` SHOP MORE DROPS \u2192 `);
          } else {
            return [
              createTextVNode(" SHOP MORE DROPS \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex flex-wrap gap-2 mb-6"><!--[-->`);
      ssrRenderList(tabs, (tab) => {
        _push(`<button type="button" class="${ssrRenderClass([
          "min-h-11 md:min-h-0 px-4 py-2 border-[3px] font-bold text-xs uppercase transition-all whitespace-nowrap",
          unref(activeTab) === tab.value ? "bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]" : "bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#6C9CE6] hover:text-[#0F172A]"
        ])}" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}">${ssrInterpolate(tab.label)}</button>`);
      });
      _push(`<!--]--></div>`);
      if (unref(loading)) {
        _push(`<div class="nb-card p-6 sm:p-12 text-center font-mono text-xs font-bold uppercase"> Loading your order manifest... </div>`);
      } else if (unref(orders).length === 0) {
        _push(`<div class="nb-card p-6 sm:p-14 text-center space-y-4"><span class="nb-sticker bg-[#6C9CE6]">EMPTY MANIFEST</span><h2 class="font-display text-xl uppercase">No Orders Found</h2><p class="text-xs text-[var(--text-muted)]"> Orders you place will appear here as trackable Crayon Case dispatch tickets. </p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/products",
          class: "nb-btn-yellow inline-block px-6 py-2.5 text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` START SHOPPING \u2192 `);
            } else {
              return [
                createTextVNode(" START SHOPPING \u2192 ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-5"><!--[-->`);
        ssrRenderList(unref(orders), (order) => {
          _push(`<div class="nb-card overflow-hidden"><div class="px-3 sm:px-5 py-3.5 border-b-[3px] flex flex-wrap items-center justify-between gap-2 sm:gap-3" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><div class="min-w-0 max-w-full flex items-center gap-2 sm:gap-3 flex-wrap font-mono text-xs"><span class="max-w-full [overflow-wrap:anywhere] px-2.5 py-0.5 font-bold" style="${ssrRenderStyle({ "background-color": "#0F172A", "color": "#6C9CE6" })}">${ssrInterpolate(order.invoice_number)}</span><span class="font-bold" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(formatDate)(order.created_at))}</span></div><span class="${ssrRenderClass([getStatusBadgeClass(order.status), "nb-sticker"])}">${ssrInterpolate(getStatusLabel(order.status))}</span></div><div class="p-3 sm:p-5 divide-y-2 divide-dashed divide-[var(--border-soft)] text-xs" style="${ssrRenderStyle({ "color": "var(--text-main)" })}"><!--[-->`);
          ssrRenderList(order.items, (item) => {
            var _a;
            _push(`<div class="py-3 first:pt-0 last:pb-0 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4"><div class="flex flex-1 items-center gap-3 sm:gap-3.5 min-w-0"><img${ssrRenderAttr("src", ((_a = item.product) == null ? void 0 : _a.image_url) || "/images/merch/blackshirt-front.jpg")}${ssrRenderAttr("alt", item.product_name)} class="w-14 h-14 object-cover border-2 flex-shrink-0" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><div class="min-w-0"><h3 class="font-bold text-sm truncate">${ssrInterpolate(item.product_name)}</h3>`);
            if (item.size) {
              _push(`<p class="font-mono text-xs font-bold">Size: ${ssrInterpolate(item.size)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`<p class="font-mono text-[11px] mt-0.5" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}"> QTY: ${ssrInterpolate(item.quantity)} \xD7 ${ssrInterpolate(unref(formatRupiah)(item.product_price))}</p>`);
            _push(ssrRenderComponent(_component_OrderReviewAction, {
              status: order.status,
              item,
              onWrite: ($event) => reviewItem.value = item
            }, null, _parent));
            _push(`</div></div><div class="font-mono font-bold text-sm flex-shrink-0">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</div></div>`);
          });
          _push(`<!--]--></div><div class="px-3 sm:px-5 py-3.5 border-t-2 border-dashed flex flex-wrap items-center justify-between gap-4 text-xs break-words" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "border-color": "var(--border-main)" })}"><div class="min-w-0 [overflow-wrap:anywhere] font-mono text-[11px] space-y-0.5" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}"><div> COURIER: <strong style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(order.shipping_method)}</strong></div><div> PAYMENT: <strong style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(order.payment_method)}</strong></div></div><div class="flex w-full sm:w-auto flex-wrap items-center justify-between gap-3 sm:gap-4"><div class="min-w-0 sm:text-right"><span class="font-mono text-[10px] uppercase block" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">GRAND TOTAL</span><span class="font-mono text-lg font-bold" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(formatRupiah)(order.grand_total))}</span></div><button type="button" class="nb-btn-white px-4 py-2 text-xs"> VIEW TICKET </button>`);
          if (order.status === "pending") {
            _push(`<button type="button"${ssrIncludeBooleanAttr(unref(cancelling) !== null) ? " disabled" : ""} class="nb-btn-white bg-[#FDA4AF] px-4 py-2 text-xs disabled:opacity-50">${ssrInterpolate(unref(cancelling) === order.id ? "MEMBATALKAN\u2026" : "BATALKAN PESANAN")}</button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      if (unref(selectedOrder)) {
        _push(`<div class="fixed inset-0 bg-[#0F172A]/70 z-[80] flex items-center justify-center p-4"><div class="nb-card nb-modal-panel max-w-xl w-full p-4 sm:p-6 space-y-5 text-xs"><div class="flex items-center justify-between gap-3 pb-3 border-b-[3px]" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><div><h3 class="font-display text-lg uppercase" style="${ssrRenderStyle({ "color": "var(--text-main)" })}"> CRAYON CASE DISPATCH TICKET </h3><p class="font-mono font-bold" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(selectedOrder).invoice_number)}</p></div><button type="button" aria-label="Close ticket modal" class="w-11 h-11 md:w-8 md:h-8 shrink-0 border-2 font-bold flex items-center justify-center" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "color": "var(--text-main)", "border-color": "var(--border-main)" })}"> \u2715 </button></div><div class="space-y-4"><div class="border-2 p-3 flex flex-wrap justify-between items-center gap-2" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}"><span class="font-mono font-bold uppercase" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">STATUS</span><span class="${ssrRenderClass([getStatusBadgeClass(unref(selectedOrder).status), "nb-sticker"])}">${ssrInterpolate(getStatusLabel(unref(selectedOrder).status))}</span></div><div><h4 class="font-mono font-bold uppercase mb-1.5"> Shipping Destination </h4><div class="p-3 border-2 leading-relaxed" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)", "color": "var(--text-main)" })}"><p class="font-bold">${ssrInterpolate(unref(selectedOrder).customer_name)} (${ssrInterpolate(unref(selectedOrder).customer_phone)}) </p><p>${ssrInterpolate(unref(selectedOrder).shipping_address)}</p>`);
        if (unref(selectedOrder).notes) {
          _push(`<p class="mt-1 font-mono text-[11px]" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}"> NOTE: &quot;${ssrInterpolate(unref(selectedOrder).notes)}&quot; </p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div><h4 class="font-mono font-bold uppercase mb-1.5">Items</h4><div class="divide-y-2 border-2" style="${ssrRenderStyle({ "border-color": "var(--border-main)" })}"><!--[-->`);
        ssrRenderList(unref(selectedOrder).items, (item) => {
          _push(`<div class="p-2.5 flex flex-wrap sm:flex-nowrap justify-between items-center gap-3" style="${ssrRenderStyle({ "border-color": "var(--border-soft)" })}"><div><p class="font-bold">${ssrInterpolate(item.product_name)}</p>`);
          if (item.size) {
            _push(`<p class="font-mono text-xs font-bold">Size: ${ssrInterpolate(item.size)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<p class="font-mono text-[10px]" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(item.quantity)} \xD7 ${ssrInterpolate(unref(formatRupiah)(item.product_price))}</p>`);
          _push(ssrRenderComponent(_component_OrderReviewAction, {
            status: unref(selectedOrder).status,
            item,
            onWrite: ($event) => reviewItem.value = item
          }, null, _parent));
          _push(`</div><span class="font-mono font-bold" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(formatRupiah)(item.subtotal))}</span></div>`);
        });
        _push(`<!--]--></div></div><div class="pt-3 border-t-2 border-dashed space-y-1.5 font-mono" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "color": "var(--text-main)" })}"><div class="flex flex-wrap justify-between gap-2"><span>PRODUCT SUBTOTAL:</span><span>${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).total_product_price))}</span></div><div class="flex flex-col sm:flex-row sm:justify-between gap-2"><span>SHIPPING (${ssrInterpolate(unref(selectedOrder).shipping_method)}):</span><span>${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).shipping_cost))}</span></div>`);
        if (getServiceFee(unref(selectedOrder)) > 0) {
          _push(`<div class="flex flex-wrap justify-between gap-2"><span>SERVICE FEE:</span><span>${ssrInterpolate(unref(formatRupiah)(getServiceFee(unref(selectedOrder))))}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex flex-wrap justify-between gap-2 font-bold text-sm bg-[#6C9CE6] border-2 p-2.5 mt-2" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}"><span>GRAND TOTAL:</span><span>${ssrInterpolate(unref(formatRupiah)(unref(selectedOrder).grand_total))}</span></div></div></div><div class="pt-2 flex justify-end">`);
        if (unref(selectedOrder).status === "pending") {
          _push(`<button type="button"${ssrIncludeBooleanAttr(unref(cancelling) !== null) ? " disabled" : ""} class="nb-btn-white mr-3 px-4 py-2 text-xs disabled:opacity-50">BATALKAN PESANAN</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button type="button" class="nb-btn-yellow px-6 py-2 text-xs"> CLOSE TICKET </button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(reviewItem)) {
        _push(ssrRenderComponent(_component_OrderReviewModal, {
          item: unref(reviewItem),
          onClose: ($event) => reviewItem.value = null,
          onPosted: markReviewed,
          onRefresh: fetchOrders
        }, null, _parent));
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/orders.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=orders-CG4SJWZd.mjs.map
