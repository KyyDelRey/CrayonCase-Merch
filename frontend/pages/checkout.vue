<template>
  <div
    class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full space-y-6"
  >
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold" style="color: var(--text-main);">
      <NuxtLink
        to="/"
        class="border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] transition-colors"
        style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);"
      >
        {{ t('nav.bandHome') }}
      </NuxtLink>
      <span>/</span><NuxtLink to="/shop" class="underline underline-offset-4">{{ t('nav.merchShop') }}</NuxtLink>
      <span>/</span>
      <NuxtLink
        to="/cart"
        class="border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] transition-colors"
        style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);"
      >
        {{ t('checkout.bag') }}
      </NuxtLink>
      <span>/</span>
      <span class="bg-[#6C9CE6] border-2 px-2.5 py-0.5" style="color: #0F172A; border-color: var(--border-main);">
        {{ t('checkout.title') }}
      </span>
    </nav>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Left Column -->
      <div class="lg:col-span-8 min-w-0 space-y-6">
        <!-- 1. Delivery & Shipping Address -->
        <section class="nb-card p-4 sm:p-6">
          <div
            class="flex flex-wrap items-center gap-2.5 pb-4 mb-5 border-b-[3px] border-[var(--border-main)]"
          >
            <span class="nb-sticker bg-[#7DD3FC] text-[#0F172A]">{{ t('checkout.step1') }}</span>
            <h1 class="font-display text-base sm:text-lg uppercase">
              {{ t('checkout.shippingTitle') }}
            </h1>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label
                for="checkout-name"
                class="block font-mono font-bold uppercase mb-1.5"
              >
                {{ t('checkout.recipientName') }}
              </label>
              <input
                id="checkout-name"
                v-model="customerName"
                type="text"
                :placeholder="t('checkout.recipientPlaceholder')"
                class="nb-input text-xs"
              />
            </div>
            <div>
              <label
                for="checkout-phone"
                class="block font-mono font-bold uppercase mb-1.5"
              >
                {{ t('checkout.phoneLabel') }}
              </label>
              <input
                id="checkout-phone"
                :value="customerPhone"
                @input="filterPhone"
                @blur="validatePhone"
                type="tel"
                inputmode="numeric"
                autocomplete="tel"
                :aria-invalid="!!phoneError"
                :aria-describedby="phoneError ? 'checkout-phone-error' : undefined"
                :placeholder="t('checkout.phonePlaceholder')"
                class="nb-input text-xs font-mono"
              />
              <p v-if="phoneError" id="checkout-phone-error" role="alert" class="mt-2 border-2 border-[var(--border-main)] bg-[#FDA4AF] text-[#0F172A] p-2 font-bold shadow-[2px_2px_0px_var(--shadow-btn)]">{{ phoneError }}</p>
            </div>
            <div class="md:col-span-2">
              <label
                for="checkout-address"
                class="block font-mono font-bold uppercase mb-1.5"
              >
                {{ t('checkout.addressLabel') }}
              </label>
              <textarea
                id="checkout-address"
                v-model="shippingAddress"
                rows="2"
                :placeholder="t('checkout.addressPlaceholder')"
                class="nb-input text-xs"
              ></textarea>
            </div>
            <div class="md:col-span-2">
              <label
                for="checkout-notes"
                class="block font-mono font-bold uppercase mb-1.5"
              >
                {{ t('checkout.notesLabel') }}
              </label>
              <input
                id="checkout-notes"
                v-model="notes"
                type="text"
                :placeholder="t('checkout.notesPlaceholder')"
                class="nb-input text-xs"
              />
            </div>
          </div>
        </section>

        <!-- 2. Shipping Courier Radio Cards -->
        <section class="nb-card p-4 sm:p-6">
          <div
            class="flex flex-wrap items-center gap-2.5 pb-4 mb-5 border-b-[3px] border-[var(--border-main)]"
          >
            <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">{{ t('checkout.step2') }}</span>
            <h2 class="font-display text-base sm:text-lg uppercase">
              {{ t('checkout.courierTitle') }}
            </h2>
          </div>

          <div class="space-y-3 text-xs">
            <label
              v-for="c in courierOptions"
              :key="c.id"
              class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 sm:p-4 border-[3px] border-[var(--border-main)] cursor-pointer transition-all"
              :class="
                selectedCourier === c.name
                  ? 'bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)] sm:shadow-[4px_4px_0px_var(--shadow-btn)]'
                  : 'bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]'
              "
            >
              <div class="flex min-w-0 items-center gap-3">
                <input
                  type="radio"
                  name="shipping_courier"
                  v-model="selectedCourier"
                  :value="c.name"
                  class="w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#0F172A]"
                />
                <div class="min-w-0 break-words">
                  <span class="font-bold text-sm block">{{
                    c.label
                  }}</span>
                  <span class="font-mono text-[11px] opacity-80"
                    >{{ t('checkout.eta', { eta: c.eta }) }}</span
                  >
                </div>
              </div>
              <span
                class="shrink-0 self-end sm:self-auto font-mono font-bold text-sm bg-[var(--bg-surface)] text-[var(--text-main)] border-2 border-[var(--border-main)] px-2.5 py-1"
              >
                {{ formatRupiah(c.cost) }}
              </span>
            </label>
          </div>
        </section>

        <!-- 3. Payment Method Radio Cards -->
        <section class="nb-card p-4 sm:p-6">
          <div
            class="flex flex-wrap items-center gap-2.5 pb-4 mb-5 border-b-[3px] border-[var(--border-main)]"
          >
            <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A]">{{ t('checkout.step3') }}</span>
            <h2 class="font-display text-base sm:text-lg uppercase">
              {{ t('checkout.paymentTitle') }}
            </h2>
          </div>

          <div class="space-y-3 text-xs">
            <label
              v-for="p in paymentMethods"
              :key="p.id"
              class="flex items-start gap-3 p-3 sm:p-4 border-[3px] border-[var(--border-main)] cursor-pointer transition-all"
              :class="
                selectedPayment === p.name
                  ? 'bg-[#6C9CE6] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)] sm:shadow-[4px_4px_0px_var(--shadow-btn)]'
                  : 'bg-[var(--bg-muted)] text-[var(--text-main)] hover:bg-[var(--bg-surface)]'
              "
            >
              <input
                type="radio"
                name="payment_method"
                v-model="selectedPayment"
                :value="p.name"
                class="mt-1 w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#0F172A]"
              />
              <div class="min-w-0 break-words">
                <span class="font-bold text-sm block">{{
                  p.label
                }}</span>
                <span class="text-[11px] opacity-80 font-medium">{{
                  p.desc
                }}</span>
              </div>
            </label>
          </div>
        </section>
      </div>

      <!-- Right Column -->
      <aside class="lg:col-span-4 min-w-0 space-y-6">
        <div class="nb-card p-4 sm:p-5">
          <h2
            class="font-display text-sm uppercase pb-3 mb-3 border-b-[3px] border-[var(--border-main)]"
          >
            {{ t('checkout.itemsManifest', { count: cartStore.totalCount }) }}
          </h2>
          <div
            class="divide-y-2 divide-dashed divide-[var(--border-soft)] text-xs max-h-72 overflow-y-auto pr-1"
          >
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <div class="flex flex-1 items-center gap-3 min-w-0">
                <div
                  class="w-12 h-12 bg-[var(--bg-muted)] border-2 border-[var(--border-main)] overflow-hidden flex-shrink-0"
                >
                  <img
                    :src="item.product.image_url"
                    :alt="item.product.name"
                    class="w-full h-full object-cover"
                    @error="
                      (e: any) =>
                        (e.target.src =
                          '/images/merch/blackshirt-front.jpg')
                    "
                  />
                </div>
                <div class="min-w-0">
                  <p class="font-bold truncate">{{ item.product.name }}</p>
                  <p v-if="item.size" class="font-mono text-xs font-bold">{{ t('common.sizeLabel', { size: item.size }) }}</p>
                  <p class="font-mono text-[11px] text-[var(--text-muted)]">
                    {{ item.quantity }} x
                    {{
                      formatRupiah(
                        item.product.discount_price > 0
                          ? item.product.discount_price
                          : item.product.price,
                      )
                    }}
                  </p>
                </div>
              </div>
              <span class="font-mono font-bold flex-shrink-0">
                {{
                  formatRupiah(
                    (item.product.discount_price > 0
                      ? item.product.discount_price
                      : item.product.price) * item.quantity,
                  )
                }}
              </span>
            </div>
          </div>
        </div>

        <div class="nb-card p-4 sm:p-6 space-y-4">
          <div
            class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2"
            style="border-color: var(--border-soft);"
          >
            <h2 class="font-display text-base uppercase" style="color: var(--text-main);">
              {{ t('checkout.paymentSummary') }}
            </h2>
            <span class="nb-sticker bg-[#6C9CE6]" style="color: #0F172A;">IDR</span>
          </div>

          <div
            class="space-y-2.5 font-mono text-xs border-b-2 border-dashed pb-4"
            style="border-color: var(--border-soft); color: var(--text-main);"
          >
            <div class="flex flex-wrap justify-between gap-2">
              <span style="color: var(--text-muted);">{{ t('checkout.itemsSubtotal') }}</span>
              <span class="font-bold">{{ formatRupiah(cartStore.totalAmount) }}</span>
            </div>
            <div class="flex flex-wrap justify-between gap-2">
              <span style="color: var(--text-muted);">{{ t('checkout.shippingCost') }}</span>
              <span class="font-bold">{{ formatRupiah(shippingCost) }}</span>
            </div>
            <div class="flex flex-wrap justify-between gap-2">
              <span style="color: var(--text-muted);">{{ t('checkout.serviceFee') }}</span>
              <span class="font-bold">{{ formatRupiah(SERVICE_FEE) }}</span>
            </div>
          </div>

          <div
            class="bg-[#6C9CE6] border-[3px] p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2"
            style="color: #0F172A; border-color: var(--border-main); box-shadow: 4px 4px 0px var(--shadow-btn);"
          >
            <span class="font-display text-xs uppercase">{{ t('checkout.grandTotal') }}</span>
            <span class="font-mono text-xl sm:text-2xl break-words font-bold">{{ formatRupiah(grandTotal) }}</span>
          </div>

          <button
            type="button"
            @click="submitOrder"
            :disabled="processingOrder"
            class="nb-btn-yellow w-full py-3.5 text-xs flex items-center justify-center gap-2"
          >
            <span v-if="processingOrder">{{ t('checkout.processingOrder') }}</span>
            <span v-else>{{ t('checkout.placeOrder') }}</span>
          </button>

          <p class="font-mono text-[10px] text-center" style="color: var(--text-muted);">
            {{ t('checkout.terms') }}
          </p>
        </div>
      </aside>
    </div>
    <DemoPaymentModal
      v-if="createdOrder"
      :transaction="createdOrder"
      @paid="handleDemoPaid"
      @close="finishDemoPayment"
    />
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useCartStore } from "~/stores/cart";
import { useFormat } from "~/composables/useFormat";
import { useApi } from "~/composables/useApi";
import { useToast } from "~/composables/useToast";
import { useLocale } from "~/composables/useLocale";
import type { Order } from "~/types/transaction";

const authStore = useAuthStore();
const cartStore = useCartStore();
const { apiFetch } = useApi();
const { formatRupiah } = useFormat();
const { showToast } = useToast();
const { t, translateError } = useLocale();

const SERVICE_FEE = 1000;

const customerName = ref("");
const customerPhone = ref("");
const { phoneError, filterPhone, validatePhone } = usePhoneInput(customerPhone);
const shippingAddress = ref("");
const notes = ref("");
const processingOrder = ref(false);
const createdOrder = ref<Order | null>(null);

const selectedCourier = ref("Express Courier (J&T Express)");
const courierOptions = computed(() => [
  {
    id: 1,
    name: "Express Courier (J&T Express)",
    label: t("checkout.courier1Name"),
    cost: 15000,
    eta: t("checkout.courier1Eta"),
  },
  {
    id: 2,
    name: "Standard Saver (SiCepat Halo)",
    label: t("checkout.courier2Name"),
    cost: 10000,
    eta: t("checkout.courier2Eta"),
  },
  {
    id: 3,
    name: "Cargo & Heavy Freight (JNE Trucking)",
    label: t("checkout.courier3Name"),
    cost: 25000,
    eta: t("checkout.courier3Eta"),
  },
]);

const selectedPayment = ref("Bank Transfer / Virtual Account (BCA)");
const paymentMethods = computed(() => [
  {
    id: 1,
    name: "Bank Transfer / Virtual Account (BCA)",
    label: t("checkout.pay1Name"),
    desc: t("checkout.pay1Desc"),
  },
  {
    id: 2,
    name: "Credit / Debit Card (VISA / MasterCard)",
    label: t("checkout.pay2Name"),
    desc: t("checkout.pay2Desc"),
  },
  {
    id: 3,
    name: "E-Wallet / QRIS Instant Pay",
    label: t("checkout.pay3Name"),
    desc: t("checkout.pay3Desc"),
  },
  {
    id: 4,
    name: "Cash on Delivery (COD)",
    label: t("checkout.pay4Name"),
    desc: t("checkout.pay4Desc"),
  },
]);

const shippingCost = computed(() => {
  const selected = courierOptions.value.find(
    (c) => c.name === selectedCourier.value,
  );
  return selected ? selected.cost : 15000;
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
  { immediate: true },
);

onMounted(async () => {
  if (!authStore.isAuthenticated) {
    showToast(
      t("checkout.toast.authMsg"),
      "warning",
      t("checkout.toast.authTitle"),
    );
    navigateTo("/login");
    return;
  }

  await cartStore.fetchCart();

  if (cartStore.items.length === 0) {
    showToast(
      t("checkout.toast.bagEmptyMsg"),
      "warning",
      t("checkout.toast.bagEmptyTitle"),
    );
    navigateTo("/cart");
    return;
  }

  if (authStore.user) {
    customerName.value = authStore.user.name || "";
    customerPhone.value = authStore.user.phone || "";
    shippingAddress.value = authStore.user.address || "";
  }
});

const submitOrder = async () => {
  if (processingOrder.value || !validatePhone()) return;
  if (!customerName.value.trim()) {
    showToast(
      t("checkout.toast.nameRequired"),
      "warning",
      t("checkout.toast.requiredTitle"),
    );
    return;
  }
  if (!shippingAddress.value.trim()) {
    showToast(
      t("checkout.toast.addressRequired"),
      "warning",
      t("checkout.toast.requiredTitle"),
    );
    return;
  }

  processingOrder.value = true;
  try {
    const payload = {
      customer_name: customerName.value.trim(),
      customer_phone: customerPhone.value.trim(),
      shipping_address: shippingAddress.value.trim(),
      shipping_method: selectedCourier.value,
      payment_method: selectedPayment.value,
      notes: notes.value.trim(),
    };

    const res: any = await apiFetch("/checkout", {
      method: "POST",
      body: payload,
    });

    if (res?.data) {
      const invoiceNum =
        res.data.invoice_number ||
        res.data.invoice_code ||
        `INV-${res.data.id}`;
      showToast(
        t("checkout.toast.successMsg", { invoice: invoiceNum }),
        "success",
        t("checkout.toast.successTitle"),
        6000,
      );
      await cartStore.fetchCart();
      createdOrder.value = res.data as Order;
    } else {
      showToast(
        res?.message
          ? translateError(res, "checkout.toast.failedMsg")
          : t("checkout.toast.failedMsg"),
        "error",
        t("checkout.toast.errorTitle"),
      );
    }
  } catch (err: any) {
    console.error("Error creating order", err);
    const errorMsg = translateError(
      err?.data?.error || err?.data?.message || err,
      "checkout.toast.serverError",
    );
    showToast(errorMsg, "error", t("checkout.toast.failedTitle"));
  } finally {
    processingOrder.value = false;
  }
};

const handleDemoPaid = (updated: Order) => {
  if (createdOrder.value && updated) {
    createdOrder.value = { ...createdOrder.value, ...updated };
  }
};

const finishDemoPayment = () => {
  createdOrder.value = null;
  navigateTo("/orders");
};
</script>
