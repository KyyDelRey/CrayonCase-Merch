<template>
  <div
    v-if="displayValue"
    class="border-2 p-2.5 sm:p-3 shadow-[3px_3px_0px_var(--shadow-btn)]"
    style="background-color: var(--bg-muted); border-color: var(--border-main); color: var(--text-main);"
  >
    <div class="flex flex-wrap items-center gap-2.5">
      <div class="min-w-0 flex-1">
        <span
          class="block font-mono text-[10px] font-bold uppercase tracking-wider"
          style="color: var(--text-muted);"
        >
          {{ t('orders.trackingLabel') }}
        </span>
        <span
          class="block font-mono font-bold text-sm [overflow-wrap:anywhere] break-all"
          style="color: var(--text-main);"
        >
          {{ displayValue }}
        </span>
      </div>
      <button
        type="button"
        @click="copyTracking"
        :aria-label="t('orders.copyTrackingAria', { tracking: displayValue })"
        class="nb-btn-white shrink-0 px-3 py-1.5 text-[10px] font-mono uppercase"
        :class="copied ? 'bg-[#86EFAC] text-[#0F172A]' : ''"
      >
        {{ copied ? t('orders.copied') : t('orders.copy') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLocale } from "~/composables/useLocale";

const props = defineProps<{
  trackingNumber?: string | null;
}>();

const { t } = useLocale();
const copied = ref(false);
let copiedTimer: ReturnType<typeof setTimeout> | null = null;

const displayValue = computed(() => (props.trackingNumber || "").trim());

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

const copyTracking = async () => {
  if (!displayValue.value) return;
  if (!(await writeToClipboard(displayValue.value))) return;
  copied.value = true;
  if (copiedTimer) clearTimeout(copiedTimer);
  copiedTimer = setTimeout(() => {
    copied.value = false;
    copiedTimer = null;
  }, 1500);
};

onBeforeUnmount(() => {
  if (copiedTimer) clearTimeout(copiedTimer);
});
</script>
