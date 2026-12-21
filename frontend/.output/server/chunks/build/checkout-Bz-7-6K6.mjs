import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { _ as _sfc_main$1 } from './DemoPaymentModal-BVQ5Dd45.mjs';
import { defineComponent, ref, computed, watch, mergeProps, withCtx, unref, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseEqual } from 'vue/server-renderer';
import { a as useAuthStore, b as useCartStore, e as useApi, c as useToast, d as useLocale, n as navigateTo } from './server.mjs';
import { u as useFormat } from './useFormat-DezZ3Ixy.mjs';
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
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'pinia';
import 'vue-router';

const SERVICE_FEE = 1e3;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "checkout",
  __ssrInlineRender: true,
  setup(__props) {
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    useApi();
    const { formatRupiah } = useFormat();
    useToast();
    const { t } = useLocale();
    const customerName = ref("");
    const customerPhone = ref("");
    const { phoneError } = usePhoneInput(customerPhone);
    const shippingAddress = ref("");
    const notes = ref("");
    const processingOrder = ref(false);
    const createdOrder = ref(null);
    const selectedCourier = ref("Express Courier (J&T Express)");
    const courierOptions = computed(() => [
      {
        id: 1,
        name: "Express Courier (J&T Express)",
        label: t("checkout.courier1Name"),
        cost: 15e3,
        eta: t("checkout.courier1Eta")
      },
      {
        id: 2,
        name: "Standard Saver (SiCepat Halo)",
        label: t("checkout.courier2Name"),
        cost: 1e4,
        eta: t("checkout.courier2Eta")
      },
      {
        id: 3,
        name: "Cargo & Heavy Freight (JNE Trucking)",
        label: t("checkout.courier3Name"),
        cost: 25e3,
        eta: t("checkout.courier3Eta")
      }
    ]);
    const selectedPayment = ref("Bank Transfer / Virtual Account (BCA)");
    const paymentMethods = computed(() => [
      {
        id: 1,
        name: "Bank Transfer / Virtual Account (BCA)",
        label: t("checkout.pay1Name"),
        desc: t("checkout.pay1Desc")
      },
      {
        id: 2,
        name: "Credit / Debit Card (VISA / MasterCard)",
        label: t("checkout.pay2Name"),
        desc: t("checkout.pay2Desc")
      },
      {
        id: 3,
        name: "E-Wallet / QRIS Instant Pay",
        label: t("checkout.pay3Name"),
        desc: t("checkout.pay3Desc")
      },
      {
        id: 4,
        name: "Cash on Delivery (COD)",
        label: t("checkout.pay4Name"),
        desc: t("checkout.pay4Desc")
      }
    ]);
    const shippingCost = computed(() => {
      const selected = courierOptions.value.find(
        (c) => c.name === selectedCourier.value
      );
      return selected ? selected.cost : 15e3;
    });
    const grandTotal = computed(() => {
      return cartStore.totalAmount + shippingCost.value + SERVICE_FEE;
    });
    watch(
      () => authStore.user,
      (u) => {
        if (u) {
          if (!customerName.value) customerName.value = u.name || "";
          if (!customerPhone.value) customerPhone.value = u.phone || "";
          if (!shippingAddress.value) shippingAddress.value = u.address || "";
        }
      },
      { immediate: true }
    );
    const handleDemoPaid = (updated) => {
      if (createdOrder.value && updated) {
        createdOrder.value = { ...createdOrder.value, ...updated };
      }
    };
    const finishDemoPayment = () => {
      createdOrder.value = null;
      navigateTo("/orders");
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_DemoPaymentModal = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full space-y-6" }, _attrs))}><nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.bandHome"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.bandHome")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "underline underline-offset-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.merchShop"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.merchShop")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/cart",
        class: "border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] transition-colors",
        style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("checkout.bag"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("checkout.bag")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span>/</span><span class="bg-[#6C9CE6] border-2 px-2.5 py-0.5" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}">${ssrInterpolate(unref(t)("checkout.title"))}</span></nav><div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"><div class="lg:col-span-8 min-w-0 space-y-6"><section class="nb-card p-4 sm:p-6"><div class="flex flex-wrap items-center gap-2.5 pb-4 mb-5 border-b-[3px] border-[var(--border-main)]"><span class="nb-sticker bg-[#7DD3FC] text-[#0F172A]">${ssrInterpolate(unref(t)("checkout.step1"))}</span><h1 class="font-display text-base sm:text-lg uppercase">${ssrInterpolate(unref(t)("checkout.shippingTitle"))}</h1></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs"><div><label for="checkout-name" class="block font-mono font-bold uppercase mb-1.5">${ssrInterpolate(unref(t)("checkout.recipientName"))}</label><input id="checkout-name"${ssrRenderAttr("value", unref(customerName))} type="text"${ssrRenderAttr("placeholder", unref(t)("checkout.recipientPlaceholder"))} class="nb-input text-xs"></div><div><label for="checkout-phone" class="block font-mono font-bold uppercase mb-1.5">${ssrInterpolate(unref(t)("checkout.phoneLabel"))}</label><input id="checkout-phone"${ssrRenderAttr("value", unref(customerPhone))} type="tel" inputmode="numeric" autocomplete="tel"${ssrRenderAttr("aria-invalid", !!unref(phoneError))}${ssrRenderAttr("aria-describedby", unref(phoneError) ? "checkout-phone-error" : void 0)}${ssrRenderAttr("placeholder", unref(t)("checkout.phonePlaceholder"))} class="nb-input text-xs font-mono">`);
      if (unref(phoneError)) {
        _push(`<p id="checkout-phone-error" role="alert" class="mt-2 border-2 border-[var(--border-main)] bg-[#FDA4AF] text-[#0F172A] p-2 font-bold shadow-[2px_2px_0px_var(--shadow-btn)]">${ssrInterpolate(unref(phoneError))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="md:col-span-2"><label for="checkout-address" class="block font-mono font-bold uppercase mb-1.5">${ssrInterpolate(unref(t)("checkout.addressLabel"))}</label><textarea id="checkout-address" rows="2"${ssrRenderAttr("placeholder", unref(t)("checkout.addressPlaceholder"))} class="nb-input text-xs">${ssrInterpolate(unref(shippingAddress))}</textarea></div><div class="md:col-span-2"><label for="checkout-notes" class="block font-mono font-bold uppercase mb-1.5">${ssrInterpolate(unref(t)("checkout.notesLabel"))}</label><input id="checkout-notes"${ssrRenderAttr("value", unref(notes))} type="text"${ssrRenderAttr("placeholder", unref(t)("checkout.notesPlaceholder"))} class="nb-input text-xs"></div></div></section><section class="nb-card p-4 sm:p-6"><div class="flex flex-wrap items-center gap-2.5 pb-4 mb-5 border-b-[3px] border-[var(--border-main)]"><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">${ssrInterpolate(unref(t)("checkout.step2"))}</span><h2 class="font-display text-base sm:text-lg uppercase">${ssrInterpolate(unref(t)("checkout.courierTitle"))}</h2></div><div class="space-y-3 text-xs"><!--[-->`);
      ssrRenderList(unref(courierOptions), (c) => {
        _push(`<label class="${ssrRenderClass([
          unref(selectedCourier) === c.name ? "bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)] sm:shadow-[4px_4px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]",
          "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 sm:p-4 border-[3px] border-[var(--border-main)] cursor-pointer transition-all"
        ])}"><div class="flex min-w-0 items-center gap-3"><input type="radio" name="shipping_courier"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(selectedCourier), c.name)) ? " checked" : ""}${ssrRenderAttr("value", c.name)} class="w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#0F172A]"><div class="min-w-0 break-words"><span class="font-bold text-sm block">${ssrInterpolate(c.label)}</span><span class="font-mono text-[11px] opacity-80">${ssrInterpolate(unref(t)("checkout.eta", { eta: c.eta }))}</span></div></div><span class="shrink-0 self-end sm:self-auto font-mono font-bold text-sm bg-[var(--bg-surface)] text-[var(--text-main)] border-2 border-[var(--border-main)] px-2.5 py-1">${ssrInterpolate(unref(formatRupiah)(c.cost))}</span></label>`);
      });
      _push(`<!--]--></div></section><section class="nb-card p-4 sm:p-6"><div class="flex flex-wrap items-center gap-2.5 pb-4 mb-5 border-b-[3px] border-[var(--border-main)]"><span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">${ssrInterpolate(unref(t)("checkout.step3"))}</span><h2 class="font-display text-base sm:text-lg uppercase">${ssrInterpolate(unref(t)("checkout.paymentTitle"))}</h2></div><div class="space-y-3 text-xs"><!--[-->`);
      ssrRenderList(unref(paymentMethods), (p) => {
        _push(`<label class="${ssrRenderClass([
          unref(selectedPayment) === p.name ? "bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)] sm:shadow-[4px_4px_0px_var(--shadow-btn)]" : "bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]",
          "flex items-start gap-3 p-3 sm:p-4 border-[3px] border-[var(--border-main)] cursor-pointer transition-all"
        ])}"><input type="radio" name="payment_method"${ssrIncludeBooleanAttr(ssrLooseEqual(unref(selectedPayment), p.name)) ? " checked" : ""}${ssrRenderAttr("value", p.name)} class="mt-1 w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#0F172A]"><div class="min-w-0 break-words"><span class="font-bold text-sm block">${ssrInterpolate(p.label)}</span><span class="text-[11px] opacity-80 font-medium">${ssrInterpolate(p.desc)}</span></div></label>`);
      });
      _push(`<!--]--></div></section></div><aside class="lg:col-span-4 min-w-0 space-y-6"><div class="nb-card p-4 sm:p-5"><h2 class="font-display text-sm uppercase pb-3 mb-3 border-b-[3px] border-[var(--border-main)]">${ssrInterpolate(unref(t)("checkout.itemsManifest", { count: unref(cartStore).totalCount }))}</h2><div class="divide-y-2 divide-dashed divide-[var(--border-soft)] text-xs max-h-72 overflow-y-auto pr-1"><!--[-->`);
      ssrRenderList(unref(cartStore).items, (item) => {
        _push(`<div class="py-3 flex flex-wrap items-center justify-between gap-3"><div class="flex flex-1 items-center gap-3 min-w-0"><div class="w-12 h-12 bg-[var(--bg-muted)] border-2 border-[var(--border-main)] overflow-hidden flex-shrink-0"><img${ssrRenderAttr("src", item.product.image_url)}${ssrRenderAttr("alt", item.product.name)} class="w-full h-full object-cover"></div><div class="min-w-0"><p class="font-bold truncate">${ssrInterpolate(item.product.name)}</p>`);
        if (item.size) {
          _push(`<p class="font-mono text-xs font-bold">${ssrInterpolate(unref(t)("common.sizeLabel", { size: item.size }))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(item.quantity)} x ${ssrInterpolate(unref(formatRupiah)(
          item.product.discount_price > 0 ? item.product.discount_price : item.product.price
        ))}</p></div></div><span class="font-mono font-bold flex-shrink-0">${ssrInterpolate(unref(formatRupiah)(
          (item.product.discount_price > 0 ? item.product.discount_price : item.product.price) * item.quantity
        ))}</span></div>`);
      });
      _push(`<!--]--></div></div><div class="nb-card p-4 sm:p-6 space-y-4"><div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2" style="${ssrRenderStyle({ "border-color": "var(--border-soft)" })}"><h2 class="font-display text-base uppercase" style="${ssrRenderStyle({ "color": "var(--text-main)" })}">${ssrInterpolate(unref(t)("checkout.paymentSummary"))}</h2><span class="nb-sticker bg-[#6C9CE6]" style="${ssrRenderStyle({ "color": "#0F172A" })}">IDR</span></div><div class="space-y-2.5 font-mono text-xs border-b-2 border-dashed pb-4" style="${ssrRenderStyle({ "border-color": "var(--border-soft)", "color": "var(--text-main)" })}"><div class="flex flex-wrap justify-between gap-2"><span style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("checkout.itemsSubtotal"))}</span><span class="font-bold">${ssrInterpolate(unref(formatRupiah)(unref(cartStore).totalAmount))}</span></div><div class="flex flex-wrap justify-between gap-2"><span style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("checkout.shippingCost"))}</span><span class="font-bold">${ssrInterpolate(unref(formatRupiah)(unref(shippingCost)))}</span></div><div class="flex flex-wrap justify-between gap-2"><span style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("checkout.serviceFee"))}</span><span class="font-bold">${ssrInterpolate(unref(formatRupiah)(SERVICE_FEE))}</span></div></div><div class="bg-[#6C9CE6] border-[3px] p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)", "box-shadow": "4px 4px 0px var(--shadow-btn)" })}"><span class="font-display text-xs uppercase">${ssrInterpolate(unref(t)("checkout.grandTotal"))}</span><span class="font-mono text-xl sm:text-2xl break-words font-bold">${ssrInterpolate(unref(formatRupiah)(unref(grandTotal)))}</span></div><button type="button"${ssrIncludeBooleanAttr(unref(processingOrder)) ? " disabled" : ""} class="nb-btn-yellow w-full py-3.5 text-xs flex items-center justify-center gap-2">`);
      if (unref(processingOrder)) {
        _push(`<span>${ssrInterpolate(unref(t)("checkout.processingOrder"))}</span>`);
      } else {
        _push(`<span>${ssrInterpolate(unref(t)("checkout.placeOrder"))}</span>`);
      }
      _push(`</button><p class="font-mono text-[10px] text-center" style="${ssrRenderStyle({ "color": "var(--text-muted)" })}">${ssrInterpolate(unref(t)("checkout.terms"))}</p></div></aside></div>`);
      if (unref(createdOrder)) {
        _push(ssrRenderComponent(_component_DemoPaymentModal, {
          transaction: unref(createdOrder),
          onPaid: handleDemoPaid,
          onClose: finishDemoPayment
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/checkout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=checkout-Bz-7-6K6.mjs.map
