import { d as useLocale } from './server.mjs';

const useFormat = () => {
  const { dateLocale } = useLocale();
  const formatRupiah = (amount) => {
    if (amount === null || amount === void 0 || isNaN(amount)) return "Rp 0";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(dateLocale.value, {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
  };
  const calcDiscountPercent = (original, discount) => {
    if (!original || !discount || discount >= original) return 0;
    return Math.round((original - discount) / original * 100);
  };
  return {
    formatRupiah,
    formatDate,
    calcDiscountPercent
  };
};

export { useFormat as u };
//# sourceMappingURL=useFormat-DezZ3Ixy.mjs.map
