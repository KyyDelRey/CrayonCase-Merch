<template>
  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 w-full">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <nav class="flex flex-wrap items-center gap-2 font-mono text-xs font-bold mb-2" style="color: var(--text-main);">
          <NuxtLink
            to="/"
            class="border-2 px-2.5 py-0.5 hover:bg-[#6C9CE6] hover:text-[#0F172A] transition-colors"
            style="background-color: var(--bg-surface); color: var(--text-main); border-color: var(--border-main);"
          >
            {{ t('common.home') }}
          </NuxtLink>
          <span>/</span>
          <span class="bg-[#7DD3FC] border-2 px-2.5 py-0.5" style="color: #0F172A; border-color: var(--border-main);">
            {{ t('orders.orderManifest') }}
          </span>
        </nav>
        <h1 class="font-display text-2xl sm:text-3xl uppercase tracking-tight">
          {{ t('orders.title') }}
        </h1>
      </div>
      <NuxtLink to="/products" class="nb-btn-yellow px-5 py-2.5 text-xs">
        {{ t('orders.shopMore') }}
      </NuxtLink>
    </div>

    <!-- Filter Tabs -->
    <div class="flex flex-wrap gap-2 mb-6">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        type="button"
        @click="changeTab(tab.value)"
        :class="[
          'min-h-11 md:min-h-0 px-4 py-2 border-[3px] font-bold text-xs uppercase transition-all whitespace-nowrap',
          activeTab === tab.value
            ? 'bg-[#7DD3FC] text-[#0F172A] shadow-[3px_3px_0px_var(--shadow-btn)]'
            : 'bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[#6C9CE6] hover:text-[#0F172A]',
        ]"
        style="border-color: var(--border-main);"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Loading -->
    <div
      v-if="loading"
      class="nb-card p-6 sm:p-12 text-center font-mono text-xs font-bold uppercase"
    >
      {{ t('orders.loading') }}
    </div>

    <!-- Empty -->
    <div
      v-else-if="orders.length === 0"
      class="nb-card p-6 sm:p-14 text-center space-y-4"
    >
      <span class="nb-sticker bg-[#6C9CE6]">{{ t('orders.emptyBadge') }}</span>
      <h2 class="font-display text-xl uppercase">{{ t('orders.emptyTitle') }}</h2>
      <p class="text-xs text-[var(--text-muted)]">
        {{ t('orders.emptyDesc') }}
      </p>
      <NuxtLink
        to="/products"
        class="nb-btn-yellow inline-block px-6 py-2.5 text-xs"
      >
        {{ t('orders.startShopping') }}
      </NuxtLink>
    </div>

    <!-- Ticket / Manifest Cards -->
    <div v-else class="space-y-5">
      <div
        v-for="order in orders"
        :key="order.id"
        class="nb-card overflow-hidden"
      >
        <!-- Ticket Header -->
        <div
          class="px-3 sm:px-5 py-3.5 border-b-[3px] flex flex-wrap items-center justify-between gap-2 sm:gap-3"
          style="background-color: var(--bg-muted); border-color: var(--border-main);"
        >
          <div class="min-w-0 max-w-full flex items-center gap-2 sm:gap-3 flex-wrap font-mono text-xs">
            <span class="max-w-full [overflow-wrap:anywhere] px-2.5 py-0.5 font-bold" style="background-color: #0F172A; color: #6C9CE6;">
              {{ order.invoice_number }}
            </span>
            <span class="font-bold" style="color: var(--text-muted);">{{
              formatDate(order.created_at)
            }}</span>
          </div>

          <span class="nb-sticker" :class="getStatusBadgeClass(order.status)">
            {{ getStatusLabel(order.status) }}
          </span>
        </div>

        <!-- Items List -->
        <div class="p-3 sm:p-5 divide-y-2 divide-dashed divide-[var(--border-soft)] text-xs" style="color: var(--text-main);">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="py-3 first:pt-0 last:pb-0 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4"
          >
            <div class="flex flex-1 items-center gap-3 sm:gap-3.5 min-w-0">
              <img
                :src="item.product?.image_url || '/images/merch/blackshirt-front.jpg'"
                :alt="item.product_name"
                class="w-14 h-14 object-cover border-2 flex-shrink-0"
                style="background-color: var(--bg-muted); border-color: var(--border-main);"
              />
              <div class="min-w-0">
                <h3 class="font-bold text-sm truncate">
                  {{ item.product_name }}
                </h3>
                <p v-if="item.size" class="font-mono text-xs font-bold">{{ t('common.sizeLabel', { size: item.size }) }}</p>
                <p class="font-mono text-[11px] mt-0.5" style="color: var(--text-muted);">
                  {{ t('orders.qty') }}: {{ item.quantity }} ×
                  {{ formatRupiah(item.product_price) }}
                </p>
                <OrderReviewAction :status="order.status" :item="item" @write="reviewItem = item" />
              </div>
            </div>
            <div class="font-mono font-bold text-sm flex-shrink-0">
              {{ formatRupiah(item.subtotal) }}
            </div>
          </div>
        </div>

        <!-- Ticket Footer -->
        <div
          class="px-3 sm:px-5 py-3.5 border-t-2 border-dashed flex flex-wrap items-center justify-between gap-4 text-xs break-words"
          style="background-color: var(--bg-surface); border-color: var(--border-main);"
        >
          <div class="min-w-0 [overflow-wrap:anywhere] font-mono text-[11px] space-y-1.5" style="color: var(--text-muted);">
            <div>
              {{ t('orders.courier') }}
              <strong style="color: var(--text-main);">{{
                order.shipping_method
              }}</strong>
            </div>
            <TrackingNumberBox
              v-if="order.tracking_number"
              :tracking-number="order.tracking_number"
            />
            <div>
              {{ t('orders.payment') }}
              <strong style="color: var(--text-main);">{{ order.payment_method }}</strong>
            </div>
          </div>

          <div class="flex w-full sm:w-auto flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div class="min-w-0 sm:text-right">
              <span
                class="font-mono text-[10px] uppercase block"
                style="color: var(--text-muted);"
                >{{ t('orders.grandTotal') }}</span
              >
              <span class="font-mono text-lg font-bold" style="color: var(--text-main);">
                {{ formatRupiah(order.grand_total) }}
              </span>
            </div>

            <button
              type="button"
              @click="openDetail(order)"
              class="nb-btn-white px-4 py-2 text-xs"
            >
              {{ t('orders.viewTicket') }}
            </button>
            <button
              v-if="order.status === 'pending'"
              type="button"
              :aria-label="t('orders.payNowAria', { invoice: order.invoice_number })"
              class="nb-btn-white bg-[#FACC15] text-[#0F172A] px-4 py-2 text-xs"
              @click="payingOrder = order"
            >
              {{ t('orders.payNow') }}
            </button>
            <button v-if="order.status === 'pending'" type="button" :disabled="cancelling !== null" class="nb-btn-white bg-[#FDA4AF] px-4 py-2 text-xs disabled:opacity-50" @click="cancelOrder(order)">
              {{ cancelling === order.id ? t('orders.cancelling') : t('orders.cancelOrder') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Rincian Pesanan -->
    <div
      v-if="selectedOrder"
      class="fixed inset-0 bg-[#0F172A]/70 z-[80] flex items-center justify-center p-4"
      @click.self="selectedOrder = null"
    >
      <div
        class="nb-card nb-modal-panel max-w-xl w-full p-4 sm:p-6 space-y-5 text-xs"
      >
        <div
          class="flex items-center justify-between gap-3 pb-3 border-b-[3px]"
          style="border-color: var(--border-main);"
        >
          <div>
            <h3 class="font-display text-lg uppercase" style="color: var(--text-main);">
              {{ t('orders.ticketTitle') }}
            </h3>
            <p class="font-mono font-bold" style="color: var(--text-muted);">
              {{ selectedOrder.invoice_number }}
            </p>
          </div>
          <button
            type="button"
            @click="selectedOrder = null"
            :aria-label="t('orders.closeTicketModalAria')"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 border-2 font-bold flex items-center justify-center"
            style="background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);"
          >
            ✕
          </button>
        </div>

        <div class="space-y-4">
          <div
            class="border-2 p-3 flex flex-wrap justify-between items-center gap-2"
            style="background-color: var(--bg-muted); border-color: var(--border-main);"
          >
            <span class="font-mono font-bold uppercase" style="color: var(--text-main);">{{ t('orders.statusLabel') }}</span>
            <span
              class="nb-sticker"
              :class="getStatusBadgeClass(selectedOrder.status)"
            >
              {{ getStatusLabel(selectedOrder.status) }}
            </span>
          </div>

          <TrackingNumberBox
            v-if="selectedOrder.tracking_number"
            :tracking-number="selectedOrder.tracking_number"
          />

          <div>
            <h4 class="font-mono font-bold uppercase mb-1.5">
              {{ t('orders.shippingDestination') }}
            </h4>
            <div
              class="p-3 border-2 leading-relaxed"
              style="background-color: var(--bg-muted); border-color: var(--border-main); color: var(--text-main);"
            >
              <p class="font-bold">
                {{ selectedOrder.customer_name }} ({{
                  selectedOrder.customer_phone
                }})
              </p>
              <p>{{ selectedOrder.shipping_address }}</p>
              <p
                v-if="selectedOrder.notes"
                class="mt-1 font-mono text-[11px]"
                style="color: var(--text-muted);"
              >
                {{ t('orders.note') }}: "{{ selectedOrder.notes }}"
              </p>
            </div>
          </div>

          <div>
            <h4 class="font-mono font-bold uppercase mb-1.5">{{ t('orders.items') }}</h4>
            <div
              class="divide-y-2 border-2"
              style="border-color: var(--border-main);"
            >
              <div
                v-for="item in selectedOrder.items"
                :key="item.id"
                class="p-2.5 flex flex-wrap sm:flex-nowrap justify-between items-center gap-3"
                style="border-color: var(--border-soft);"
              >
                <div>
                  <p class="font-bold">{{ item.product_name }}</p>
                  <p v-if="item.size" class="font-mono text-xs font-bold">{{ t('common.sizeLabel', { size: item.size }) }}</p>
                  <p class="font-mono text-[10px]" style="color: var(--text-muted);">
                    {{ item.quantity }} × {{ formatRupiah(item.product_price) }}
                  </p>
                  <OrderReviewAction :status="selectedOrder.status" :item="item" @write="reviewItem = item" />
                </div>
                <span class="font-mono font-bold" style="color: var(--text-main);">{{
                  formatRupiah(item.subtotal)
                }}</span>
              </div>
            </div>
          </div>

          <div
            class="pt-3 border-t-2 border-dashed space-y-1.5 font-mono"
            style="border-color: var(--border-main); color: var(--text-main);"
          >
            <div class="flex flex-wrap justify-between gap-2">
              <span>{{ t('orders.productSubtotal') }}</span>
              <span>{{ formatRupiah(selectedOrder.total_product_price) }}</span>
            </div>
            <div class="flex flex-col sm:flex-row sm:justify-between gap-2">
              <span>{{ t('orders.shippingWithMethod', { method: selectedOrder.shipping_method }) }}</span>
              <span>{{ formatRupiah(selectedOrder.shipping_cost) }}</span>
            </div>
            <div
              v-if="getServiceFee(selectedOrder) > 0"
              class="flex flex-wrap justify-between gap-2"
            >
              <span>{{ t('orders.serviceFee') }}</span>
              <span>{{ formatRupiah(getServiceFee(selectedOrder)) }}</span>
            </div>
            <div
              class="flex flex-wrap justify-between gap-2 font-bold text-sm bg-[#6C9CE6] border-2 p-2.5 mt-2"
              style="color: #0F172A; border-color: var(--border-main);"
            >
              <span>{{ t('orders.grandTotalColon') }}</span>
              <span>{{ formatRupiah(selectedOrder.grand_total) }}</span>
            </div>
          </div>
        </div>

        <div class="pt-2 flex flex-wrap justify-end gap-2.5">
          <button
            v-if="selectedOrder.status === 'pending'"
            type="button"
            :aria-label="t('orders.payNowAria', { invoice: selectedOrder.invoice_number })"
            class="nb-btn-white bg-[#FACC15] text-[#0F172A] px-4 py-2 text-xs"
            @click="payingOrder = selectedOrder"
          >
            {{ t('orders.payNow') }}
          </button>
          <button v-if="selectedOrder.status === 'pending'" type="button" :disabled="cancelling !== null" class="nb-btn-white bg-[#FDA4AF] px-4 py-2 text-xs disabled:opacity-50" @click="cancelOrder(selectedOrder)">{{ cancelling === selectedOrder.id ? t('orders.cancelling') : t('orders.cancelOrder') }}</button>
          <button
            type="button"
            @click="selectedOrder = null"
            class="nb-btn-yellow px-6 py-2 text-xs"
          >
            {{ t('orders.closeTicket') }}
          </button>
        </div>
      </div>
    </div>
    <OrderReviewModal v-if="reviewItem" :item="reviewItem" @close="reviewItem = null" @posted="markReviewed" @refresh="fetchOrders" />
    <DemoPaymentModal
      v-if="payingOrder"
      :transaction="payingOrder"
      @close="payingOrder = null"
      @paid="handleDemoPaid"
    />
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useFormat } from "~/composables/useFormat";
import { useLocale } from "~/composables/useLocale";
import type { Order } from "~/types/transaction";

const authStore = useAuthStore();
const { apiFetch } = useApi();
const { formatRupiah, formatDate } = useFormat();
const { t, translateError } = useLocale();

const orders = ref<Order[]>([]);
const loading = ref(false);
const activeTab = ref("all");
const selectedOrder = ref<Order | null>(null);
const payingOrder = ref<Order | null>(null);
const cancelling = ref<number | null>(null);
const { showToast } = useToast();

const handleDemoPaid = async (updated: Order) => {
  const targetId = payingOrder.value?.id ?? updated.id;
  if (targetId) {
    const local = orders.value.find((order) => order.id === targetId);
    if (local) local.status = "processing";
    if (selectedOrder.value?.id === targetId) {
      selectedOrder.value = {
        ...selectedOrder.value,
        ...updated,
        status: "processing",
      };
    }
  }
  await fetchOrders();
};
const cancelOrder = async (order: Order) => {
  if (cancelling.value !== null || order.status !== 'pending') return;
  if (!window.confirm(t('orders.confirmCancel'))) return;
  cancelling.value = order.id;
  try {
    await apiFetch(`/orders/${order.id}/cancel`, { method: 'POST' });
    order.status = 'cancelled';
    if (selectedOrder.value && selectedOrder.value.id === order.id) selectedOrder.value.status = 'cancelled';
    await fetchOrders();
    showToast(t('orders.cancelSuccess'), 'success');
  } catch (err: any) {
    showToast(translateError(err, 'orders.cancelFailed'), 'error');
    await fetchOrders();
  } finally { cancelling.value = null; }
};
const reviewItem = ref<any>(null);
const markReviewed = (review: { product_id: number; rating: number }) => {
  // The same product may occur in several orders or size variants.
  const reviewOrders: Order[] = [...orders.value];
  if (selectedOrder.value) reviewOrders.push(selectedOrder.value);
  for (const order of reviewOrders) {
    for (const item of order.items || []) {
      if (item.product_id === review.product_id) {
        item.is_reviewed = true;
        item.review_rating = review.rating;
      }
    }
  }
  reviewItem.value = null;
};

const tabs = computed(() => [
  { label: t("status.all"), value: "all" },
  { label: t("status.pending"), value: "pending" },
  { label: t("status.processing"), value: "processing" },
  { label: t("status.shipped"), value: "shipped" },
  { label: t("status.completed"), value: "completed" },
  { label: t("status.cancelled"), value: "cancelled" },
]);

const fetchOrders = async () => {
  if (!authStore.isAuthenticated) {
    navigateTo("/login");
    return;
  }
  loading.value = true;
  try {
    const url =
      activeTab.value === "all"
        ? "/orders"
        : `/orders?status=${activeTab.value}`;
    const res: any = await apiFetch(url);
    orders.value = res.data || [];
    if (selectedOrder.value) {
      const updated = orders.value.find(order => order.id === selectedOrder.value?.id);
      if (updated) selectedOrder.value = updated;
    }
  } catch (err) {
    console.error("Error orders:", err);
  } finally {
    loading.value = false;
  }
};

const changeTab = (tab: string) => {
  activeTab.value = tab;
  fetchOrders();
};

const openDetail = (order: Order) => {
  selectedOrder.value = order;
};

const getServiceFee = (order: Order) => {
  const diff =
    (order.grand_total || 0) -
    (order.total_product_price || 0) -
    (order.shipping_cost || 0);
  return diff > 0 ? diff : 0;
};

const getStatusLabel = (status: string) => {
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

const getStatusBadgeClass = (status: string) => {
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

onMounted(() => {
  fetchOrders();
});
</script>
