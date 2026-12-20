import { _ as __nuxt_component_0$1 } from './nuxt-link-DV2LXsCM.mjs';
import { defineComponent, computed, watch, ref, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderStyle, ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { ChevronDown, X, Search, PackageCheck, Heart, ShoppingBag, User, Package, LayoutDashboard, LogOut } from 'lucide-vue-next';
import { d as useLocale, a as useAuthStore, b as useCartStore, e as useApi, g as useRoute } from './server.mjs';
import { u as useWishlistStore } from './wishlist-56NHPood.mjs';
import { a as _sfc_main$1, _ as _sfc_main$1$1 } from './LanguageToggle-BCa5QG36.mjs';
import { u as useMobileDrawer } from './useMobileDrawer-DhFTciqN.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "TheHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useLocale();
    const authStore = useAuthStore();
    const cartStore = useCartStore();
    const wishlistStore = useWishlistStore();
    useApi();
    const route = useRoute();
    const isBandHome = computed(() => route.path === "/");
    watch(() => route.fullPath, () => {
      closeMobileMenu();
      accountMenuOpen.value = false;
    });
    const bandLinks = computed(() => [
      { label: t("nav.music"), to: "/#music" },
      { label: t("nav.story"), to: "/#story" },
      { label: t("nav.tour"), to: "/#tour" }
    ]);
    const shopLinks = computed(() => [
      { label: t("nav.bandHome"), to: "/" },
      { label: t("nav.shopHome"), to: "/shop" },
      { label: t("nav.allCatalog"), to: "/products" }
    ]);
    const searchQuery = ref("");
    const selectedCategory = ref("");
    const categories = ref([]);
    const accountMenuOpen = ref(false);
    const {
      isOpen: mobileMenuOpen,
      close: closeMobileMenu
    } = useMobileDrawer();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: "sticky top-0 z-50 border-b-[3px]",
        style: { "background-color": "var(--bg-canvas)", "border-color": "var(--border-main)" }
      }, _attrs))} data-v-68abdcab>`);
      if (!unref(isBandHome)) {
        _push(`<div class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] border-[#0F172A] overflow-hidden py-1.5" data-v-68abdcab><div class="animate-marquee items-center gap-10 text-[11px] font-mono font-bold uppercase tracking-widest whitespace-nowrap" data-v-68abdcab><span data-v-68abdcab>${ssrInterpolate(unref(t)("nav.marquee"))}</span><span data-v-68abdcab>${ssrInterpolate(unref(t)("nav.marquee"))}</span></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(isBandHome)) {
        _push(`<div class="py-3" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)" })}" data-v-68abdcab><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3" data-v-68abdcab>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          "aria-label": unref(t)("nav.homeAria"),
          class: "nb-btn-yellow px-2.5 py-2 font-display text-base sm:text-xl leading-none shrink-0"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`CRAYON<span class="block sm:inline" data-v-68abdcab${_scopeId}>//CASE</span>`);
            } else {
              return [
                createTextVNode("CRAYON"),
                createVNode("span", { class: "block sm:inline" }, "//CASE")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="flex items-center gap-2 sm:gap-3" data-v-68abdcab><nav${ssrRenderAttr("aria-label", unref(t)("nav.bandNavAria"))} class="hidden md:flex items-center gap-5 lg:gap-8 font-mono text-xs font-bold uppercase" data-v-68abdcab><!--[-->`);
        ssrRenderList(unref(bandLinks), (link) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: link.to,
            to: link.to,
            class: "inline-flex items-center min-h-11 hover:underline underline-offset-4"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(link.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(link.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/shop",
          class: "nb-btn-yellow px-4 py-3"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("nav.merchShopArrow"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("nav.merchShopArrow")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</nav><div class="flex items-center gap-2" data-v-68abdcab>`);
        _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
        _push(ssrRenderComponent(_sfc_main$1$1, null, null, _parent));
        _push(`</div><button type="button" class="nb-btn-white md:hidden px-2.5 min-h-11 text-[11px]" aria-controls="store-mobile-menu"${ssrRenderAttr("aria-expanded", unref(mobileMenuOpen))} data-v-68abdcab>${ssrInterpolate(unref(t)("nav.menuButton"))}</button></div></div></div>`);
      } else {
        _push(`<div class="py-3" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)" })}" data-v-68abdcab><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-2 md:gap-4" data-v-68abdcab>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          class: "flex items-center gap-3 flex-shrink-0 group"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="px-2 py-1.5 sm:px-2.5 bg-[#6C9CE6] border-2 md:border-[3px] group-hover:bg-[#6C9CE6] transition-colors" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "var(--button-shadow-size) var(--button-shadow-size) 0 var(--shadow-btn)" })}" data-v-68abdcab${_scopeId}><span class="font-display text-base sm:text-xl tracking-tight uppercase block leading-none" style="${ssrRenderStyle({ "color": "#0F172A" })}" data-v-68abdcab${_scopeId}> CRAYON<span class="block sm:inline" data-v-68abdcab${_scopeId}>//CASE</span></span></div><span class="font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(t)("nav.musicArtMerch"))}</span>`);
            } else {
              return [
                createVNode("div", {
                  class: "px-2 py-1.5 sm:px-2.5 bg-[#6C9CE6] border-2 md:border-[3px] group-hover:bg-[#6C9CE6] transition-colors",
                  style: { "border-color": "var(--border-main)", "box-shadow": "var(--button-shadow-size) var(--button-shadow-size) 0 var(--shadow-btn)" }
                }, [
                  createVNode("span", {
                    class: "font-display text-base sm:text-xl tracking-tight uppercase block leading-none",
                    style: { "color": "#0F172A" }
                  }, [
                    createTextVNode(" CRAYON"),
                    createVNode("span", { class: "block sm:inline" }, "//CASE")
                  ])
                ]),
                createVNode("span", {
                  class: "font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block",
                  style: { "color": "var(--text-main)" }
                }, toDisplayString(unref(t)("nav.musicArtMerch")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="header-search flex-1 min-w-0 max-w-xl hidden md:block" data-v-68abdcab><form class="flex items-stretch border-[3px] shadow-[4px_4px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}" data-v-68abdcab><div class="header-search-category relative flex-shrink-0 border-r-[3px]" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}" data-v-68abdcab><select${ssrRenderAttr("aria-label", unref(t)("nav.categoryFilterAria"))} class="bg-transparent text-xs py-2.5 pl-3 pr-8 font-bold uppercase focus:outline-none cursor-pointer appearance-none max-w-[110px] lg:max-w-[165px] truncate" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-68abdcab><option value="" data-v-68abdcab${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), "") : ssrLooseEqual(unref(selectedCategory), "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("nav.allMerch"))}</option><!--[-->`);
        ssrRenderList(unref(categories), (cat) => {
          _push(`<option${ssrRenderAttr("value", String(cat.id))} data-v-68abdcab${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), String(cat.id)) : ssrLooseEqual(unref(selectedCategory), String(cat.id))) ? " selected" : ""}>${ssrInterpolate(cat.name)}</option>`);
        });
        _push(`<!--]--></select>`);
        _push(ssrRenderComponent(unref(ChevronDown), {
          class: "w-3.5 h-3.5 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2",
          style: { "color": "var(--text-main)" }
        }, null, _parent));
        _push(`</div><div class="relative flex-1 min-w-0 flex items-center" data-v-68abdcab><input${ssrRenderAttr("value", unref(searchQuery))} type="text"${ssrRenderAttr("placeholder", unref(t)("nav.searchPlaceholder"))} class="w-full min-w-0 px-3.5 py-2 text-xs font-medium focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}" data-v-68abdcab>`);
        if (unref(searchQuery)) {
          _push(`<button type="button"${ssrRenderAttr("aria-label", unref(t)("nav.clearSearch"))} class="p-1 mr-1" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-68abdcab>`);
          _push(ssrRenderComponent(unref(X), { class: "w-3.5 h-3.5" }, null, _parent));
          _push(`</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><button type="submit" class="bg-[#6C9CE6] hover:bg-[#7DD3FC] border-l-[3px] px-3 lg:px-5 py-2 transition-colors flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider cursor-pointer" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-68abdcab>`);
        _push(ssrRenderComponent(unref(Search), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
        _push(`<span class="hidden lg:inline" data-v-68abdcab>${ssrInterpolate(unref(t)("nav.find"))}</span></button></form></div><div class="flex items-center gap-2 md:gap-2.5 lg:gap-3 flex-shrink-0" data-v-68abdcab>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/orders",
          class: "hidden xl:inline-flex items-center gap-1.5 px-3 py-2 border-[3px] text-xs font-bold uppercase tracking-wider transition-colors",
          style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(PackageCheck), { class: "w-4 h-4" }, null, _parent2, _scopeId));
              _push2(`<span data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(t)("nav.orders"))}</span>`);
            } else {
              return [
                createVNode(unref(PackageCheck), { class: "w-4 h-4" }),
                createVNode("span", null, toDisplayString(unref(t)("nav.orders")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/wishlist",
          "aria-label": unref(t)("nav.wishlist"),
          class: "relative w-10 h-10 border-[3px] hidden md:flex items-center justify-center transition-colors",
          style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(Heart), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent2, _scopeId));
              if (unref(wishlistStore).totalCount > 0) {
                _push2(`<span class="absolute -top-2 -right-2 bg-[#6C9CE6] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(wishlistStore).totalCount)}</span>`);
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode(unref(Heart), { class: "w-4 h-4 stroke-[2.5]" }),
                unref(wishlistStore).totalCount > 0 ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "absolute -top-2 -right-2 bg-[#6C9CE6] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight",
                  style: { "color": "#0F172A", "border-color": "var(--border-main)" }
                }, toDisplayString(unref(wishlistStore).totalCount), 1)) : createCommentVNode("", true)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/cart",
          "aria-label": unref(t)("nav.shoppingBag"),
          class: "nb-btn-yellow relative flex items-center gap-1.5 md:gap-2 px-2 md:px-3 h-11 md:h-10 font-bold text-[11px] md:text-xs uppercase"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(ShoppingBag), { class: "hidden sm:block w-4 h-4 stroke-[2.5]" }, null, _parent2, _scopeId));
              _push2(`<span data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(t)("common.bag"))}</span><span class="font-mono px-1.5 py-0.5 text-[11px] leading-none" style="${ssrRenderStyle({ "background-color": "#0F172A", "color": "#6C9CE6" })}" data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(cartStore).totalCount)}</span>`);
            } else {
              return [
                createVNode(unref(ShoppingBag), { class: "hidden sm:block w-4 h-4 stroke-[2.5]" }),
                createVNode("span", null, toDisplayString(unref(t)("common.bag")), 1),
                createVNode("span", {
                  class: "font-mono px-1.5 py-0.5 text-[11px] leading-none",
                  style: { "background-color": "#0F172A", "color": "#6C9CE6" }
                }, toDisplayString(unref(cartStore).totalCount), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="hidden md:flex items-center gap-2" data-v-68abdcab>`);
        _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
        _push(ssrRenderComponent(_sfc_main$1$1, null, null, _parent));
        _push(`</div><button type="button" class="nb-btn-white md:hidden px-2.5 py-2 text-[11px] whitespace-nowrap" aria-controls="store-mobile-menu"${ssrRenderAttr("aria-expanded", unref(mobileMenuOpen))} data-v-68abdcab>${ssrInterpolate(unref(t)("nav.menuButton"))}</button><div class="relative hidden md:block" data-v-68abdcab><button type="button" class="flex items-center gap-2 px-2.5 h-10 border-[3px] transition-colors text-xs font-bold uppercase" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" })}" data-v-68abdcab><div class="w-6 h-6 flex items-center justify-center font-mono text-xs font-bold" style="${ssrRenderStyle({ "background-color": "#0F172A", "color": "#6C9CE6" })}" data-v-68abdcab>`);
        if (unref(authStore).isAuthenticated && ((_a = unref(authStore).user) == null ? void 0 : _a.name)) {
          _push(`<!--[-->${ssrInterpolate(unref(authStore).user.name.charAt(0).toUpperCase())}<!--]-->`);
        } else {
          _push(ssrRenderComponent(unref(User), { class: "w-3.5 h-3.5" }, null, _parent));
        }
        _push(`</div><span class="hidden lg:inline max-w-[96px] truncate" data-v-68abdcab>${ssrInterpolate(unref(authStore).isAuthenticated ? (_b = unref(authStore).user) == null ? void 0 : _b.name : unref(t)("nav.signInUpper"))}</span>`);
        _push(ssrRenderComponent(unref(ChevronDown), { class: "w-3.5 h-3.5" }, null, _parent));
        _push(`</button>`);
        if (unref(accountMenuOpen)) {
          _push(`<div class="absolute right-0 mt-2 w-60 border-[3px] z-50 text-xs" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "5px 5px 0px var(--shadow-btn)" })}" data-v-68abdcab>`);
          if (unref(authStore).isAuthenticated) {
            _push(`<!--[--><div class="px-4 py-3 bg-[#6C9CE6] border-b-[3px] border-[#0F172A]" data-v-68abdcab><p class="font-bold text-[#0F172A] truncate uppercase" data-v-68abdcab>${ssrInterpolate((_c = unref(authStore).user) == null ? void 0 : _c.name)}</p><p class="font-mono text-[11px] text-[#0F172A]/85 truncate" data-v-68abdcab>${ssrInterpolate((_d = unref(authStore).user) == null ? void 0 : _d.email)}</p></div>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/profile",
              onClick: ($event) => accountMenuOpen.value = false,
              class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#7DD3FC]/30 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(User), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                  _push2(`<span data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(t)("nav.crewProfile"))}</span>`);
                } else {
                  return [
                    createVNode(unref(User), { class: "w-4 h-4" }),
                    createVNode("span", null, toDisplayString(unref(t)("nav.crewProfile")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/orders",
              onClick: ($event) => accountMenuOpen.value = false,
              class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#7DD3FC]/30 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(Package), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                  _push2(`<span data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(t)("nav.myOrders"))}</span>`);
                } else {
                  return [
                    createVNode(unref(Package), { class: "w-4 h-4" }),
                    createVNode("span", null, toDisplayString(unref(t)("nav.myOrders")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/wishlist",
              onClick: ($event) => accountMenuOpen.value = false,
              class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#6C9CE6]/20 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(Heart), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                  _push2(`<span data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(t)("nav.savedWishlistCount", { count: unref(wishlistStore).totalCount }))}</span>`);
                } else {
                  return [
                    createVNode(unref(Heart), { class: "w-4 h-4" }),
                    createVNode("span", null, toDisplayString(unref(t)("nav.savedWishlistCount", { count: unref(wishlistStore).totalCount })), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            if (unref(authStore).isAdmin) {
              _push(ssrRenderComponent(_component_NuxtLink, {
                to: "/admin",
                onClick: ($event) => accountMenuOpen.value = false,
                class: "flex items-center gap-2.5 px-4 py-2.5 bg-[#7DD3FC]/20 hover:bg-[#7DD3FC] font-bold border-b-2 border-[#0F172A]/15 transition-colors"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(ssrRenderComponent(unref(LayoutDashboard), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                    _push2(`<span data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(t)("nav.adminPortal"))}</span>`);
                  } else {
                    return [
                      createVNode(unref(LayoutDashboard), { class: "w-4 h-4" }),
                      createVNode("span", null, toDisplayString(unref(t)("nav.adminPortal")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(`<button type="button" class="w-full flex items-center gap-2.5 px-4 py-2.5 text-left font-bold text-[#FDA4AF] hover:bg-[#FDA4AF] hover:text-[#0F172A] transition-colors" data-v-68abdcab>`);
            _push(ssrRenderComponent(unref(LogOut), { class: "w-4 h-4" }, null, _parent));
            _push(`<span data-v-68abdcab>${ssrInterpolate(unref(t)("nav.signOut"))}</span></button><!--]-->`);
          } else {
            _push(`<div class="p-3 space-y-2" data-v-68abdcab>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/login",
              onClick: ($event) => accountMenuOpen.value = false,
              class: "nb-btn-yellow w-full py-2 text-center block text-xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(unref(t)("nav.signIn"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("nav.signIn")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/register",
              onClick: ($event) => accountMenuOpen.value = false,
              class: "nb-btn-white w-full py-2 text-center block text-xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(unref(t)("nav.joinFanClub"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("nav.joinFanClub")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(`</div>`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div></div>`);
      }
      if (!unref(isBandHome)) {
        _push(`<nav${ssrRenderAttr("aria-label", unref(t)("nav.shopNavAria"))} class="border-t-2 border-[var(--border-main)]" data-v-68abdcab><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap gap-x-5 gap-y-1 py-2 font-mono text-[10px] sm:text-xs font-bold uppercase" data-v-68abdcab><!--[-->`);
        ssrRenderList(unref(shopLinks), (link) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: link.to,
            to: link.to,
            class: "inline-flex items-center min-h-9 hover:underline underline-offset-4"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(link.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(link.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div></nav>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(mobileMenuOpen)) {
        _push(`<div class="fixed inset-0 z-[70] bg-[#0F172A]/70 p-3 sm:p-6 md:hidden" data-v-68abdcab><section id="store-mobile-menu" role="dialog" aria-modal="true" aria-labelledby="store-menu-title" tabindex="-1" class="nb-card nb-modal-panel w-full p-4 space-y-5 focus:outline-none" data-v-68abdcab><div class="flex items-center justify-between gap-3 border-b-2 border-[var(--border-main)] pb-3" data-v-68abdcab><h2 id="store-menu-title" class="font-display text-base uppercase" data-v-68abdcab>${ssrInterpolate(unref(t)("nav.menuTitle"))}</h2><button type="button" class="nb-btn-white w-11 h-11 shrink-0"${ssrRenderAttr("aria-label", unref(t)("nav.closeMenu"))} data-v-68abdcab>\u2715</button></div>`);
        if (!unref(isBandHome)) {
          _push(`<form class="flex items-stretch border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}" data-v-68abdcab><input${ssrRenderAttr("value", unref(searchQuery))} type="search"${ssrRenderAttr("aria-label", unref(t)("nav.searchAria"))}${ssrRenderAttr("placeholder", unref(t)("nav.searchPlaceholderMobile"))} class="flex-1 min-w-0 min-h-11 px-3 py-2 text-sm font-medium focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}" data-v-68abdcab><button type="submit" class="shrink-0 bg-[#6C9CE6] border-l-[3px] px-4 py-2 font-bold text-xs uppercase" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-68abdcab>${ssrInterpolate(unref(t)("nav.find"))}</button></form>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<nav${ssrRenderAttr("aria-label", unref(isBandHome) ? unref(t)("nav.mobileBandNav") : unref(t)("nav.mobileStoreNav"))} class="grid gap-2 text-xs font-bold uppercase" data-v-68abdcab><!--[-->`);
        ssrRenderList(unref(isBandHome) ? unref(bandLinks) : unref(shopLinks), (link) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: link.to,
            to: link.to,
            class: "nb-btn-white flex items-center px-3 py-3",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(link.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(link.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]-->`);
        if (unref(isBandHome)) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/shop",
            class: "nb-btn-yellow flex items-center px-3 py-3",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("nav.merchShopArrow"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("nav.merchShopArrow")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (!unref(isBandHome)) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/wishlist",
            class: "nb-btn-white flex flex-wrap items-center justify-between gap-2 px-3 py-3",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(t)("nav.savedWishlist"))}</span><span class="font-mono" data-v-68abdcab${_scopeId}>${ssrInterpolate(unref(wishlistStore).totalCount)}</span>`);
              } else {
                return [
                  createVNode("span", null, toDisplayString(unref(t)("nav.savedWishlist")), 1),
                  createVNode("span", { class: "font-mono" }, toDisplayString(unref(wishlistStore).totalCount), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        if (!unref(isBandHome)) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/orders",
            class: "nb-btn-white flex items-center px-3 py-3",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("nav.myOrders"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("nav.myOrders")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</nav><div class="border-t-2 border-[var(--border-main)] pt-4 space-y-3" data-v-68abdcab><div class="grid grid-cols-2 gap-3" data-v-68abdcab>`);
        _push(ssrRenderComponent(_sfc_main$1$1, { class: "w-full" }, null, _parent));
        _push(ssrRenderComponent(_sfc_main$1, { class: "w-full" }, null, _parent));
        _push(`</div>`);
        if (!unref(isBandHome) && unref(authStore).isAuthenticated) {
          _push(`<!--[--><p class="font-mono text-xs break-words" data-v-68abdcab>${ssrInterpolate((_e = unref(authStore).user) == null ? void 0 : _e.name)}</p>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/profile",
            class: "nb-btn-white flex items-center gap-2 px-3 py-3 text-xs",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(User), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                _push2(`${ssrInterpolate(unref(t)("nav.profile"))}`);
              } else {
                return [
                  createVNode(unref(User), { class: "w-4 h-4" }),
                  createTextVNode(toDisplayString(unref(t)("nav.profile")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          if (unref(authStore).isAdmin) {
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/admin",
              class: "nb-btn-cyan flex items-center px-3 py-3 text-xs",
              onClick: unref(closeMobileMenu)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(unref(t)("nav.adminPortal"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("nav.adminPortal")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`<button type="button" class="nb-btn-white flex items-center justify-center gap-2 w-full px-3 py-3 text-xs !text-[#FDA4AF] hover:!bg-[#FDA4AF] hover:!text-[#0F172A]" data-v-68abdcab>`);
          _push(ssrRenderComponent(unref(LogOut), { class: "w-4 h-4" }, null, _parent));
          _push(`${ssrInterpolate(unref(t)("nav.signOut"))}</button><!--]-->`);
        } else if (!unref(isBandHome)) {
          _push(`<div class="grid grid-cols-1 sm:grid-cols-2 gap-3" data-v-68abdcab>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/login",
            class: "nb-btn-yellow flex items-center justify-center px-3 py-3 text-xs",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("nav.login"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("nav.login")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/register",
            class: "nb-btn-white flex items-center justify-center px-3 py-3 text-xs",
            onClick: unref(closeMobileMenu)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)("nav.joinFanClub"))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)("nav.joinFanClub")), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></section></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TheHeader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-68abdcab"]]);

export { __nuxt_component_0 as _ };
//# sourceMappingURL=TheHeader-C8V7OYJY.mjs.map
