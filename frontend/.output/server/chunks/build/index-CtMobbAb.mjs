import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { a as useAuthStore, e as useApi, c as useToast, d as useLocale } from './server.mjs';
import { u as useFormat } from './useFormat-DezZ3Ixy.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'pinia';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    useApi();
    const { formatRupiah } = useFormat();
    useToast();
    const { t } = useLocale();
    const products = ref([]);
    const categories = ref([]);
    const searchQuery = ref("");
    const modalOpen = ref(false);
    const isEdit = ref(false);
    ref(null);
    const galleryPaths = ref("");
    const hasSizeVariants = ref(false);
    ref(null);
    ref(null);
    const uploadingMain = ref(false);
    const uploadingGallery = ref(false);
    const saving = ref(false);
    const uploadStatus = ref(null);
    const uploadStatusText = computed(
      () => uploadStatus.value ? t(uploadStatus.value.key, uploadStatus.value.params) : ""
    );
    const busy = computed(() => uploadingMain.value || uploadingGallery.value || saving.value);
    const galleryImages = computed(() => galleryPaths.value.split(/\r?\n/).map((path) => path.trim()).filter(Boolean));
    const formData = ref({
      sizes: [],
      category_id: 1,
      name: "",
      price: 0,
      discount_price: 0,
      stock: 10,
      image_url: "",
      description: "",
      is_flash_sale: false
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="nb-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs"><div class="w-full sm:flex-1 min-w-0 sm:min-w-[220px] max-w-md"><input${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("admin.product.searchPlaceholder"))} class="nb-input py-2 text-xs"></div><div class="flex flex-wrap items-center gap-3"><span class="font-mono font-bold text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.product.totalLabel"))} <strong class="text-[var(--text-main)]">${ssrInterpolate(unref(products).length)} ${ssrInterpolate(unref(t)("admin.product.itemsSuffix"))}</strong></span><button type="button" class="nb-btn-yellow px-4 py-2 text-xs">${ssrInterpolate(unref(t)("admin.product.add"))}</button></div></div><div class="nb-card overflow-hidden"><div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region"${ssrRenderAttr("aria-label", unref(t)("admin.product.tableAria"))}><table class="w-full min-w-[960px] text-left border-collapse"><thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase"><tr><th class="p-4 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.product.colSku"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.product.colPhoto"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.product.colName"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.product.colCategory"))}</th><th class="p-4 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.product.colPrice"))}</th><th class="p-4 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.product.colPromo"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.product.colStock"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.product.colSizes"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.product.colSold"))}</th><th class="p-4">${ssrInterpolate(unref(t)("admin.product.colFeatured"))}</th><th class="p-4 text-right whitespace-nowrap">${ssrInterpolate(unref(t)("admin.product.colActions"))}</th></tr></thead><tbody class="divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
      ssrRenderList(unref(products), (p) => {
        var _a, _b;
        _push(`<tr class="hover:bg-[var(--bg-muted)]/50 transition-colors"><td class="p-4 font-mono font-bold whitespace-nowrap"> CC-${ssrInterpolate(String(p.id).padStart(3, "0"))}</td><td class="p-4"><img${ssrRenderAttr("src", p.image_url)}${ssrRenderAttr("alt", p.name)} class="w-12 min-w-12 h-12 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]"></td><td class="p-4 min-w-[180px] max-w-xs"><div class="font-bold line-clamp-1">${ssrInterpolate(p.name)}</div><div class="text-[10px] text-[var(--text-muted)] truncate">${ssrInterpolate(p.description)}</div></td><td class="p-4"><span class="nb-sticker bg-[#7DD3FC] text-[#0F172A]">${ssrInterpolate(((_a = p.category) == null ? void 0 : _a.name) || "-")}</span></td><td class="p-4 font-mono font-bold whitespace-nowrap">${ssrInterpolate(unref(formatRupiah)(p.price))}</td><td class="p-4 font-mono font-bold text-[#6C9CE6] whitespace-nowrap">${ssrInterpolate(p.discount_price > 0 ? unref(formatRupiah)(p.discount_price) : "-")}</td><td class="p-4"><span class="${ssrRenderClass([p.stock <= 10 ? "bg-[#FDA4AF] text-[#0F172A]" : "bg-[#86EFAC] text-[#0F172A]", "nb-sticker"])}">${ssrInterpolate(p.stock)}</span></td><td class="p-4 font-mono whitespace-nowrap">${ssrInterpolate(((_b = p.sizes) == null ? void 0 : _b.length) ? p.sizes.join(" / ") : "\u2014")}</td><td class="p-4 font-mono font-bold">${ssrInterpolate(p.sold_count)}</td><td class="p-4"><span class="${ssrRenderClass([p.is_flash_sale ? "bg-[#6C9CE6] text-[#0F172A]" : "bg-[var(--bg-muted)] text-[var(--text-muted)]", "nb-sticker"])}">${ssrInterpolate(p.is_flash_sale ? unref(t)("admin.product.featuredDrop") : unref(t)("admin.product.featuredStandard"))}</span></td><td class="p-4 text-right whitespace-nowrap space-x-2"><button type="button" class="nb-btn-cyan px-3 py-1.5 text-[11px]">${ssrInterpolate(unref(t)("common.edit"))}</button><button type="button" class="nb-btn-danger px-3 py-1.5 text-[11px]">${ssrInterpolate(unref(t)("common.delete"))}</button></td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(products).length === 0) {
        _push(`<tr><td colspan="11" class="p-12 text-center font-mono text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.product.noProducts"))}</td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div>`);
      if (unref(modalOpen)) {
        _push(`<div class="fixed inset-0 bg-[#0F172A]/75 z-[80] flex items-center justify-center p-4"><div class="nb-card nb-modal-panel max-w-lg w-full p-4 sm:p-6 space-y-4 text-xs"><div class="flex items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(isEdit) ? unref(t)("admin.product.editTitle") : unref(t)("admin.product.newTitle"))}</h3><button type="button"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} class="w-11 h-11 md:w-8 md:h-8 shrink-0 bg-[var(--bg-muted)] hover:bg-[#FDA4AF] hover:text-[#0F172A] border-2 border-[var(--border-main)] font-bold"${ssrRenderAttr("aria-label", unref(t)("admin.product.closeForm"))}> \u2715 </button></div><form class="space-y-3.5"><div><label class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("admin.product.category"))}</label><select required class="nb-input py-2 text-xs"><!--[-->`);
        ssrRenderList(unref(categories), (c) => {
          _push(`<option${ssrRenderAttr("value", c.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(formData).category_id) ? ssrLooseContain(unref(formData).category_id, c.id) : ssrLooseEqual(unref(formData).category_id, c.id)) ? " selected" : ""}>${ssrInterpolate(c.name)}</option>`);
        });
        _push(`<!--]--></select></div><div><label class="flex items-center gap-2 min-h-11 font-mono font-bold cursor-pointer"><input${ssrIncludeBooleanAttr(Array.isArray(unref(hasSizeVariants)) ? ssrLooseContain(unref(hasSizeVariants), null) : unref(hasSizeVariants)) ? " checked" : ""} type="checkbox" class="w-5 h-5 accent-[#6C9CE6]"> ${ssrInterpolate(unref(t)("admin.product.hasSizeVariants"))}</label>`);
        if (unref(hasSizeVariants)) {
          _push(`<div class="flex flex-wrap gap-4 py-2"><!--[-->`);
          ssrRenderList(["S", "M", "L", "XL"], (size) => {
            _push(`<label class="flex items-center gap-2 min-h-11 font-mono font-bold cursor-pointer"><input${ssrIncludeBooleanAttr(Array.isArray(unref(formData).sizes) ? ssrLooseContain(unref(formData).sizes, size) : unref(formData).sizes) ? " checked" : ""} type="checkbox"${ssrRenderAttr("value", size)} class="w-5 h-5 accent-[#6C9CE6]"> ${ssrInterpolate(size)}</label>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div><label class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("admin.product.name"))}</label><input${ssrRenderAttr("value", unref(formData).name)} type="text" required class="nb-input py-2 text-xs"></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3"><div><label class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("admin.product.priceLabel"))}</label><input${ssrRenderAttr("value", unref(formData).price)} type="number" required min="0" class="nb-input py-2 text-xs font-mono"></div><div><label class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("admin.product.promoLabel"))}</label><input${ssrRenderAttr("value", unref(formData).discount_price)} type="number" min="0" class="nb-input py-2 text-xs font-mono"></div><div><label class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("admin.product.stockLabel"))}</label><input${ssrRenderAttr("value", unref(formData).stock)} type="number" required min="0" class="nb-input py-2 text-xs font-mono"></div></div><div><label for="merch-image" class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("admin.product.imageUrl"))}</label><input id="merch-image"${ssrRenderAttr("value", unref(formData).image_url)} type="text"${ssrRenderAttr("placeholder", unref(t)("admin.product.imageUrlPlaceholder"))} required${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} class="nb-input py-2 text-xs"><button type="button"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} class="nb-btn-cyan px-3 py-2 mt-2 text-xs disabled:opacity-50">${ssrInterpolate(unref(uploadingMain) ? unref(t)("admin.product.uploading") : unref(t)("admin.product.uploadPhoto"))}</button><input type="file" accept="image/*" class="sr-only" tabindex="-1"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("admin.product.uploadMainAria"))}><p class="mt-2 text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.product.uploadHint"))}</p>`);
        if (unref(formData).image_url) {
          _push(`<img${ssrRenderAttr("src", unref(formData).image_url)}${ssrRenderAttr("alt", unref(t)("admin.product.previewMainAlt"))} class="mt-2 w-24 h-24 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]">`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div><label for="merch-gallery" class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("admin.product.galleryLabel"))}</label><textarea id="merch-gallery" rows="3"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} class="nb-input py-2 text-xs" placeholder="/images/merch/blackshirt-back.jpg">${ssrInterpolate(unref(galleryPaths))}</textarea><button type="button"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} class="nb-btn-cyan px-3 py-2 mt-2 text-xs disabled:opacity-50">${ssrInterpolate(unref(uploadingGallery) ? unref(t)("admin.product.uploadingGallery") : unref(t)("admin.product.uploadGallery"))}</button><input type="file" accept="image/*" multiple class="sr-only" tabindex="-1"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("admin.product.uploadGalleryAria"))}>`);
        if (unref(uploadStatusText)) {
          _push(`<p role="status" aria-live="polite" class="mt-2 font-mono">${ssrInterpolate(unref(uploadStatusText))}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(galleryImages).length) {
          _push(`<div class="flex flex-wrap gap-3 mt-3"><!--[-->`);
          ssrRenderList(unref(galleryImages), (image, index) => {
            _push(`<div class="w-24"><img${ssrRenderAttr("src", image)}${ssrRenderAttr("alt", unref(t)("admin.product.previewGalleryAlt", { number: index + 1 }))} class="w-24 h-24 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)]"><button type="button"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""}${ssrRenderAttr("aria-label", unref(t)("admin.product.removeGalleryAria", { number: index + 1 }))} class="nb-btn-danger w-full min-h-11 mt-1 text-[10px] disabled:opacity-50">${ssrInterpolate(unref(t)("admin.product.removeGallery", { number: index + 1 }))}</button></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div><label class="block font-mono font-bold uppercase mb-1">${ssrInterpolate(unref(t)("admin.product.description"))}</label><textarea rows="3" class="nb-input py-2 text-xs">${ssrInterpolate(unref(formData).description)}</textarea></div><label class="min-h-11 md:min-h-0 flex items-center gap-2 font-mono font-bold uppercase cursor-pointer"><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(formData).is_flash_sale) ? ssrLooseContain(unref(formData).is_flash_sale, null) : unref(formData).is_flash_sale) ? " checked" : ""} class="w-5 h-5 md:w-4 md:h-4 shrink-0 accent-[#6C9CE6]"><span>${ssrInterpolate(unref(t)("admin.product.highlightFeatured"))}</span></label><div class="flex flex-col sm:flex-row justify-end gap-2.5 pt-2"><button type="button"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} class="nb-btn-white px-4 py-2 text-xs disabled:opacity-50">${ssrInterpolate(unref(t)("common.cancel"))}</button><button type="submit"${ssrIncludeBooleanAttr(unref(busy)) ? " disabled" : ""} class="nb-btn-yellow px-6 py-2 text-xs disabled:opacity-50">${ssrInterpolate(unref(saving) ? unref(t)("admin.product.saving") : unref(isEdit) ? unref(t)("admin.product.updateMerch") : unref(t)("admin.product.createMerch"))}</button></div></form></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/product/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CtMobbAb.mjs.map
