<template>
  <div class="space-y-5">
    <!-- Filter & Search Toolbar -->
    <div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
      <div class="w-full sm:flex-1 min-w-0 sm:min-w-[240px] max-w-md">
        <input
          v-model="searchQuery"
          @input="fetchTransactions"
          type="text"
          placeholder="Search by invoice number or customer name..."
          class="nb-input py-2 text-xs"
        />
      </div>

      <div class="flex max-w-full flex-wrap items-center gap-2.5">
        <span class="font-mono text-[11px] font-bold uppercase text-[var(--text-muted)]">
          STATUS:
        </span>
        <select
          v-model="selectedStatus"
          @change="fetchTransactions"
          aria-label="Filter order status"
          class="nb-input py-2 text-xs font-mono font-bold uppercase w-auto"
        >
          <option value="all">ALL STATUS</option>
          <option value="pending" class="bg-[#FDE047] text-[#0F172A]">PENDING</option>
          <option value="processing" class="bg-[#7DD3FC] text-[#0F172A]">PROCESSING</option>
          <option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]">SHIPPED</option>
          <option value="completed" class="bg-[#86EFAC] text-[#0F172A]">COMPLETED</option>
          <option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]">CANCELLED</option>
        </select>
      </div>
    </div>

    <!-- Orders Table -->
    <div class="nb-card overflow-hidden">
      <div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" aria-label="Orders table, scroll horizontally">
        <table class="w-full min-w-[960px] text-left border-collapse">
          <thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase">
            <tr>
              <th class="p-4 whitespace-nowrap">Invoice</th>
              <th class="p-4">Customer</th>
              <th class="p-4">Shipping Address</th>
              <th class="p-4">Payment &amp; Courier</th>
              <th class="p-4 whitespace-nowrap">Grand Total</th>
              <th class="p-4 whitespace-nowrap">Status</th>
              <th class="p-4 text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y-2 divide-[var(--border-main)]/20">
            <tr
              v-for="t in transactions"
              :key="t.id"
              class="hover:bg-[var(--bg-muted)]/50 transition-colors"
            >
              <td class="p-4 font-mono font-bold whitespace-nowrap">{{ t.invoice_number }}</td>
              <td class="p-4">
                <div class="font-bold">{{ t.customer_name }}</div>
                <div class="font-mono text-[10px] text-[var(--text-muted)]">{{ t.customer_phone }}</div>
              </td>
              <td class="p-4 max-w-xs truncate" :title="t.shipping_address">
                {{ t.shipping_address }}
              </td>
              <td class="p-4">
                <div class="font-bold">{{ t.payment_method }}</div>
                <div class="font-mono text-[10px] text-[var(--text-muted)]">{{ t.shipping_method }}</div>
              </td>
              <td class="p-4 font-mono font-bold whitespace-nowrap">{{ formatRupiah(t.grand_total) }}</td>
              <td class="p-4 whitespace-nowrap">
                <span class="nb-sticker" :class="getStatusBadgeClass(t.status)">
                  {{ t.status }}
                </span>
              </td>
              <td class="p-4 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  @click="openDetail(t)"
                  class="nb-btn-white px-3 py-1.5 text-[11px]"
                >
                  DETAIL
                </button>
                <button
                  type="button"
                  @click="openStatusModal(t)"
                  :disabled="t.status === 'cancelled'"
                  class="nb-btn-yellow px-3 py-1.5 text-[11px]"
                >
                  STATUS
                </button>
              </td>
            </tr>

            <tr v-if="transactions.length === 0">
              <td colspan="7" class="p-12 text-center font-mono text-[var(--text-muted)]">
                No transactions match the current filter.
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
            <h3 class="font-display text-base uppercase">UPDATE ORDER STATUS</h3>
            <p class="font-mono text-[11px] text-[var(--text-muted)]">{{ activeTransaction.invoice_number }}</p>
          </div>
          <button
            type="button"
            @click="statusModalOpen = false"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"
            aria-label="Close status form"
          >
            ✕
          </button>
        </div>

        <div>
          <label for="order-status-select" class="block font-mono font-bold uppercase mb-1.5">
            Select Status
          </label>
          <select id="order-status-select" v-model="newStatus" class="w-full min-h-11 border-[3px] border-[var(--border-main)] px-3.5 py-2.5 font-mono font-bold uppercase text-xs" :class="getStatusBadgeClass(newStatus)">
            <option value="pending" class="bg-[#FDE047] text-[#0F172A]">pending</option>
            <option value="processing" class="bg-[#7DD3FC] text-[#0F172A]">processing</option>
            <option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]">shipped</option>
            <option value="completed" class="bg-[#86EFAC] text-[#0F172A]">completed</option>
            <option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]">cancelled</option>
          </select>
        </div>

        <div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2">
          <button type="button" @click="statusModalOpen = false" class="nb-btn-white px-4 py-2 text-xs">
            CANCEL
          </button>
          <button type="button" @click="saveStatus" class="nb-btn-yellow px-5 py-2 text-xs">
            SAVE STATUS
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
            <h3 class="font-display text-base uppercase">ORDER TICKET DETAIL</h3>
            <p class="font-mono text-[11px] text-[var(--text-muted)]">{{ activeTransaction.invoice_number }}</p>
          </div>
          <button
            type="button"
            @click="detailModalOpen = false"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"
            aria-label="Close order details"
          >
            ✕
          </button>
        </div>

        <div class="bg-[var(--bg-muted)] border-2 border-[var(--border-main)] p-3 space-y-1">
          <p class="font-bold">{{ activeTransaction.customer_name }} ({{ activeTransaction.customer_phone }})</p>
          <p>{{ activeTransaction.shipping_address }}</p>
          <p v-if="activeTransaction.notes" class="font-mono text-[11px] text-[var(--text-muted)]">
            NOTE: "{{ activeTransaction.notes }}"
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
              <p v-if="item.size" class="font-mono text-xs font-bold">Size: {{ item.size }}</p>
              <p class="font-mono text-[10px] text-[var(--text-muted)]">
                {{ item.quantity }} × {{ formatRupiah(item.product_price) }}
              </p>
            </div>
            <span class="font-mono font-bold">{{ formatRupiah(item.subtotal) }}</span>
          </div>
        </div>

        <div class="bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] p-3 flex flex-wrap justify-between gap-2 font-mono font-bold text-sm">
          <span>GRAND TOTAL</span>
          <span>{{ formatRupiah(activeTransaction.grand_total) }}</span>
        </div>

        <div class="flex justify-end">
          <button type="button" @click="detailModalOpen = false" class="nb-btn-white px-5 py-2 text-xs">
            CLOSE
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";
import { useFormat } from "~/composables/useFormat";

definePageMeta({ layout: "admin" });

const authStore = useAuthStore();
const { apiFetch } = useApi();
const { formatRupiah } = useFormat();
const toast = useToast();

const transactions = ref<any[]>([]);
const searchQuery = ref("");
const selectedStatus = ref("all");

const statusModalOpen = ref(false);
const detailModalOpen = ref(false);
const activeTransaction = ref<any>(null);
const newStatus = ref("pending");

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

const openStatusModal = (t: any) => {
  if (t.status === 'cancelled') return;
  activeTransaction.value = t;
  newStatus.value = t.status;
  statusModalOpen.value = true;
};

const openDetail = (t: any) => {
  activeTransaction.value = t;
  detailModalOpen.value = true;
};

const saveStatus = async () => {
  if (!activeTransaction.value || savingStatus.value) return;
  if (newStatus.value === 'cancelled' && !window.confirm('Batalkan pesanan ini dan kembalikan stok produk?')) return;
  savingStatus.value = true;
  try {
    await apiFetch(`/admin/transactions/${activeTransaction.value.id}/status`, {
      method: "PUT",
      body: { status: newStatus.value },
    });
    statusModalOpen.value = false;
    await fetchTransactions();
    toast.success("Status transaksi berhasil diperbarui!", "Status Transaksi");
  } catch (err: any) {
    toast.error(err.data?.error || "Gagal mengubah status transaksi", "Gagal");
  } finally {
    savingStatus.value = false;
  }
};
const savingStatus = ref(false);

onMounted(() => {
  if (!authStore.isAuthenticated || !authStore.isAdmin) {
    navigateTo("/login");
    return;
  }
  fetchTransactions();
});
</script>
