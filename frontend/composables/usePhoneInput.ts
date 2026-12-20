const phonePattern = /^\+?[0-9]{10,15}$/;

export const usePhoneInput = (phone: Ref<string>) => {
  const { t } = useLocale();
  const touched = ref(false);
  const phoneError = computed(() =>
    touched.value && !phonePattern.test(phone.value.trim())
      ? t("validation.phone")
      : "",
  );
  const filterPhone = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    phone.value =
      (value.startsWith("+") ? "+" : "") + value.replace(/[^0-9]/g, "");
    input.value = phone.value;
    touched.value = true;
  };
  const validatePhone = () => {
    touched.value = true;
    phone.value = phone.value.trim();
    return phonePattern.test(phone.value);
  };
  return { phoneError, filterPhone, validatePhone };
};
