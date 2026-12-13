import { ref, computed } from 'vue';

const phonePattern = /^\+?[0-9]{10,15}$/;
const phoneMessage = "Nomor telepon harus berupa 10\u201315 digit angka, dengan tanda + opsional di awal";
const usePhoneInput = (phone) => {
  const touched = ref(false);
  const phoneError = computed(() => touched.value && !phonePattern.test(phone.value.trim()) ? phoneMessage : "");
  const filterPhone = (event) => {
    const input = event.target;
    const value = input.value;
    phone.value = (value.startsWith("+") ? "+" : "") + value.replace(/[^0-9]/g, "");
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

export { usePhoneInput as u };
//# sourceMappingURL=usePhoneInput-D0XwVj1j.mjs.map
