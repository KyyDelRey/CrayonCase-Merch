<template>
  <div class="space-y-5">
    <!-- Filter & Search Toolbar -->
    <div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
      <div class="w-full sm:flex-1 min-w-0 sm:min-w-[240px] max-w-md">
        <input
          v-model="searchQuery"
          @input="fetchTransactions"
          type="text"
          :placeholder="t('admin.transaction.searchPlaceholder')"
          class="nb-input py-2 text-xs"
        />
      </div>

      <div class="flex max-w-full flex-wrap items-center gap-2.5">
        <span class="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
          {{ t('admin.transaction.statusLabel') }}
        </span>
        <select
          v-model="selectedStatus"
          @change="fetchTransactions"
          :aria-label="t('admin.transaction.filterAria')"
          class="nb-input py-2 text-xs font-mono font-bold uppercase w-auto"
        >
          <option value="all">{{ t('admin.transaction.allStatus') }}</option>
          <option value="pending" class="bg-[#FDE047] text-[#0F172A]">{{ t('status.pending') }}</option>
          <option value="processing" class="bg-[#7DD3FC] text-[#0F172A]">{{ t('status.processing') }}</option>
          <option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]">{{ t('status.shipped') }}</option>
          <option value="completed" class="bg-[#86EFAC] text-[#0F172A]">{{ t('status.completed') }}</option>
          <option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]">{{ t('status.cancelled') }}</option>
        </select>
      </div>
    </div>

    <!-- Orders Table -->
    <div class="nb-card overflow-hidden">
      <div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" :aria-label="t('admin.transaction.tableAria')">
        <table class="w-full min-w-[1120px] text-left border-collapse">
          <thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase">
            <tr>
              <th class="p-4 whitespace-nowrap">{{ t('admin.transaction.colInvoice') }}</th>
              <th class="p-4">{{ t('admin.transaction.colCustomer') }}</th>
              <th class="p-4">{{ t('admin.transaction.colAddress') }}</th>
              <th class="p-4">{{ t('admin.transaction.colPayment') }}</th>
              <th class="p-4 whitespace-nowrap">{{ t('admin.transaction.colTracking') }}</th>
              <th class="p-4 whitespace-nowrap">{{ t('admin.transaction.colGrandTotal') }}</th>
              <th class="p-4 whitespace-nowrap">{{ t('admin.transaction.colStatus') }}</th>
              <th class="p-4 text-right whitespace-nowrap">{{ t('admin.transaction.colActions') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y-2 divide-[var(--border-main)]/20">
            <tr
              v-for="trx in transactions"
              :key="trx.id"
              class="hover:bg-[var(--bg-muted)]/50 transition-colors"
            >
              <td class="p-4 font-mono font-bold whitespace-nowrap">{{ trx.invoice_number }}</td>
              <td class="p-4">
                <div class="font-bold">{{ trx.customer_name }}</div>
                <div class="font-mono text-[10px] text-[var(--text-muted)]">{{ trx.customer_phone }}</div>
              </td>
              <td class="p-4 max-w-xs truncate" :title="trx.shipping_address">
                {{ trx.shipping_address }}
              </td>
              <td class="p-4">
                <div class="font-bold">{{ trx.payment_method }}</div>
                <div class="font-mono text-[10px] text-[var(--text-muted)]">{{ trx.shipping_method }}</div>
              </td>
              <td class="p-4 whitespace-nowrap font-mono text-[11px]">
                <span
                  v-if="trx.tracking_number && trx.tracking_number.trim()"
                  :title="trx.tracking_number.trim()"
                  class="inline-block max-w-[180px] truncate align-middle border-2 border-[var(--border-main)] bg-[var(--bg-muted)] px-2 py-1 font-bold text-[var(--text-main)]"
                >
                  {{ trx.tracking_number.trim() }}
                </span>
                <span v-else class="font-bold text-[var(--text-muted)]">—</span>
              </td>
              <td class="p-4 font-mono font-bold whitespace-nowrap">{{ formatRupiah(trx.grand_total) }}</td>
              <td class="p-4 whitespace-nowrap">
                <span class="nb-sticker" :class="getStatusBadgeClass(trx.status)">
                  {{ statusLabel(trx.status) }}
                </span>
              </td>
              <td class="p-4 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  @click="openDetail(trx)"
                  class="nb-btn-white px-3 py-1.5 text-[11px]"
                >
                  {{ t('admin.transaction.detail') }}
                </button>
                <button
                  type="button"
                  @click="openStatusModal(trx)"
                  :disabled="trx.status === 'cancelled'"
                  class="nb-btn-yellow px-3 py-1.5 text-[11px]"
                >
                  {{ t('admin.transaction.status') }}
                </button>
              </td>
            </tr>

            <tr v-if="transactions.length === 0">
              <td colspan="8" class="p-12 text-center font-mono text-[var(--text-muted)]">
                {{ t('admin.transaction.noTransactions') }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Update Status -->
    <div
      v-if="statusModalOpen && activeTransaction"
      class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"
      @click.self="statusModalOpen = false"
    >
      <div class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs">
        <div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]">
          <div class="min-w-0">
            <h3 class="font-display text-base uppercase">{{ t('admin.transaction.updateTitle') }}</h3>
            <p class="font-mono text-[11px] text-[var(--text-muted)]">{{ activeTransaction.invoice_number }}</p>
          </div>
          <button
            type="button"
            @click="statusModalOpen = false"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"
            :aria-label="t('admin.transaction.closeStatusAria')"
          >
            ✕
          </button>
        </div>

        <div>
          <label for="order-status-select" class="block font-mono font-bold uppercase mb-1.5">
            {{ t('admin.transaction.selectStatus') }}
          </label>
          <select id="order-status-select" v-model="newStatus" class="w-full min-h-11 border-[3px] border-[var(--border-main)] px-3.5 py-2.5 font-mono font-bold uppercase text-xs" :class="getStatusBadgeClass(newStatus)">
            <option value="pending" class="bg-[#FDE047] text-[#0F172A]">{{ statusLabel('pending') }}</option>
            <option value="processing" class="bg-[#7DD3FC] text-[#0F172A]">{{ statusLabel('processing') }}</option>
            <option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]">{{ statusLabel('shipped') }}</option>
            <option value="completed" class="bg-[#86EFAC] text-[#0F172A]">{{ statusLabel('completed') }}</option>
            <option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]">{{ statusLabel('cancelled') }}</option>
          </select>
        </div>

        <div
          class="space-y-1.5 border-2 p-3 transition-all"
          :class="newStatus === 'shipped' ? 'bg-[#FDE047]/20 shadow-[4px_4px_0px_var(--shadow-btn)]' : 'bg-[var(--bg-muted)]'"
          style="border-color: var(--border-main);"
        >
          <label for="order-tracking-input" class="flex flex-wrap items-center justify-between gap-2 font-mono font-bold uppercase">
            <span>{{ t('admin.transaction.trackingNumberLabel') }}</span>
            <span
              v-if="newStatus === 'shipped'"
              class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
            >
              {{ t('admin.transaction.shippedTrackingBadge') }}
            </span>
          </label>
          <div class="flex flex-wrap items-stretch gap-2">
            <input
              id="order-tracking-input"
              v-model="trackingNumber"
              @input="trackingError = ''"
              type="text"
              autocomplete="off"
              :placeholder="t('admin.transaction.trackingPlaceholder')"
              :aria-invalid="Boolean(trackingError)"
              aria-describedby="order-tracking-hint"
              class="nb-input flex-1 min-w-0 w-auto"
              :class="trackingError ? '!border-[#FDA4AF]' : ''"
            />
            <button
              v-if="newStatus === 'shipped'"
              type="button"
              :aria-label="t('admin.transaction.autoAria')"
              class="nb-btn-white shrink-0 px-3 py-2 font-mono text-[10px] font-bold"
              @click="fillAutoTracking"
            >
              {{ t('admin.transaction.auto') }}
            </button>
          </div>
          <p
            id="order-tracking-hint"
            class="font-mono text-[10px] leading-relaxed"
            :class="trackingError ? 'inline-block border-2 border-[var(--border-main)] bg-[#FDA4AF] px-2 py-1 font-bold text-[#0F172A]' : 'text-[var(--text-muted)]'"
          >
            {{ trackingError || (newStatus === 'shipped' ? t('admin.transaction.trackingShippedHint') : t('admin.transaction.trackingHint')) }}
          </p>
          <p
            v-if="newStatus === 'shipped' && !trackingError"
            class="font-mono text-[10px] leading-relaxed"
            style="color: var(--text-muted);"
          >
            {{ t('admin.transaction.autoTrackingHint') }}
          </p>
        </div>

        <div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2">
          <button type="button" @click="statusModalOpen = false" class="nb-btn-white px-4 py-2 text-xs">
            {{ t('common.cancel') }}
          </button>
          <button type="button" @click="saveStatus" class="nb-btn-yellow px-5 py-2 text-xs">
            {{ t('admin.transaction.saveStatus') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Detail Transaksi -->
    <div
      v-if="detailModalOpen && activeTransaction"
      class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"
      @click.self="detailModalOpen = false"
    >
      <div class="nb-card nb-modal-panel max-w-xl w-full p-4 sm:p-6 space-y-4 text-xs">
        <div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]">
          <div class="min-w-0">
            <h3 class="font-display text-base uppercase">{{ t('admin.transaction.detailTitle') }}</h3>
            <p class="font-mono text-[11px] text-[var(--text-muted)]">{{ activeTransaction.invoice_number }}</p>
          </div>
          <button
            type="button"
            @click="detailModalOpen = false"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"
            :aria-label="t('admin.transaction.closeDetailsAria')"
          >
            ✕
          </button>
        </div>

        <div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3 space-y-1">
          <p class="font-bold">{{ activeTransaction.customer_name }} ({{ activeTransaction.customer_phone }})</p>
          <p>{{ activeTransaction.shipping_address }}</p>
          <p v-if="activeTransaction.notes" class="font-mono text-[11px] text-[var(--text-muted)]">
            {{ t('admin.transaction.note') }}: "{{ activeTransaction.notes }}"
          </p>
        </div>

        <div
          class="border-2 p-3 shadow-[3px_3px_0px_var(--shadow-btn)]"
          style="background-color: var(--bg-surface); border-color: var(--border-main);"
        >
          <p class="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {{ t('admin.transaction.trackingNumberLabel') }}
          </p>
          <p class="font-mono font-bold text-sm [overflow-wrap:anywhere]">
            {{ displayTracking(activeTransaction.tracking_number) }}
          </p>
        </div>

        <div class="border-2 border-[var(--border-main)] divide-y-2 divide-[var(--border-main)]/20">
          <div
            v-for="item in activeTransaction.items"
            :key="item.id"
            class="p-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <p class="font-bold">{{ item.product_name }}</p>
              <p v-if="item.size" class="font-mono text-xs font-bold">{{ t('common.sizeLabel', { size: item.size }) }}</p>
              <p class="font-mono text-[10px] text-[var(--text-muted)]">
                {{ item.quantity }} × {{ formatRupiah(item.product_price) }}
              </p>
            </div>
            <span class="font-mono font-bold">{{ formatRupiah(item.subtotal) }}</span>
          </div>
        </div>

        <div class="bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] p-3 flex flex-wrap justify-between gap-2 font-mono font-bold text-sm">
          <span>{{ t('checkout.grandTotal') }}</span>
          <span>{{ formatRupiah(activeTransaction.grand_total) }}</span>
        </div>

        <div class="flex justify-end">
          <button type="button" @click="detailModalOpen = false" class="nb-btn-white px-5 py-2 text-xs">
            {{ t('admin.transaction.close') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useFormat } from "~/composables/useFormat";
import type { Transaction } from "~/types/transaction";

definePageMeta({ layout: "admin" });

const authStore = useAuthStore();
const { apiFetch } = useApi();
const { formatRupiah } = useFormat();
const toast = useToast();
const { t, translateError } = useLocale();

const transactions = ref<Transaction[]>([]);
const searchQuery = ref("");
const selectedStatus = ref("all");

const statusModalOpen = ref(false);
const detailModalOpen = ref(false);
const activeTransaction = ref<Transaction | null>(null);
const newStatus = ref("pending");
const trackingNumber = ref("");
const trackingError = ref("");
const savingStatus = ref(false);

const trackingPattern = /^[A-Za-z0-9-]+(?: [A-Za-z0-9-]+)*$/;

const randomFromAlphabet = (length: number, alphabet: string) => {
  const values = new Uint32Array(length);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(values);
  } else {
    for (let i = 0; i < length; i++) {
      values[i] = Math.floor(Math.random() * 0xffffffff);
    }
  }
  return Array.from(values, (value) => alphabet[value % alphabet.length]).join("");
};

const randomDigits = (length: number) =>
  randomFromAlphabet(length, "0123456789");

const randomUpperAlphanumeric = (length: number) =>
  randomFromAlphabet(length, "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789");

// Preview only; the server generates the authoritative number when the field is left empty.
const autoTrackingPreview = () => {
  const courier = (activeTransaction.value?.shipping_method || "").toLowerCase();
  if (courier.includes("j&t") || courier.includes("jnt")) {
    return `JP${randomDigits(10)}`;
  }
  if (courier.includes("sicepat")) {
    return `004${randomDigits(9)}`;
  }
  if (courier.includes("jne")) {
    return `JNE${randomDigits(10)}`;
  }
  const now = new Date();
  const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  return `CC${date}${randomUpperAlphanumeric(4)}`;
};

const fillAutoTracking = () => {
  trackingNumber.value = autoTrackingPreview();
  trackingError.value = "";
};

const displayTracking = (value?: string | null) => {
  const trimmed = (value || "").trim();
  return trimmed || "—";
};

const validateTracking = (value: string) => {
  const trimmed = value.trim();
  if ([...trimmed].length > 100) return t("errors.trackingNumberMax");
  if (trimmed !== "" && !trackingPattern.test(trimmed)) {
    return t("errors.trackingNumberFormat");
  }
  return "";
};

const statusLabel = (status: string) => {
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
      return "bg-[var(--bg-surface)] text-[var(--text-main)]";
  }
};

const fetchTransactions = async () => {
  try {
    const params = new URLSearchParams();
    if (selectedStatus.value !== "all") params.append("status", selectedStatus.value);
    if (searchQuery.value) params.append("q", searchQuery.value);

    const res: any = await apiFetch(`/admin/transactions?${params.toString()}`);
    transactions.value = res.data || [];
  } catch (err) {
    console.error("Error transactions:", err);
  }
};

const openStatusModal = (trx: Transaction) => {
  if (trx.status === 'cancelled') return;
  activeTransaction.value = trx;
  newStatus.value = trx.status;
  trackingNumber.value = trx.tracking_number || "";
  trackingError.value = "";
  statusModalOpen.value = true;
};

const openDetail = (trx: Transaction) => {
  activeTransaction.value = trx;
  detailModalOpen.value = true;
};

const saveStatus = async () => {
  if (!activeTransaction.value || savingStatus.value) return;
  const validation = validateTracking(trackingNumber.value);
  if (validation) {
    trackingError.value = validation;
    toast.error(validation, t("admin.transaction.failedTitle"));
    return;
  }
  if (newStatus.value === 'cancelled' && !window.confirm(t('admin.transaction.confirmCancel'))) return;
  savingStatus.value = true;
  try {
    const trimmedTracking = trackingNumber.value.trim();
    const originalTracking = (activeTransaction.value.tracking_number || "").trim();
    const payload: { status: string; tracking_number?: string } = {
      status: newStatus.value,
    };
    if (trimmedTracking !== "" || trimmedTracking !== originalTracking) {
      payload.tracking_number = trimmedTracking;
    }
    await apiFetch(`/admin/transactions/${activeTransaction.value.id}/status`, {
      method: "PUT",
      body: payload,
    });
    statusModalOpen.value = false;
    await fetchTransactions();
    toast.success(
      t("admin.transaction.statusUpdated"),
      t("admin.transaction.toastStatusTitle"),
    );
  } catch (err: any) {
    toast.error(
      translateError(err, "admin.transaction.updateFailed"),
      t("admin.transaction.failedTitle"),
    );
  } finally {
    savingStatus.value = false;
  }
};

onMounted(() => {
  if (!authStore.isAuthenticated || !authStore.isAdmin) {
    navigateTo("/login");
    return;
  }
  fetchTransactions();
});
</script>
