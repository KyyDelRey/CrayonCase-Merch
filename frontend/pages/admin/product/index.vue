<template>
  <div class="space-y-5">
    <!-- Toolbar -->
    <div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
      <div class="w-full sm:flex-1 min-w-0 sm:min-w-[220px] max-w-md">
        <input
          v-model="searchQuery"
          @input="fetchProducts"
          type="text"
          :placeholder="t('admin.product.searchPlaceholder')"
          class="nb-input py-2 text-xs"
        />
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <span class="font-mono font-bold text-[var(--text-muted)]">
          {{ t('admin.product.totalLabel') }} <strong class="text-[var(--text-main)]">{{ products.length }} {{ t('admin.product.itemsSuffix') }}</strong>
        </span>
        <button
          type="button"
          @click="openCreateModal"
          class="nb-btn-yellow px-4 py-2 text-xs"
        >
          {{ t('admin.product.add') }}
        </button>
      </div>
    </div>

    <!-- Products Table -->
    <div class="nb-card overflow-hidden">
      <div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region" :aria-label="t('admin.product.tableAria')">
        <table class="w-full min-w-[960px] text-left border-collapse">
          <thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase">
            <tr>
              <th class="p-4 whitespace-nowrap">{{ t('admin.product.colSku') }}</th>
              <th class="p-4">{{ t('admin.product.colPhoto') }}</th>
              <th class="p-4">{{ t('admin.product.colName') }}</th>
              <th class="p-4">{{ t('admin.product.colCategory') }}</th>
              <th class="p-4 whitespace-nowrap">{{ t('admin.product.colPrice') }}</th>
              <th class="p-4 whitespace-nowrap">{{ t('admin.product.colPromo') }}</th>
              <th class="p-4">{{ t('admin.product.colStock') }}</th>
              <th class="p-4">{{ t('admin.product.colSizes') }}</th>
              <th class="p-4">{{ t('admin.product.colSold') }}</th>
              <th class="p-4">{{ t('admin.product.colFeatured') }}</th>
              <th class="p-4 text-right whitespace-nowrap">{{ t('admin.product.colActions') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y-2 divide-[var(--border-main)]/20">
            <tr
              v-for="p in products"
              :key="p.id"
              class="hover:bg-[var(--bg-muted)]/50 transition-colors"
            >
              <td class="p-4 font-mono font-bold whitespace-nowrap">
                CC-{{ String(p.id).padStart(3, "0") }}
              </td>
              <td class="p-4">
                <img
                  :src="p.image_url"
                  :alt="p.name"
                  class="w-12 min-w-12 h-12 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]"
                />
              </td>
              <td class="p-4 min-w-[180px] max-w-xs">
                <div class="font-bold line-clamp-1">{{ p.name }}</div>
                <div class="text-[10px] text-[var(--text-muted)] truncate">{{ p.description }}</div>
              </td>
              <td class="p-4">
                <span class="nb-sticker bg-[#7DD3FC] text-[#0F172A]">
                  {{ p.category?.name || "-" }}
                </span>
              </td>
              <td class="p-4 font-mono font-bold whitespace-nowrap">{{ formatRupiah(p.price) }}</td>
              <td class="p-4 font-mono font-bold text-[#6C9CE6] whitespace-nowrap">
                {{ p.discount_price > 0 ? formatRupiah(p.discount_price) : "-" }}
              </td>
              <td class="p-4">
                <span
                  class="nb-sticker"
                  :class="p.stock <= 10 ? 'bg-[#FDA4AF] text-[#0F172A]' : 'bg-[#86EFAC] text-[#0F172A]'"
                >
                  {{ p.stock }}
                </span>
              </td>
              <td class="p-4 font-mono whitespace-nowrap">{{ p.sizes?.length ? p.sizes.join(' / ') : '—' }}</td>
              <td class="p-4 font-mono font-bold">{{ p.sold_count }}</td>
              <td class="p-4">
                <span
                  class="nb-sticker"
                  :class="p.is_flash_sale ? 'bg-[#6C9CE6] text-[#0F172A]' : 'bg-[var(--bg-muted)] text-[var(--text-muted)]'"
                >
                  {{ p.is_flash_sale ? t('admin.product.featuredDrop') : t('admin.product.featuredStandard') }}
                </span>
              </td>
              <td class="p-4 text-right whitespace-nowrap space-x-2">
                <button
                  type="button"
                  @click="openEditModal(p)"
                  class="nb-btn-cyan px-3 py-1.5 text-[11px]"
                >
                  {{ t('common.edit') }}
                </button>
                <button
                  type="button"
                  @click="deleteProduct(p.id)"
                  class="nb-btn-danger px-3 py-1.5 text-[11px]"
                >
                  {{ t('common.delete') }}
                </button>
              </td>
            </tr>

            <tr v-if="products.length === 0">
              <td colspan="11" class="p-12 text-center font-mono text-[var(--text-muted)]">
                {{ t('admin.product.noProducts') }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Create / Edit Product -->
    <div
      v-if="modalOpen"
      class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"
      @click.self="closeModal"
    >
      <div class="nb-card nb-modal-panel max-w-lg w-full p-4 sm:p-6 space-y-4 text-xs">
        <div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]">
          <h3 class="font-display text-base uppercase">
            {{ isEdit ? t('admin.product.editTitle') : t('admin.product.newTitle') }}
          </h3>
          <button
            type="button"
            @click="closeModal"
            :disabled="busy"
            class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"
            :aria-label="t('admin.product.closeForm')"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveProduct" class="space-y-3.5">
          <div>
            <label class="block font-mono font-bold uppercase mb-1">{{ t('admin.product.category') }}</label>
            <select v-model.number="formData.category_id" @change="applyCategorySizes" required class="nb-input py-2 text-xs">
              <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>

          <div>
            <label class="flex items-center gap-2 min-h-11 font-mono font-bold cursor-pointer">
              <input v-model="hasSizeVariants" type="checkbox" class="w-5 h-5 accent-[#6C9CE6]" @change="toggleSizeVariants" />
              {{ t('admin.product.hasSizeVariants') }}
            </label>
            <div v-if="hasSizeVariants" class="flex flex-wrap gap-4 py-2">
              <label v-for="size in ['S', 'M', 'L', 'XL']" :key="size" class="flex items-center gap-2 min-h-11 font-mono font-bold cursor-pointer">
                <input v-model="formData.sizes" type="checkbox" :value="size" class="w-5 h-5 accent-[#6C9CE6]" /> {{ size }}
              </label>
            </div>
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">{{ t('admin.product.name') }}</label>
            <input v-model="formData.name" type="text" required class="nb-input py-2 text-xs" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block font-mono font-bold uppercase mb-1">{{ t('admin.product.priceLabel') }}</label>
              <input v-model.number="formData.price" type="number" required min="0" class="nb-input py-2 text-xs font-mono" />
            </div>
            <div>
              <label class="block font-mono font-bold uppercase mb-1">{{ t('admin.product.promoLabel') }}</label>
              <input v-model.number="formData.discount_price" type="number" min="0" class="nb-input py-2 text-xs font-mono" />
            </div>
            <div>
              <label class="block font-mono font-bold uppercase mb-1">{{ t('admin.product.stockLabel') }}</label>
              <input v-model.number="formData.stock" type="number" required min="0" class="nb-input py-2 text-xs font-mono" />
            </div>
          </div>

          <div>
            <label for="merch-image" class="block font-mono font-bold uppercase mb-1">{{ t('admin.product.imageUrl') }}</label>
            <input id="merch-image" v-model="formData.image_url" type="text" :placeholder="t('admin.product.imageUrlPlaceholder')" required :disabled="busy" class="nb-input py-2 text-xs" />
            <button type="button" :disabled="busy" @click="mainFileInput?.click()" class="nb-btn-cyan px-3 py-2 mt-2 text-xs disabled:opacity-50">
              {{ uploadingMain ? t('admin.product.uploading') : t('admin.product.uploadPhoto') }}
            </button>
            <input ref="mainFileInput" type="file" accept="image/*" class="sr-only" tabindex="-1" :disabled="busy" :aria-label="t('admin.product.uploadMainAria')" @change="uploadMain" />
            <p class="mt-2 text-[var(--text-muted)]">{{ t('admin.product.uploadHint') }}</p>
            <img v-if="formData.image_url" :key="formData.image_url" :src="formData.image_url" :alt="t('admin.product.previewMainAlt')" class="mt-2 w-24 h-24 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]" />
          </div>
          <div>
            <label for="merch-gallery" class="block font-mono font-bold uppercase mb-1">{{ t('admin.product.galleryLabel') }}</label>
            <textarea id="merch-gallery" v-model="galleryPaths" rows="3" :disabled="busy" class="nb-input py-2 text-xs" placeholder="/images/merch/blackshirt-back.jpg"></textarea>
            <button type="button" :disabled="busy" @click="galleryFileInput?.click()" class="nb-btn-cyan px-3 py-2 mt-2 text-xs disabled:opacity-50">
              {{ uploadingGallery ? t('admin.product.uploadingGallery') : t('admin.product.uploadGallery') }}
            </button>
            <input ref="galleryFileInput" type="file" accept="image/*" multiple class="sr-only" tabindex="-1" :disabled="busy" :aria-label="t('admin.product.uploadGalleryAria')" @change="uploadGallery" />
            <p v-if="uploadStatusText" role="status" aria-live="polite" class="mt-2 font-mono">{{ uploadStatusText }}</p>
            <div v-if="galleryImages.length" class="flex flex-wrap gap-3 mt-3">
              <div v-for="(image, index) in galleryImages" :key="`${index}-${image}`" class="w-24">
                <img :src="image" :alt="t('admin.product.previewGalleryAlt', { number: index + 1 })" class="w-24 h-24 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]" />
                <button type="button" :disabled="busy" @click="removeGalleryImage(index)" :aria-label="t('admin.product.removeGalleryAria', { number: index + 1 })" class="nb-btn-danger w-full min-h-11 mt-1 text-[10px] disabled:opacity-50">{{ t('admin.product.removeGallery', { number: index + 1 }) }}</button>
              </div>
            </div>
          </div>

          <div>
            <label class="block font-mono font-bold uppercase mb-1">{{ t('admin.product.description') }}</label>
            <textarea v-model="formData.description" rows="3" class="nb-input py-2 text-xs"></textarea>
          </div>

          <label class="min-h-11 md:min-h-0 flex items-center gap-2 font-mono font-bold uppercase cursor-pointer">
            <input type="checkbox" v-model="formData.is_flash_sale" class="w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#6C9CE6]" />
            <span>{{ t('admin.product.highlightFeatured') }}</span>
          </label>

          <div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2">
            <button type="button" @click="closeModal" :disabled="busy" class="nb-btn-white px-4 py-2 text-xs disabled:opacity-50">
              {{ t('common.cancel') }}
            </button>
            <button type="submit" :disabled="busy" class="nb-btn-yellow px-6 py-2 text-xs disabled:opacity-50">
              {{ saving ? t('admin.product.saving') : isEdit ? t('admin.product.updateMerch') : t('admin.product.createMerch') }}
            </button>
          </div>
        </form>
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
const { formatRupiah } = useFormat();
const toast = useToast();
const { t, translateError } = useLocale();

const products = ref<any[]>([]);
const categories = ref<any[]>([]);
const searchQuery = ref("");

const modalOpen = ref(false);
const isEdit = ref(false);
const editId = ref<number | null>(null);
const galleryPaths = ref("");
const hasSizeVariants = ref(false);
const toggleSizeVariants = () => {
  formData.value.sizes = hasSizeVariants.value ? ['S', 'M', 'L', 'XL'] : [];
};
const applyCategorySizes = () => {
  const category = categories.value.find(c => c.id === formData.value.category_id);
  hasSizeVariants.value = category?.slug === 'apparel-tees' || category?.name === 'Apparel & Tees';
  toggleSizeVariants();
};
const mainFileInput = ref<HTMLInputElement | null>(null);
const galleryFileInput = ref<HTMLInputElement | null>(null);
const uploadingMain = ref(false);
const uploadingGallery = ref(false);
const saving = ref(false);
const uploadStatus = ref<{ key: string; params?: Record<string, string | number> } | null>(null);
const uploadStatusText = computed(() =>
  uploadStatus.value ? t(uploadStatus.value.key, uploadStatus.value.params) : "",
);
const busy = computed(() => uploadingMain.value || uploadingGallery.value || saving.value);
const galleryImages = computed(() => galleryPaths.value.split(/\r?\n/).map(path => path.trim()).filter(Boolean));

const closeModal = () => { if (!busy.value) modalOpen.value = false; };
const removeGalleryImage = (index: number) => {
  galleryPaths.value = galleryImages.value.filter((_, i) => i !== index).join("\n");
};
const uploadImage = async (file: File) => {
  if (!/\.(jpe?g|png|webp)$/i.test(file.name)) throw new Error("Gunakan gambar JPG, JPEG, PNG, atau WEBP");
  if (!file.size || file.size > 5 * 1024 * 1024) throw new Error("Gambar harus berukuran maksimal 5MB dan tidak boleh kosong");
  const body = new FormData();
  body.append("file", file);
  const result = await apiFetch<{ url: string }>("/admin/upload", { method: "POST", body });
  return result.url;
};
const uploadMain = async (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file || busy.value) return;
  uploadingMain.value = true;
  uploadStatus.value = { key: "admin.product.upload.uploadingMain" };
  try {
    formData.value.image_url = await uploadImage(file);
    uploadStatus.value = { key: "admin.product.upload.mainUploaded" };
  } catch (err: any) {
    uploadStatus.value = { key: "admin.product.upload.mainUploadFailed" };
    toast.error(
      translateError(err, "admin.product.upload.mainUploadFailed"),
      t("admin.product.upload.photoTitle"),
    );
  } finally {
    uploadingMain.value = false;
    input.value = "";
  }
};
const uploadGallery = async (event: Event) => {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files || []);
  if (!files.length || busy.value) return;
  uploadingGallery.value = true;
  let uploaded = 0;
  try {
    for (const [index, file] of files.entries()) {
      uploadStatus.value = {
        key: "admin.product.upload.galleryProgress",
        params: { current: index + 1, total: files.length },
      };
      try {
        const url = await uploadImage(file);
        galleryPaths.value = [...galleryImages.value, url].join("\n");
        uploaded++;
      } catch (err: any) {
        toast.error(
          `${file.name}: ${translateError(err, "admin.product.upload.failed")}`,
          t("admin.product.upload.galleryTitle"),
        );
      }
    }
    uploadStatus.value = {
      key: "admin.product.upload.galleryUploaded",
      params: { uploaded, total: files.length },
    };
  } finally {
    uploadingGallery.value = false;
    input.value = "";
  }
};

const formData = ref({
  sizes: [] as string[],
  category_id: 1,
  name: "",
  price: 0,
  discount_price: 0,
  stock: 10,
  image_url: "",
  description: "",
  is_flash_sale: false,
});

const fetchProducts = async () => {
  try {
    const params = new URLSearchParams();
    if (searchQuery.value) params.append("q", searchQuery.value);
    const res: any = await apiFetch(`/products?${params.toString()}`);
    products.value = res.data || [];
  } catch (err) {
    console.error("Error products:", err);
  }
};

const fetchCategories = async () => {
  try {
    const res: any = await apiFetch("/categories");
    categories.value = res.data || [];
  } catch (err) {
    console.error("Error categories:", err);
  }
};

const openCreateModal = () => {
  if (busy.value) return;
  uploadStatus.value = null;
  galleryPaths.value = "";
  isEdit.value = false;
  editId.value = null;
  formData.value = {
    sizes: [],
    category_id: categories.value[0]?.id || 1,
    name: "",
    price: 250000,
    discount_price: 0,
    stock: 25,
    image_url: "/images/merch/blackshirt-front.jpg",
    description: "",
    is_flash_sale: false,
  };
  applyCategorySizes();
  modalOpen.value = true;
};

const openEditModal = (p: any) => {
  if (busy.value) return;
  uploadStatus.value = null;
  galleryPaths.value = (p.images || []).join("\n");
  isEdit.value = true;
  editId.value = p.id;
  formData.value = {
    sizes: [...(p.sizes || [])],
    category_id: p.category_id,
    name: p.name,
    price: p.price,
    discount_price: p.discount_price,
    stock: p.stock,
    image_url: p.image_url,
    description: p.description,
    is_flash_sale: p.is_flash_sale,
  };
  hasSizeVariants.value = formData.value.sizes.length > 0;
  modalOpen.value = true;
};

const saveProduct = async () => {
  if (busy.value) return;
  if (hasSizeVariants.value && !formData.value.sizes.length) {
    toast.error(t("admin.product.sizeRequiredError"), t("admin.product.sizeTitle"));
    return;
  }
  if (!hasSizeVariants.value) formData.value.sizes = [];
  saving.value = true;
  try {
    if (isEdit.value && editId.value) {
      await apiFetch(`/admin/products/${editId.value}`, {
        method: "PUT",
        body: { ...formData.value, images: galleryPaths.value.split(/\r?\n/).map(path => path.trim()).filter(Boolean) },
      });
      toast.success(
        t("admin.product.toast.updated"),
        t("admin.product.toast.catalogTitle"),
      );
    } else {
      await apiFetch("/admin/products", {
        method: "POST",
        body: { ...formData.value, images: galleryPaths.value.split(/\r?\n/).map(path => path.trim()).filter(Boolean) },
      });
      toast.success(
        t("admin.product.toast.created"),
        t("admin.product.toast.catalogTitle"),
      );
    }
    modalOpen.value = false;
    await fetchProducts();
  } catch (err: any) {
    toast.error(
      translateError(err, "admin.product.toast.saveFailed"),
      t("admin.product.toast.failedTitle"),
    );
  } finally {
    saving.value = false;
  }
};

const deleteProduct = async (id: number) => {
  if (!confirm(t("admin.product.toast.confirmDelete"))) return;
  try {
    await apiFetch(`/admin/products/${id}`, {
      method: "DELETE",
    });
    await fetchProducts();
    toast.success(
      t("admin.product.toast.deleted"),
      t("admin.product.toast.catalogTitle"),
    );
  } catch (err: any) {
    toast.error(
      translateError(err, "admin.product.toast.deleteFailed"),
      t("admin.product.toast.failedTitle"),
    );
  }
};

onMounted(() => {
  if (!authStore.isAuthenticated || !authStore.isAdmin) {
    navigateTo("/login");
    return;
  }
  fetchProducts();
  fetchCategories();
});
</script>
