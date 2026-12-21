<template>
  <div
    class="fixed inset-0 bg-[#0F172A]/75 z-[90] flex items-center justify-center p-4"
    @click.self="close"
  >
    <div
      class="nb-card nb-modal-panel max-w-md w-full p-4 sm:p-6 space-y-4 text-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-pay-title"
      style="color: var(--text-main);"
    >
      <div
        class="flex items-start justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"
      >
        <div class="min-w-0 space-y-1.5">
          <span
            class="inline-block bg-[#FDA4AF] text-[#0F172A] border-2 border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider"
          >
            {{ t('demoPay.badge') }}
          </span>
          <h3
            id="demo-pay-title"
            class="font-display text-base uppercase leading-tight"
          >
            {{ t('demoPay.title') }}
          </h3>
        </div>
        <button
          type="button"
          :disabled="paying"
          :aria-label="t('demoPay.closeAria')"
          class="w-11 h-11 md:w-8 md:h-8 shrink-0 border-2 font-bold disabled:opacity-50"
          style="background-color: var(--bg-muted); color: var(--text-main); border-color: var(--border-main);"
          @click="close"
        >
          ✕
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div
          class="border-2 p-3 min-w-0"
          style="background-color: var(--bg-muted); border-color: var(--border-main);"
        >
          <p
            class="font-mono text-[10px] font-bold uppercase"
            style="color: var(--text-muted);"
          >
            {{ t('demoPay.invoice') }}
          </p>
          <p class="font-mono font-bold text-sm [overflow-wrap:anywhere]">
            {{ transaction.invoice_number }}
          </p>
        </div>
        <div
          class="border-2 p-3 min-w-0 bg-[#FACC15] text-[#0F172A]"
          style="border-color: var(--border-main); box-shadow: 3px 3px 0px var(--shadow-btn);"
        >
          <p class="font-mono text-[10px] font-bold uppercase">
            {{ t('demoPay.grandTotal') }}
          </p>
          <p class="font-mono font-bold text-base break-words">
            {{ formatRupiah(transaction.grand_total) }}
          </p>
        </div>
      </div>

      <div
        class="border-2 p-3 min-w-0"
        style="background-color: var(--bg-surface); border-color: var(--border-main);"
      >
        <p
          class="font-mono text-[10px] font-bold uppercase"
          style="color: var(--text-muted);"
        >
          {{ t('demoPay.method') }}
        </p>
        <p class="font-bold [overflow-wrap:anywhere]">
          {{ transaction.payment_method }}
        </p>
      </div>

      <div
        v-if="isQris"
        class="border-2 p-3 space-y-3"
        style="background-color: var(--bg-muted); border-color: var(--border-main);"
      >
        <p
          class="font-mono text-[10px] font-bold uppercase"
          style="color: var(--text-muted);"
        >
          {{ t('demoPay.qrisTitle') }}
        </p>
        <div class="flex flex-col sm:flex-row items-center gap-4">
          <div
            class="w-36 h-36 shrink-0 p-2 bg-white border-[3px]"
            style="border-color: var(--border-main); box-shadow: 4px 4px 0px var(--shadow-btn);"
          >
            <svg
              viewBox="-1 -1 13 13"
              class="w-full h-auto block"
              role="img"
              :aria-label="t('demoPay.qrisAlt')"
              shape-rendering="crispEdges"
            >
              <rect x="-1" y="-1" width="13" height="13" fill="#FFFFFF" />
              <rect
                v-for="cell in qrCells"
                :key="`${cell.x}-${cell.y}`"
                :x="cell.x"
                :y="cell.y"
                width="1"
                height="1"
                fill="#0F172A"
              />
            </svg>
          </div>
          <p
            class="font-mono text-[11px] leading-relaxed"
            style="color: var(--text-main);"
          >
            {{ t('demoPay.qrisInstruction') }}
          </p>
        </div>
      </div>

      <div
        v-else-if="isTransfer"
        class="border-2 p-3 space-y-2"
        style="background-color: var(--bg-muted); border-color: var(--border-main);"
      >
        <p
          class="font-mono text-[10px] font-bold uppercase"
          style="color: var(--text-muted);"
        >
          {{ t('demoPay.vaTitle') }}
        </p>
        <div class="flex flex-wrap items-center gap-2.5">
          <span
            class="font-mono font-bold text-base sm:text-lg tracking-wider [overflow-wrap:anywhere] border-2 px-3 py-2 flex-1 min-w-0"
            style="background-color: var(--bg-surface); border-color: var(--border-main); color: var(--text-main);"
          >
            {{ formattedVa }}
          </span>
          <button
            type="button"
            :aria-label="t('demoPay.copyVaAria', { number: formattedVa })"
            class="nb-btn-white shrink-0 px-3 py-2 text-[10px] font-mono uppercase"
            :class="copied ? 'bg-[#86EFAC] text-[#0F172A]' : ''"
            @click="copyVa"
          >
            {{ copied ? t('demoPay.copied') : t('demoPay.copy') }}
          </button>
        </div>
        <p
          class="font-mono text-[11px] leading-relaxed"
          style="color: var(--text-muted);"
        >
          {{ t('demoPay.vaInstruction') }}
        </p>
      </div>

      <div
        v-else
        class="border-2 p-3"
        style="background-color: var(--bg-muted); border-color: var(--border-main);"
      >
        <p class="font-mono text-[11px] leading-relaxed">
          {{ t('demoPay.genericInstruction') }}
        </p>
      </div>

      <p
        v-if="error"
        role="alert"
        class="border-2 bg-[#FDA4AF] text-[#0F172A] p-3 font-mono font-bold"
        style="border-color: var(--border-main); box-shadow: 2px 2px 0px var(--shadow-btn);"
      >
        {{ error }}
      </p>

      <p
        class="font-mono text-[10px] text-center"
        style="color: var(--text-muted);"
      >
        {{ t('demoPay.noRealCharge') }}
      </p>

      <div class="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-1">
        <button
          type="button"
          :disabled="paying"
          class="nb-btn-white px-4 py-2.5 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
          @click="close"
        >
          {{ t('demoPay.payLater') }}
        </button>
        <button
          type="button"
          :disabled="paying"
          class="nb-btn-yellow px-5 py-2.5 text-xs disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
          @click="payNow"
        >
          <span
            v-if="paying"
            class="inline-block w-3 h-3 border-2 border-[#0F172A] border-t-transparent animate-spin"
            aria-hidden="true"
          ></span>
          {{ paying ? t('demoPay.paying') : t('demoPay.payNow') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useApi } from "~/composables/useApi";
import { useFormat } from "~/composables/useFormat";
import { useLocale } from "~/composables/useLocale";
import { useToast } from "~/composables/useToast";
import type { Order } from "~/types/transaction";

const props = defineProps<{
  transaction: Order;
}>();

const emit = defineEmits<{
  close: [];
  paid: [order: Order];
}>();

const { apiFetch } = useApi();
const { formatRupiah } = useFormat();
const { showToast } = useToast();
const { t, translateError } = useLocale();

const paying = ref(false);
const error = ref("");
const copied = ref(false);
let copiedTimer: ReturnType<typeof setTimeout> | null = null;

const paymentMethod = computed(() => props.transaction.payment_method || "");
const isQris = computed(() =>
  /qris|e-wallet|ewallet|instant pay/i.test(paymentMethod.value),
);
const isTransfer = computed(
  () =>
    !isQris.value &&
    /transfer|virtual account|\bva\b|bank/i.test(paymentMethod.value),
);

const hashSeed = (value: string) => {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const qrCells = computed(() => {
  const size = 11;
  const cells: Array<{ x: number; y: number }> = [];
  const grid: boolean[][] = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false),
  );
  const finderOrigins = [
    [0, 0],
    [size - 3, 0],
    [0, size - 3],
  ];
  const isFinderCell = (x: number, y: number) =>
    finderOrigins.some(
      ([ox, oy]) => x >= ox && x < ox + 3 && y >= oy && y < oy + 3,
    );

  for (const [ox, oy] of finderOrigins) {
    for (let y = 0; y < 3; y++) {
      for (let x = 0; x < 3; x++) {
        grid[oy + y][ox + x] = !(x === 1 && y === 1);
      }
    }
  }

  let state =
    hashSeed(props.transaction.invoice_number || String(props.transaction.id)) ||
    1;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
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
  const invoiceDigits = (props.transaction.invoice_number || "").replace(
    /\D/g,
    "",
  );
  let source = invoiceDigits || String(props.transaction.id ?? 0);
  let value = "";
  while (value.length < 12) value += source;
  return value.slice(0, 12);
});

const formattedVa = computed(() =>
  vaDigits.value.replace(/(\d{4})(?=\d)/g, "$1 "),
);

const writeToClipboard = async (text: string) => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy copy path below.
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
};

const copyVa = async () => {
  if (!vaDigits.value) return;
  if (!(await writeToClipboard(vaDigits.value))) return;
  copied.value = true;
  if (copiedTimer) clearTimeout(copiedTimer);
  copiedTimer = setTimeout(() => {
    copied.value = false;
    copiedTimer = null;
  }, 1500);
};

const close = () => {
  if (paying.value) return;
  emit("close");
};

const payNow = async () => {
  if (paying.value) return;
  paying.value = true;
  error.value = "";
  try {
    const [res]: any[] = await Promise.all([
      apiFetch<any>(`/transactions/${props.transaction.id}/pay`, {
        method: "POST",
      }),
      new Promise((resolve) => setTimeout(resolve, 650)),
    ]);
    const updated = (res?.data || {
      ...props.transaction,
      status: "processing",
    }) as Order;
    showToast(
      t("demoPay.successMsg", { invoice: props.transaction.invoice_number }),
      "success",
      t("demoPay.successTitle"),
    );
    emit("paid", updated);
    emit("close");
  } catch (err: any) {
    const message = translateError(
      err?.data?.error || err?.data?.message || err,
      "demoPay.failedMsg",
    );
    error.value = message;
    showToast(message, "error", t("demoPay.failedTitle"));
  } finally {
    paying.value = false;
  }
};

let previousOverflow = "";
onMounted(() => {
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
});
onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow;
  if (copiedTimer) clearTimeout(copiedTimer);
});
</script>
