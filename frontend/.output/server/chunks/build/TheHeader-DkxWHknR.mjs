import { _ as __nuxt_component_0$1 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, computed, watch, ref, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { ChevronDown, X, Search, PackageCheck, Heart, ShoppingBag, User, Package, LayoutDashboard, LogOut, Sun, Moon } from 'lucide-vue-next';
import { u as useAuthStore, a as useCartStore, c as useApi, e as useRoute, d as useTheme } from './server.mjs';
import { u as useWishlistStore } from './wishlist-ByMbK-PG.mjs';
import { u as useMobileDrawer } from './useMobileDrawer-BrXrsuZp.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ThemeToggle",
  __ssrInlineRender: true,
  setup(__props) {
    const { isDark } = useTheme();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        "aria-label": unref(isDark) ? "Switch to Light Mode" : "Switch to Dark Mode",
        title: unref(isDark) ? "Switch to Light Mode" : "Switch to Dark Mode",
        class: "nb-btn-white h-10 px-2.5 sm:px-3 flex items-center justify-center gap-1.5 font-mono text-[11px] font-bold whitespace-nowrap"
      }, _attrs))}>`);
      if (unref(isDark)) {
        _push(ssrRenderComponent(unref(Sun), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      } else {
        _push(ssrRenderComponent(unref(Moon), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
      }
      _push(`<span class="hidden sm:inline">${ssrInterpolate(unref(isDark) ? "LIGHT" : "DARK")}</span></button>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ThemeToggle.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "TheHeader",
  __ssrInlineRender: true,
  setup(__props) {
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
    const bandLinks = [
      { label: "Music", to: "/#music" },
      { label: "Story", to: "/#story" },
      { label: "Tour", to: "/#tour" }
    ];
    const shopLinks = [
      { label: "Band Home", to: "/" },
      { label: "Shop Home", to: "/shop" },
      { label: "All Catalog", to: "/products" }
    ];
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
      }, _attrs))} data-v-0819408b>`);
      if (!unref(isBandHome)) {
        _push(`<div class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] border-[#0F172A] overflow-hidden py-1.5" data-v-0819408b><div class="animate-marquee items-center gap-10 text-[11px] font-mono font-bold uppercase tracking-widest whitespace-nowrap" data-v-0819408b><span data-v-0819408b>\u2605 CRAYON CASE // OFFICIAL MERCH ARCHIVE \u2605 LIMITED PHYSICAL &amp; APPAREL DROP VOL. 01 \u2605 MUSIC / ART / INDEPENDENT SPIRIT \u2605</span><span data-v-0819408b>\u2605 CRAYON CASE // OFFICIAL MERCH ARCHIVE \u2605 LIMITED PHYSICAL &amp; APPAREL DROP VOL. 01 \u2605 MUSIC / ART / INDEPENDENT SPIRIT \u2605</span></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(isBandHome)) {
        _push(`<div class="py-3" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)" })}" data-v-0819408b><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3" data-v-0819408b>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          "aria-label": "Crayon Case band home",
          class: "nb-btn-yellow px-2.5 py-2 font-display text-base sm:text-xl leading-none shrink-0"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`CRAYON<span class="block sm:inline" data-v-0819408b${_scopeId}>//CASE</span>`);
            } else {
              return [
                createTextVNode("CRAYON"),
                createVNode("span", { class: "block sm:inline" }, "//CASE")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="flex items-center gap-2 sm:gap-5" data-v-0819408b><nav aria-label="Band navigation" class="hidden md:flex items-center gap-5 lg:gap-8 font-mono text-xs font-bold uppercase" data-v-0819408b><!--[-->`);
        ssrRenderList(bandLinks, (link) => {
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
              _push2(`MERCH SHOP \u2192`);
            } else {
              return [
                createTextVNode("MERCH SHOP \u2192")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</nav>`);
        _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
        _push(`<button type="button" class="nb-btn-white md:hidden px-2.5 min-h-11 text-[11px]" aria-controls="store-mobile-menu"${ssrRenderAttr("aria-expanded", unref(mobileMenuOpen))} data-v-0819408b>\u2630 MENU</button></div></div></div>`);
      } else {
        _push(`<div class="py-3" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)" })}" data-v-0819408b><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-2 md:gap-4" data-v-0819408b>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/",
          class: "flex items-center gap-3 flex-shrink-0 group"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="px-2 py-1.5 sm:px-2.5 bg-[#6C9CE6] border-2 md:border-[3px] group-hover:bg-[#6C9CE6] transition-colors" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "box-shadow": "var(--button-shadow-size) var(--button-shadow-size) 0 var(--shadow-btn)" })}" data-v-0819408b${_scopeId}><span class="font-display text-base sm:text-xl tracking-tight uppercase block leading-none" style="${ssrRenderStyle({ "color": "#0F172A" })}" data-v-0819408b${_scopeId}> CRAYON<span class="block sm:inline" data-v-0819408b${_scopeId}>//CASE</span></span></div><span class="font-mono text-[10px] uppercase tracking-widest font-bold hidden xl:block" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-0819408b${_scopeId}> MUSIC / ART / MERCH </span>`);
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
                }, " MUSIC / ART / MERCH ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="header-search flex-1 min-w-0 max-w-xl hidden md:block" data-v-0819408b><form class="flex items-stretch border-[3px] shadow-[4px_4px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}" data-v-0819408b><div class="header-search-category relative flex-shrink-0 border-r-[3px]" style="${ssrRenderStyle({ "background-color": "var(--bg-muted)", "border-color": "var(--border-main)" })}" data-v-0819408b><select aria-label="Filter kategori merch" class="bg-transparent text-xs py-2.5 pl-3 pr-8 font-bold uppercase focus:outline-none cursor-pointer appearance-none max-w-[110px] lg:max-w-[165px] truncate" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-0819408b><option value="" data-v-0819408b${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), "") : ssrLooseEqual(unref(selectedCategory), "")) ? " selected" : ""}>ALL MERCH</option><!--[-->`);
        ssrRenderList(unref(categories), (cat) => {
          _push(`<option${ssrRenderAttr("value", String(cat.id))} data-v-0819408b${ssrIncludeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), String(cat.id)) : ssrLooseEqual(unref(selectedCategory), String(cat.id))) ? " selected" : ""}>${ssrInterpolate(cat.name)}</option>`);
        });
        _push(`<!--]--></select>`);
        _push(ssrRenderComponent(unref(ChevronDown), {
          class: "w-3.5 h-3.5 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2",
          style: { "color": "var(--text-main)" }
        }, null, _parent));
        _push(`</div><div class="relative flex-1 min-w-0 flex items-center" data-v-0819408b><input${ssrRenderAttr("value", unref(searchQuery))} type="text" placeholder="Search tees, cassette, CD, postcards..." class="w-full min-w-0 px-3.5 py-2 text-xs font-medium focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}" data-v-0819408b>`);
        if (unref(searchQuery)) {
          _push(`<button type="button" aria-label="Clear search" class="p-1 mr-1" style="${ssrRenderStyle({ "color": "var(--text-main)" })}" data-v-0819408b>`);
          _push(ssrRenderComponent(unref(X), { class: "w-3.5 h-3.5" }, null, _parent));
          _push(`</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><button type="submit" class="bg-[#6C9CE6] hover:bg-[#7DD3FC] border-l-[3px] px-3 lg:px-5 py-2 transition-colors flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider cursor-pointer" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-0819408b>`);
        _push(ssrRenderComponent(unref(Search), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent));
        _push(`<span class="hidden lg:inline" data-v-0819408b>FIND</span></button></form></div><div class="flex items-center gap-2 md:gap-2.5 lg:gap-3 flex-shrink-0" data-v-0819408b>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/orders",
          class: "hidden xl:inline-flex items-center gap-1.5 px-3 py-2 border-[3px] text-xs font-bold uppercase tracking-wider transition-colors",
          style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(PackageCheck), { class: "w-4 h-4" }, null, _parent2, _scopeId));
              _push2(`<span data-v-0819408b${_scopeId}>Orders</span>`);
            } else {
              return [
                createVNode(unref(PackageCheck), { class: "w-4 h-4" }),
                createVNode("span", null, "Orders")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/wishlist",
          "aria-label": "Wishlist",
          class: "relative w-10 h-10 border-[3px] hidden md:flex items-center justify-center transition-colors",
          style: { "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" }
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(Heart), { class: "w-4 h-4 stroke-[2.5]" }, null, _parent2, _scopeId));
              if (unref(wishlistStore).totalCount > 0) {
                _push2(`<span class="absolute -top-2 -right-2 bg-[#6C9CE6] border-2 font-mono text-[10px] font-bold px-1.5 leading-tight" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-0819408b${_scopeId}>${ssrInterpolate(unref(wishlistStore).totalCount)}</span>`);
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
          "aria-label": "Shopping Bag",
          class: "nb-btn-yellow relative flex items-center gap-1.5 md:gap-2 px-2 md:px-3 h-11 md:h-10 font-bold text-[11px] md:text-xs uppercase"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(ShoppingBag), { class: "hidden sm:block w-4 h-4 stroke-[2.5]" }, null, _parent2, _scopeId));
              _push2(`<span data-v-0819408b${_scopeId}>BAG</span><span class="font-mono px-1.5 py-0.5 text-[11px] leading-none" style="${ssrRenderStyle({ "background-color": "#0F172A", "color": "#6C9CE6" })}" data-v-0819408b${_scopeId}>${ssrInterpolate(unref(cartStore).totalCount)}</span>`);
            } else {
              return [
                createVNode(unref(ShoppingBag), { class: "hidden sm:block w-4 h-4 stroke-[2.5]" }),
                createVNode("span", null, "BAG"),
                createVNode("span", {
                  class: "font-mono px-1.5 py-0.5 text-[11px] leading-none",
                  style: { "background-color": "#0F172A", "color": "#6C9CE6" }
                }, toDisplayString(unref(cartStore).totalCount), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="hidden md:block" data-v-0819408b>`);
        _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
        _push(`</div><button type="button" class="nb-btn-white md:hidden px-2.5 py-2 text-[11px] whitespace-nowrap" aria-controls="store-mobile-menu"${ssrRenderAttr("aria-expanded", unref(mobileMenuOpen))} data-v-0819408b> \u2630 MENU </button><div class="relative hidden md:block" data-v-0819408b><button type="button" class="flex items-center gap-2 px-2.5 h-10 border-[3px] transition-colors text-xs font-bold uppercase" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "3px 3px 0px var(--shadow-btn)" })}" data-v-0819408b><div class="w-6 h-6 flex items-center justify-center font-mono text-xs font-bold" style="${ssrRenderStyle({ "background-color": "#0F172A", "color": "#6C9CE6" })}" data-v-0819408b>`);
        if (unref(authStore).isAuthenticated && ((_a = unref(authStore).user) == null ? void 0 : _a.name)) {
          _push(`<!--[-->${ssrInterpolate(unref(authStore).user.name.charAt(0).toUpperCase())}<!--]-->`);
        } else {
          _push(ssrRenderComponent(unref(User), { class: "w-3.5 h-3.5" }, null, _parent));
        }
        _push(`</div><span class="hidden lg:inline max-w-[96px] truncate" data-v-0819408b>${ssrInterpolate(unref(authStore).isAuthenticated ? (_b = unref(authStore).user) == null ? void 0 : _b.name : "SIGN IN")}</span>`);
        _push(ssrRenderComponent(unref(ChevronDown), { class: "w-3.5 h-3.5" }, null, _parent));
        _push(`</button>`);
        if (unref(accountMenuOpen)) {
          _push(`<div class="absolute right-0 mt-2 w-60 border-[3px] z-50 text-xs" style="${ssrRenderStyle({ "background-color": "var(--bg-surface)", "color": "var(--text-main)", "border-color": "var(--border-main)", "box-shadow": "5px 5px 0px var(--shadow-btn)" })}" data-v-0819408b>`);
          if (unref(authStore).isAuthenticated) {
            _push(`<!--[--><div class="px-4 py-3 bg-[#6C9CE6] border-b-[3px] border-[#0F172A]" data-v-0819408b><p class="font-bold text-[#0F172A] truncate uppercase" data-v-0819408b>${ssrInterpolate((_c = unref(authStore).user) == null ? void 0 : _c.name)}</p><p class="font-mono text-[11px] text-[#0F172A]/85 truncate" data-v-0819408b>${ssrInterpolate((_d = unref(authStore).user) == null ? void 0 : _d.email)}</p></div>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/profile",
              onClick: ($event) => accountMenuOpen.value = false,
              class: "flex items-center gap-2.5 px-4 py-2.5 hover:bg-[#7DD3FC]/30 font-bold border-b-2 border-[#0F172A]/15 transition-colors"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(User), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                  _push2(`<span data-v-0819408b${_scopeId}>Crew Profile</span>`);
                } else {
                  return [
                    createVNode(unref(User), { class: "w-4 h-4" }),
                    createVNode("span", null, "Crew Profile")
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
                  _push2(`<span data-v-0819408b${_scopeId}>My Orders &amp; Tracking</span>`);
                } else {
                  return [
                    createVNode(unref(Package), { class: "w-4 h-4" }),
                    createVNode("span", null, "My Orders & Tracking")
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
                  _push2(`<span data-v-0819408b${_scopeId}>Saved Wishlist (${ssrInterpolate(unref(wishlistStore).totalCount)})</span>`);
                } else {
                  return [
                    createVNode(unref(Heart), { class: "w-4 h-4" }),
                    createVNode("span", null, "Saved Wishlist (" + toDisplayString(unref(wishlistStore).totalCount) + ")", 1)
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
                    _push2(`<span data-v-0819408b${_scopeId}>Crayon Case Admin Portal</span>`);
                  } else {
                    return [
                      createVNode(unref(LayoutDashboard), { class: "w-4 h-4" }),
                      createVNode("span", null, "Crayon Case Admin Portal")
                    ];
                  }
                }),
                _: 1
              }, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(`<button type="button" class="w-full flex items-center gap-2.5 px-4 py-2.5 text-left font-bold text-[#FDA4AF] hover:bg-[#FDA4AF] hover:text-[#0F172A] transition-colors" data-v-0819408b>`);
            _push(ssrRenderComponent(unref(LogOut), { class: "w-4 h-4" }, null, _parent));
            _push(`<span data-v-0819408b>Sign Out</span></button><!--]-->`);
          } else {
            _push(`<div class="p-3 space-y-2" data-v-0819408b>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/login",
              onClick: ($event) => accountMenuOpen.value = false,
              class: "nb-btn-yellow w-full py-2 text-center block text-xs"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(` Sign In `);
                } else {
                  return [
                    createTextVNode(" Sign In ")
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
                  _push2(` Join Fan Club `);
                } else {
                  return [
                    createTextVNode(" Join Fan Club ")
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
        _push(`<nav aria-label="Main navigation" class="border-t-2 border-[var(--border-main)]" data-v-0819408b><div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap gap-x-5 gap-y-1 py-2 font-mono text-[10px] sm:text-xs font-bold uppercase" data-v-0819408b><!--[-->`);
        ssrRenderList(shopLinks, (link) => {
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
        _push(`<div class="fixed inset-0 z-[70] bg-[#0F172A]/70 p-3 sm:p-6 md:hidden" data-v-0819408b><section id="store-mobile-menu" role="dialog" aria-modal="true" aria-labelledby="store-menu-title" tabindex="-1" class="nb-card nb-modal-panel w-full p-4 space-y-5 focus:outline-none" data-v-0819408b><div class="flex items-center justify-between gap-3 border-b-2 border-[var(--border-main)] pb-3" data-v-0819408b><h2 id="store-menu-title" class="font-display text-base uppercase" data-v-0819408b>CRAYON CASE // MENU</h2><button type="button" class="nb-btn-white w-11 h-11 shrink-0" aria-label="Close menu" data-v-0819408b>\u2715</button></div>`);
        if (!unref(isBandHome)) {
          _push(`<form class="flex items-stretch border-[3px] shadow-[3px_3px_0px_var(--shadow-btn)]" style="${ssrRenderStyle({ "border-color": "var(--border-main)", "background-color": "var(--bg-surface)" })}" data-v-0819408b><input${ssrRenderAttr("value", unref(searchQuery))} type="search" aria-label="Search Crayon Case merch" placeholder="Search Crayon Case merch..." class="flex-1 min-w-0 min-h-11 px-3 py-2 text-sm font-medium focus:outline-none" style="${ssrRenderStyle({ "color": "var(--text-main)", "background-color": "var(--bg-surface)" })}" data-v-0819408b><button type="submit" class="shrink-0 bg-[#6C9CE6] border-l-[3px] px-4 py-2 font-bold text-xs uppercase" style="${ssrRenderStyle({ "color": "#0F172A", "border-color": "var(--border-main)" })}" data-v-0819408b> FIND </button></form>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<nav${ssrRenderAttr("aria-label", unref(isBandHome) ? "Mobile band navigation" : "Mobile store navigation")} class="grid gap-2 text-xs font-bold uppercase" data-v-0819408b><!--[-->`);
        ssrRenderList(unref(isBandHome) ? bandLinks : shopLinks, (link) => {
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
                _push2(`MERCH SHOP \u2192`);
              } else {
                return [
                  createTextVNode("MERCH SHOP \u2192")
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
                _push2(`<span data-v-0819408b${_scopeId}>Saved Wishlist</span><span class="font-mono" data-v-0819408b${_scopeId}>${ssrInterpolate(unref(wishlistStore).totalCount)}</span>`);
              } else {
                return [
                  createVNode("span", null, "Saved Wishlist"),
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
                _push2(`My Orders &amp; Tracking`);
              } else {
                return [
                  createTextVNode("My Orders & Tracking")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</nav>`);
        if (!unref(isBandHome)) {
          _push(`<div class="border-t-2 border-[var(--border-main)] pt-4 space-y-3" data-v-0819408b>`);
          _push(ssrRenderComponent(_sfc_main$1, { class: "w-full" }, null, _parent));
          if (unref(authStore).isAuthenticated) {
            _push(`<!--[--><p class="font-mono text-xs break-words" data-v-0819408b>${ssrInterpolate((_e = unref(authStore).user) == null ? void 0 : _e.name)}</p>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/profile",
              class: "nb-btn-white flex items-center gap-2 px-3 py-3 text-xs",
              onClick: unref(closeMobileMenu)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(unref(User), { class: "w-4 h-4" }, null, _parent2, _scopeId));
                  _push2(`Profile`);
                } else {
                  return [
                    createVNode(unref(User), { class: "w-4 h-4" }),
                    createTextVNode("Profile")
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
                    _push2(`Crayon Case Admin Portal`);
                  } else {
                    return [
                      createTextVNode("Crayon Case Admin Portal")
                    ];
                  }
                }),
                _: 1
              }, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(`<button type="button" class="nb-btn-white flex items-center justify-center gap-2 w-full px-3 py-3 text-xs !text-[#FDA4AF] hover:!bg-[#FDA4AF] hover:!text-[#0F172A]" data-v-0819408b>`);
            _push(ssrRenderComponent(unref(LogOut), { class: "w-4 h-4" }, null, _parent));
            _push(`Sign Out</button><!--]-->`);
          } else {
            _push(`<div class="grid grid-cols-1 sm:grid-cols-2 gap-3" data-v-0819408b>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/login",
              class: "nb-btn-yellow flex items-center justify-center px-3 py-3 text-xs",
              onClick: unref(closeMobileMenu)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`Login`);
                } else {
                  return [
                    createTextVNode("Login")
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
                  _push2(`Join Fan Club`);
                } else {
                  return [
                    createTextVNode("Join Fan Club")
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
        _push(`</section></div>`);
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
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0819408b"]]);

export { __nuxt_component_0 as _ };
//# sourceMappingURL=TheHeader-DkxWHknR.mjs.map
