<template>
  <div class="space-y-5">
    <!-- Search Toolbar -->
    <div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
      <div class="w-full sm:flex-1 min-w-0 sm:min-w-[220px] max-w-md">
        <input
          v-model="searchQuery"
          @input="fetchUsers"
          type="text"
          :placeholder="t('admin.user.searchPlaceholder')"
          class="nb-input py-2 text-xs"
        />
      </div>

      <div class="font-mono font-bold text-[var(--text-muted)]">
        {{ t('admin.user.totalUsers') }}: <strong class="text-[var(--text-main)]">{{ users.length }}</strong>
      </div>
    </div>

    <!-- Users Table -->
    <div class="nb-card overflow-hidden">
      <div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" :aria-label="t('admin.user.tableAria')">
        <table class="w-full min-w-[800px] text-left border-collapse">
          <thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase">
            <tr>
              <th class="p-4">{{ t('admin.user.colId') }}</th>
              <th class="p-4">{{ t('admin.user.colName') }}</th>
              <th class="p-4">{{ t('admin.user.colEmail') }}</th>
              <th class="p-4">{{ t('admin.user.colPhone') }}</th>
              <th class="p-4">{{ t('admin.user.colAddress') }}</th>
              <th class="p-4">{{ t('admin.user.colRole') }}</th>
              <th class="p-4">{{ t('admin.user.colJoined') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y-2 divide-[var(--border-main)]/20">
            <tr
              v-for="u in users"
              :key="u.id"
              class="hover:bg-[var(--bg-muted)]/50 transition-colors"
            >
              <td class="p-4 font-mono font-bold">{{ u.id }}</td>
              <td class="p-4 font-bold flex items-center gap-2.5">
                <div class="w-7 h-7 bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] flex items-center justify-center font-mono font-bold text-xs flex-shrink-0">
                  {{ u.name.charAt(0).toUpperCase() }}
                </div>
                <span>{{ u.name }}</span>
              </td>
              <td class="p-4 font-mono text-[var(--text-muted)] whitespace-nowrap">{{ u.email }}</td>
              <td class="p-4 font-mono whitespace-nowrap">{{ u.phone || "-" }}</td>
              <td class="p-4 max-w-xs truncate" :title="u.address">{{ u.address || "-" }}</td>
              <td class="p-4">
                <span
                  class="nb-sticker"
                  :class="u.role === 'admin' ? 'bg-[#6C9CE6] text-[#0F172A]' : 'bg-[#7DD3FC] text-[#0F172A]'"
                >
                  {{ u.role === 'admin' ? t('admin.user.roleAdmin') : t('admin.user.roleUser') }}
                </span>
              </td>
              <td class="p-4 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap">
                {{ formatDate(u.created_at) }}
              </td>
            </tr>

            <tr v-if="users.length === 0">
              <td colspan="7" class="p-12 text-center font-mono text-[var(--text-muted)]">
                {{ t('admin.user.noUsers') }}
              </td>
            </tr>
          </tbody>
        </table>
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
const { formatDate } = useFormat();
const { t } = useLocale();

const users = ref<any[]>([]);
const searchQuery = ref("");

const fetchUsers = async () => {
  try {
    const params = new URLSearchParams();
    if (searchQuery.value) params.append("q", searchQuery.value);

    const res: any = await apiFetch(`/admin/users?${params.toString()}`);
    users.value = res.data || [];
  } catch (err) {
    console.error("Error users:", err);
  }
};

onMounted(() => {
  if (!authStore.isAuthenticated || !authStore.isAdmin) {
    navigateTo("/login");
    return;
  }
  fetchUsers();
});
</script>
