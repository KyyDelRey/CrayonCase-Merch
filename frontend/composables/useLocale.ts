import { en } from "~/locales/en";
import { id } from "~/locales/id";

export type Locale = "en" | "id";

export const LOCALE_COOKIE = "crayon_locale";

const dictionaries = { en, id } as const;

type Dictionary = typeof en;

const resolveKey = (source: unknown, key: string): unknown => {
  return key.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, source);
};

const normalizeMessage = (raw: string) =>
  raw.replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();

const ERROR_KEY_MAP: Record<string, string> = {
  // Auth
  "Email sudah terdaftar": "errors.emailRegistered",
  "Email dan kata sandi wajib diisi": "errors.emailPasswordRequired",
  "Email atau kata sandi tidak sesuai": "errors.invalidCredentials",
  "Nama wajib diisi": "errors.nameRequired",
  "Email harus berformat email valid": "errors.emailInvalid",
  "Password minimal 6 karakter": "errors.passwordMin",
  "Nomor telepon harus berupa 10-15 digit angka, dengan tanda + opsional di awal":
    "validation.phone",
  "Data registrasi tidak lengkap atau format salah": "errors.registerInvalid",
  "Akun tidak ditemukan": "errors.userNotFound",
  // Reviews
  "Only buyers with completed orders can review this product":
    "errors.reviewNotEligible",
  "Anda sudah mengulas produk ini. Hapus ulasan sebelumnya untuk menulis ulang.":
    "errors.reviewDuplicate",
  "Rating harus 1-5 dan komentar wajib diisi": "errors.reviewRatingRequired",
  "Anda tidak dapat menghapus ulasan ini": "errors.reviewDeleteForbidden",
  "Ulasan tidak ditemukan": "errors.reviewNotFound",
  // Orders / checkout / cancel
  "Order is already cancelled": "errors.orderAlreadyCancelled",
  "Only pending orders can be cancelled": "errors.orderCannotCancel",
  "Keranjang belanja Anda masih kosong": "errors.cartEmpty",
  "Data pemesanan tidak lengkap (Nama, No HP, Alamat, dan Metode Pembayaran wajib diisi)":
    "errors.checkoutIncomplete",
  "Nama dan alamat pengiriman wajib diisi": "errors.nameAddressRequired",
  "Transaksi tidak ditemukan": "errors.transactionNotFound",
  "Gagal memperbarui status dan stok pesanan": "errors.orderStatusStockFailed",
  "Gagal mengembalikan stok produk": "errors.restoreStockFailed",
  "Nomor resi maksimal 100 karakter": "errors.trackingNumberMax",
  "Nomor resi hanya boleh berisi huruf, angka, spasi tunggal, dan tanda -":
    "errors.trackingNumberFormat",
  "Gagal membuat nomor resi otomatis": "errors.trackingGenerateFailed",
  "Hanya pesanan berstatus pending yang dapat dibayar":
    "errors.demoPayNotPending",
  "Anda tidak memiliki akses ke pesanan ini": "errors.demoPayForbidden",
  "Gagal memproses pembayaran pesanan": "errors.demoPayFailed",
  // Cart
  "Gagal menambahkan produk ke keranjang": "errors.cartAddFailed",
  "ID produk wajib disertakan": "errors.productIdRequired",
  "Pilih ukuran produk yang tersedia": "errors.sizeRequired",
  "Total kuantitas melebihi stok yang tersedia":
    "errors.totalQuantityExceedsStock",
  "Item keranjang tidak ditemukan": "errors.cartItemNotFound",
  "Kuantitas minimal 1": "errors.quantityMin",
  "Kuantitas melebihi stok yang tersedia": "errors.quantityExceedsStock",
  "Gagal mengambil keranjang belanja": "errors.cartFetchFailed",
  "Gagal memeriksa stok": "errors.stockCheckFailed",
  "Gagal memperbarui kuantitas": "errors.quantityUpdateFailed",
  "Gagal menghapus item dari keranjang": "errors.cartItemDeleteFailed",
  "Gagal membersihkan keranjang": "errors.clearCartFailed",
  // Products / categories
  "Gagal mengambil daftar produk": "errors.productsFetchFailed",
  "Produk tidak ditemukan": "errors.productNotFound",
  "Data produk tidak lengkap atau tidak valid": "errors.productDataInvalid",
  "Kategori atau ukuran produk tidak valid": "errors.categoryOrSizeInvalid",
  "Gagal membuat produk baru": "errors.productCreateFailed",
  "Format data produk tidak valid": "errors.productFormatInvalid",
  "Gagal memperbarui data produk": "errors.productUpdateFailed",
  "Gagal menghapus produk": "errors.productDeleteFailed",
  "Gagal memperbarui stok produk": "errors.productStockUpdateFailed",
  "Gagal mengambil data kategori": "errors.categoriesFetchFailed",
  "Nama kategori wajib diisi": "errors.categoryNameRequired",
  "Gagal membuat kategori baru. Pastikan slug belum digunakan.":
    "errors.categoryCreateFailed",
  "Kategori tidak ditemukan": "errors.categoryNotFound",
  "Format data tidak valid": "errors.invalidFormat",
  "Gagal memperbarui kategori": "errors.categoryUpdateFailed",
  "Kategori tidak dapat dihapus karena masih memiliki produk terkait":
    "errors.categoryHasProducts",
  "Gagal menghapus kategori": "errors.categoryDeleteFailed",
  // Transactions / admin
  "Gagal mengambil daftar transaksi": "errors.transactionsFetchFailed",
  "Gagal mengambil data transaksi": "errors.transactionsDataFetchFailed",
  "Status transaksi wajib diisi": "errors.orderStatusRequired",
  "Status transaksi tidak valid": "errors.invalidOrderStatus",
  "Gagal mengambil daftar pengguna": "errors.usersFetchFailed",
  "Gagal membuat transaksi baru": "errors.transactionCreateFailed",
  "Gagal menyimpan item transaksi": "errors.transactionItemSaveFailed",
  "Gagal menyelesaikan transaksi": "errors.transactionCompleteFailed",
  "Gagal menyimpan ulasan": "errors.reviewSaveFailed",
  "Gagal mengambil ulasan": "errors.reviewsFetchFailed",
  "Gagal memeriksa kelayakan ulasan": "errors.reviewEligibilityFailed",
  "Gagal menghapus ulasan": "errors.reviewDeleteFailed",
  // Uploads
  "Upload tidak valid atau melebihi batas 5MB": "errors.uploadInvalid",
  "Pilih gambar pada field file": "errors.fileRequired",
  "Gunakan gambar JPG, JPEG, PNG, atau WEBP": "errors.imageType",
  "Gambar harus berukuran maksimal 5MB dan tidak boleh kosong":
    "errors.imageSize",
  "Isi file tidak sesuai dengan format gambar": "errors.imageContentMismatch",
  "Folder upload tidak tersedia": "errors.uploadFolderUnavailable",
  "Gagal menyimpan gambar": "errors.imageSaveFailed",
  // Auth middleware / generic
  "Token otentikasi tidak ditemukan": "errors.tokenMissing",
  "Format header Authorization tidak valid": "errors.authHeaderInvalid",
  "Token tidak valid atau telah kedaluwarsa": "errors.tokenInvalid",
  "Akses ditolak: Hanya admin yang diizinkan": "errors.adminOnly",
  "Gagal mengenkripsi kata sandi": "errors.passwordEncryptFailed",
  "Gagal menyimpan akun baru": "errors.accountSaveFailed",
  "Gagal membuat token akses": "errors.tokenCreateFailed",
};

// Normalize map keys once (handles en-dash variants from backend).
const NORMALIZED_ERROR_KEYS: Record<string, string> = Object.fromEntries(
  Object.entries(ERROR_KEY_MAP).map(([message, key]) => [
    normalizeMessage(message),
    key,
  ]),
);

const extractRawError = (input: unknown): string => {
  if (!input) return "";
  if (typeof input === "string") return input;
  if (typeof input === "object") {
    const source = input as Record<string, any>;
    const candidates = [
      source.data?.error,
      source.data?.message,
      source.response?._data?.error,
      source.response?._data?.message,
      source.error,
      source.message,
    ];
    const found = candidates.find(
      (value) => typeof value === "string" && value.trim().length > 0,
    );
    return found || "";
  }
  return "";
};

export const useLocale = () => {
  const cookie = useCookie<Locale>(LOCALE_COOKIE, {
    default: () => "en",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    path: "/",
  });

  const locale = computed<Locale>({
    get: () => (cookie.value === "id" ? "id" : "en"),
    set: (value) => {
      cookie.value = value === "id" ? "id" : "en";
    },
  });

  const setLocale = (next: Locale) => {
    locale.value = next === "id" ? "id" : "en";
  };

  const toggleLocale = () => {
    setLocale(locale.value === "en" ? "id" : "en");
  };

  const dateLocale = computed(() => (locale.value === "id" ? "id-ID" : "en-US"));

  const t = (
    key: string,
    params?: Record<string, string | number>,
  ): string => {
    const active = dictionaries[locale.value] as Dictionary;
    let value = resolveKey(active, key);
    if (typeof value !== "string") {
      value = resolveKey(dictionaries.en, key);
    }
    if (typeof value !== "string") {
      return key;
    }
    if (!params) return value;
    return value.replace(/\{(\w+)\}/g, (match, name: string) =>
      params[name] !== undefined && params[name] !== null
        ? String(params[name])
        : match,
    );
  };

  const translateError = (input: unknown, fallbackKey = "errors.generic") => {
    const raw = normalizeMessage(extractRawError(input));
    if (!raw) return t(fallbackKey);

    const mappedKey = NORMALIZED_ERROR_KEYS[raw];
    if (mappedKey) return t(mappedKey);

    const sizeMatch = raw.match(
      /^Pilih ulang ukuran '(.+)' dari halaman produk$/,
    );
    if (sizeMatch) {
      return t("errors.selectSizeAgain", { product: sizeMatch[1] });
    }

    const stockMatch = raw.match(
      /^Stok produk '(.+)' tidak mencukupi \(sisa (\d+)\)$/,
    );
    if (stockMatch) {
      return t("errors.insufficientStock", {
        product: stockMatch[1],
        count: stockMatch[2],
      });
    }

    return raw;
  };

  useHead(() => ({
    htmlAttrs: {
      lang: locale.value === "id" ? "id" : "en",
    },
  }));

  return {
    locale,
    dateLocale,
    t,
    setLocale,
    toggleLocale,
    translateError,
  };
};
