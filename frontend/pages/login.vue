<template>
  <div class="min-h-screen bg-halftone text-[var(--text-main)] flex flex-col justify-between transition-colors duration-150">
    <!-- Mini Header -->
    <TheHeader />

    <!-- Main Centered Card -->
    <main class="flex-1 min-w-0 flex items-center justify-center px-4 py-8 sm:py-12">
      <div class="nb-card w-full max-w-md overflow-hidden">
        <!-- Card Accent Banner -->
        <div class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-1">{{ t('auth.loginTitle') }}</span>
            <h1 class="font-display text-2xl uppercase tracking-tight">{{ t('auth.signIn') }}</h1>
          </div>
          <span class="font-mono text-xs font-bold bg-[#0F172A] text-[#6C9CE6] px-2.5 py-1">
            2026
          </span>
        </div>

        <div class="p-4 sm:p-8 space-y-5">
          <div
            v-if="errorMessage"
            class="bg-[#FDA4AF] text-[#0F172A] border-[3px] border-[var(--border-main)] p-3 text-xs font-bold"
          >
            {{ errorMessage }}
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4 text-xs">
            <div>
              <label for="login-email" class="block font-mono font-bold uppercase mb-1.5">
                {{ t('auth.emailAddress') }}
              </label>
              <input
                id="login-email"
                v-model="email"
                type="email"
                required
                :placeholder="t('auth.emailPlaceholder')"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="login-password" class="block font-mono font-bold uppercase mb-1.5">
                {{ t('auth.password') }}
              </label>
              <input
                id="login-password"
                v-model="password"
                type="password"
                required
                :placeholder="t('auth.passwordPlaceholder')"
                class="nb-input text-sm"
              />
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="nb-btn-yellow w-full py-3.5 text-xs mt-2"
            >
              <span v-if="loading">{{ t('auth.signingIn') }}</span>
              <span v-else>{{ t('auth.signInBtn') }}</span>
            </button>
          </form>

          <!-- Quick Demo Accounts -->
          <div class="bg-[var(--bg-muted)] border-[3px] border-[var(--border-main)] p-4 space-y-2.5 text-xs">
            <p class="font-mono font-bold uppercase text-[11px]">
              {{ t('auth.quickAccounts') }}
            </p>
            <div class="flex flex-col min-[360px]:flex-row gap-2">
              <button
                type="button"
                @click="fillAdmin"
                class="nb-btn-cyan flex-1 py-2 text-[11px]"
              >
                {{ t('auth.demoAdmin') }}
              </button>
              <button
                type="button"
                @click="fillUser"
                class="nb-btn-white flex-1 py-2 text-[11px]"
              >
                {{ t('auth.demoCrew') }}
              </button>
            </div>
          </div>

          <div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 text-center text-xs font-medium">
            {{ t('auth.newHere') }}
            <NuxtLink to="/register" class="font-bold underline hover:text-[#6C9CE6] ml-1">
              {{ t('auth.createAccountLink') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </main>

    <!-- Mini Footer -->
    <footer class="bg-[var(--bg-surface)] text-[var(--text-muted)] border-t-[3px] border-[var(--border-main)] px-4 py-4 text-center font-mono text-[11px]">
      © 2026 <span class="text-[#6C9CE6] font-bold">CRAYON CASE</span>. {{ t('auth.rights') }}
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/stores/auth";

definePageMeta({
  layout: false,
});

const authStore = useAuthStore();
const { initTheme } = useTheme();
const { t, translateError } = useLocale();

const email = ref("");
const password = ref("");
const loading = ref(false);
const errorSource = ref<unknown>(null);
const errorFallbackKey = ref("auth.loginFailed");
const hasError = ref(false);
const errorMessage = computed(() =>
  hasError.value ? translateError(errorSource.value, errorFallbackKey.value) : "",
);

onMounted(() => {
  initTheme();
});

const fillAdmin = () => {
  email.value = "admin@crayoncase.id";
  password.value = "password123";
};

const fillUser = () => {
  email.value = "demo@crayoncase.id";
  password.value = "password123";
};

const handleLogin = async () => {
  loading.value = true;
  errorSource.value = null;
  hasError.value = false;

  const res = await authStore.login({
    email: email.value,
    password: password.value,
  });

  loading.value = false;

  if (res.success) {
    if (res.user?.role === "admin") {
      navigateTo("/admin");
    } else {
      navigateTo("/");
    }
  } else {
    errorSource.value = res.errorSource;
    errorFallbackKey.value = res.errorFallbackKey || "auth.loginFailed";
    hasError.value = true;
  }
};
</script>
