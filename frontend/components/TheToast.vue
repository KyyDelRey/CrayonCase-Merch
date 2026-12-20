<template>
  <div
    class="fixed top-4 left-4 right-4 sm:top-5 sm:left-auto sm:right-5 z-[99999] flex flex-col gap-3 sm:max-w-sm sm:w-full pointer-events-none"
    aria-live="polite"
  >
    <TransitionGroup
      enter-active-class="transform ease-out duration-200 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-4"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="nb-card pointer-events-auto flex items-stretch overflow-hidden"
      >
        <!-- Left Accent Strip -->
        <div
          class="w-3 flex-shrink-0 border-r-[3px] border-[var(--border-main)]"
          :class="getAccentBg(toast.type)"
        ></div>

        <!-- Content -->
        <div class="flex-1 min-w-0 p-3 sm:p-3.5 flex items-start justify-between gap-3">
          <div class="min-w-0 [overflow-wrap:anywhere]">
            <h4
              v-if="toast.title"
              class="font-display text-xs uppercase tracking-wider text-[var(--text-main)] mb-0.5"
            >
              {{ toast.title }}
            </h4>
            <p
              class="text-xs font-medium text-[var(--text-main)] whitespace-pre-line leading-snug"
            >
              {{ toast.message }}
            </p>
          </div>

          <button
            type="button"
            @click="remove(toast.id)"
            class="flex-shrink-0 w-11 h-11 md:w-6 md:h-6 border-2 border-[var(--border-main)] bg-[var(--bg-muted)] hover:bg-[#6C9CE6] hover:text-[#0F172A] flex items-center justify-center font-bold text-xs transition-colors"
            :title="t('toast.closeTitle')"
            :aria-label="t('toast.closeAria')"
          >
            ✕
          </button>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { useToast } from "~/composables/useToast";

const { toasts, remove } = useToast();
const { t } = useLocale();

const getAccentBg = (type: string) => {
  switch (type) {
    case "success":
      return "bg-[#86EFAC]";
    case "error":
      return "bg-[#FDA4AF]";
    case "warning":
      return "bg-[#FDE047]";
    default:
      return "bg-[#7DD3FC]";
  }
};
</script>
