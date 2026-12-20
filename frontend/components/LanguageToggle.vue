<template>
  <button
    type="button"
    @click="toggleLocale"
    :aria-label="ariaLabel"
    :title="ariaLabel"
    class="nb-btn-white h-10 px-2 flex items-center justify-center gap-1 font-mono text-[11px] font-bold whitespace-nowrap"
  >
    <span
      :class="
        locale === 'en'
          ? 'bg-[#FDE047] text-[#0F172A] border-2 border-[var(--border-main)] px-1 leading-none'
          : 'px-1 leading-none text-[var(--text-muted)]'
      "
    >
      EN
    </span>
    <span aria-hidden="true" class="opacity-40">/</span>
    <span
      :class="
        locale === 'id'
          ? 'bg-[#FDE047] text-[#0F172A] border-2 border-[var(--border-main)] px-1 leading-none'
          : 'px-1 leading-none text-[var(--text-muted)]'
      "
    >
      ID
    </span>
  </button>
</template>

<script setup lang="ts">
const { locale, toggleLocale, t } = useLocale();

const ariaLabel = computed(() =>
  locale.value === "en" ? t("nav.switchToId") : t("nav.switchToEn"),
);
</script>
