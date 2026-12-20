<template>
  <div class="min-h-screen bg-halftone text-[var(--text-main)] flex flex-col justify-between transition-colors duration-150">
    <!-- Mini Header -->
    <header class="bg-[var(--bg-surface)] border-b-[3px] border-[var(--border-main)] py-3.5">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-3">
        <NuxtLink to="/" class="flex items-center gap-3">
          <div class="px-2.5 py-1.5 bg-[#6C9CE6] text-[#0F172A] border-[3px] border-[var(--border-main)] shadow-[2px_2px_0px_var(--shadow-btn)] sm:shadow-[3px_3px_0px_var(--shadow-btn)] font-display text-base sm:text-lg uppercase leading-none">
            CRAYON<span class="block sm:inline">//CASE</span>
          </div>
        </NuxtLink>
        <div class="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <ThemeToggle />
          <LanguageToggle />
          <NuxtLink to="/login" class="nb-btn-white inline-flex items-center justify-center h-10 px-2 sm:px-4 text-[11px] sm:text-xs">
            {{ t('auth.signInArrow') }}
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Centered Card -->
    <main class="flex-1 min-w-0 flex items-center justify-center px-4 py-8 sm:py-10">
      <div class="nb-card w-full max-w-md overflow-hidden">
        <!-- Card Accent Banner -->
        <div class="bg-[#7DD3FC] text-[#0F172A] border-b-[3px] border-[var(--border-main)] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-1">{{ t('auth.newFanClub') }}</span>
            <h1 class="font-display text-2xl uppercase tracking-tight">{{ t('auth.joinCrew') }}</h1>
          </div>
          <span class="font-mono text-xs font-bold bg-[#0F172A] text-[#7DD3FC] px-2.5 py-1">
            {{ t('auth.free') }}
          </span>
        </div>

        <div class="p-4 sm:p-8 space-y-4">
          <div
            v-if="errorMessage"
            role="alert"
            class="bg-[#FDA4AF] text-[#0F172A] border-[3px] border-[var(--border-main)] p-3 text-xs font-bold"
          >
            {{ errorMessage }}
          </div>

          <form @submit.prevent="handleRegister" class="space-y-3.5 text-xs">
            <div>
              <label for="reg-name" class="block font-mono font-bold uppercase mb-1">
                {{ t('auth.fullName') }}
              </label>
              <input
                id="reg-name"
                v-model="name"
                type="text"
                required
                :placeholder="t('auth.fullNamePlaceholder')"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="reg-email" class="block font-mono font-bold uppercase mb-1">
                {{ t('auth.emailAddress') }}
              </label>
              <input
                id="reg-email"
                v-model="email"
                type="email"
                required
                placeholder="crew@crayoncase.id"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="reg-phone" class="block font-mono font-bold uppercase mb-1">
                {{ t('auth.phoneNumber') }}
              </label>
              <input
                id="reg-phone"
                :value="phone"
                @input="filterPhone"
                @blur="validatePhone"
                type="tel"
                inputmode="numeric"
                autocomplete="tel"
                :aria-invalid="!!phoneError"
                :aria-describedby="phoneError ? 'reg-phone-error' : undefined"
                :placeholder="t('auth.phonePlaceholder')"
                class="nb-input text-sm font-mono"
              />
              <p v-if="phoneError" id="reg-phone-error" role="alert" class="mt-2 border-2 border-[var(--border-main)] bg-[#FDA4AF] text-[#0F172A] p-2 font-bold shadow-[2px_2px_0px_var(--shadow-btn)]">{{ phoneError }}</p>
            </div>

            <div>
              <label for="reg-address" class="block font-mono font-bold uppercase mb-1">
                {{ t('auth.address') }}
              </label>
              <input
                id="reg-address"
                v-model="address"
                type="text"
                :placeholder="t('auth.addressPlaceholder')"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="reg-password" class="block font-mono font-bold uppercase mb-1">
                {{ t('auth.password') }}
              </label>
              <input
                id="reg-password"
                v-model="password"
                type="password"
                minlength="6"
                required
                :placeholder="t('auth.passwordMinPlaceholder')"
                class="nb-input text-sm"
              />
            </div>

            <div>
              <label for="reg-confirm" class="block font-mono font-bold uppercase mb-1">
                {{ t('auth.confirmPassword') }}
              </label>
              <input
                id="reg-confirm"
                v-model="confirmPassword"
                type="password"
                required
                :placeholder="t('auth.confirmPlaceholder')"
                class="nb-input text-sm"
              />
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="nb-btn-yellow w-full py-3.5 text-xs mt-2"
            >
              <span v-if="loading">{{ t('auth.creatingAccount') }}</span>
              <span v-else>{{ t('auth.createAccount') }}</span>
            </button>
          </form>

          <div class="pt-4 border-t-[3px] border-dashed border-[var(--border-main)]/35 text-center text-xs font-medium">
            {{ t('auth.alreadyHave') }}
            <NuxtLink to="/login" class="font-bold underline hover:text-[#6C9CE6] ml-1">
              {{ t('auth.signInArrow') }}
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

const name = ref("");
const email = ref("");
const phone = ref("");
const { phoneError, filterPhone, validatePhone } = usePhoneInput(phone);
const address = ref("");
const password = ref("");
const confirmPassword = ref("");
const loading = ref(false);
const errorKey = ref("");
const errorSource = ref<unknown>(null);
const errorFallbackKey = ref("auth.registerFailed");
const hasError = ref(false);
const errorMessage = computed(() => {
  if (errorKey.value) return t(errorKey.value);
  return hasError.value
    ? translateError(errorSource.value, errorFallbackKey.value)
    : "";
});

onMounted(() => {
  initTheme();
});

const handleRegister = async () => {
  if (loading.value) return;
  name.value = name.value.trim();
  email.value = email.value.trim();
  errorKey.value = "";
  errorSource.value = null;
  hasError.value = false;
  if (!validatePhone()) return;
  if (!name.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) || Array.from(password.value).length < 6) {
    errorKey.value = 'validation.formInvalid';
    return;
  }
  if (password.value !== confirmPassword.value) {
    errorKey.value = "validation.passwordMismatch";
    return;
  }

  loading.value = true;
  errorKey.value = "";
  hasError.value = false;

  const res = await authStore.register({
    name: name.value,
    email: email.value,
    password: password.value,
    phone: phone.value,
    address: address.value,
  });

  loading.value = false;

  if (res.success) {
    navigateTo("/");
  } else {
    errorSource.value = res.errorSource;
    errorFallbackKey.value = res.errorFallbackKey || "auth.registerFailed";
    hasError.value = true;
  }
};
</script>
