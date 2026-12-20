<template>
  <button
    type="button"
    @click="toggleTheme"
    :aria-label="label"
    :title="label"
    class="nb-btn-white h-10 px-2.5 sm:px-3 flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold whitespace-nowrap"
  >
    <Sun v-if="isDark" class="w-4 h-4 stroke-[2.5]" />
    <Moon v-else class="w-4 h-4 stroke-[2.5]" />
    <span class="hidden sm:inline">{{ isDark ? t("theme.light") : t("theme.dark") }}</span>
  </button>
</template>

<script setup lang="ts">
import { Moon, Sun } from "lucide-vue-next";

const { isDark, initTheme, toggleTheme } = useTheme();
const { t } = useLocale();

const label = computed(() =>
  isDark.value ? t("theme.switchToLight") : t("theme.switchToDark"),
);

onMounted(() => {
  initTheme();
});
</script>
