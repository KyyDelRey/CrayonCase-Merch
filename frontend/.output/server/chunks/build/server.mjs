import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { ref, computed, hasInjectionContext, getCurrentInstance, inject, toRef, isRef, getCurrentScope, defineComponent, createElementBlock, shallowRef, provide, cloneVNode, h, defineAsyncComponent, unref, shallowReactive, useSSRContext, createApp, isVNode, createCommentVNode, mergeProps, withCtx, createVNode, onErrorCaptured, onServerPrefetch, resolveDynamicComponent, reactive, effectScope, Suspense, nextTick, Fragment, isReadonly, toRaw, isShallow, isReactive } from 'vue';
import { l as klona, p as parseURL, e as encodePath, m as decodePath, n as hasProtocol, o as isScriptProtocol, q as joinURL, w as withQuery, r as parse, v as getRequestHeader, d as destr, x as isEqual, y as sanitizeStatusCode, z as setCookie, A as getCookie, B as deleteCookie, C as getContext, $ as $fetch$1, D as defu, E as createHooks, f as createError$1, F as executeAsync } from '../_/nitro.mjs';
import { u as useHead$1, h as headSymbol, b as baseURL } from '../routes/renderer.mjs';
import { defineStore, createPinia, setActivePinia, shouldHydrate } from 'pinia';
import { useRoute as useRoute$1, RouterView, START_LOCATION, createMemoryHistory, createRouter } from 'vue-router';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderSuspense, ssrRenderVNode } from 'vue/server-renderer';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';

if (!globalThis.$fetch) {
  globalThis.$fetch = $fetch$1.create({
    baseURL: baseURL()
  });
}
if (!("global" in globalThis)) {
  globalThis.global = globalThis;
}
const appLayoutTransition = false;
const nuxtLinkDefaults = { "componentName": "NuxtLink" };
const appId = "nuxt-app";
function getNuxtAppCtx(id2 = appId) {
  return getContext(id2, {
    asyncContext: false
  });
}
const NuxtPluginIndicator = "__nuxt_plugin";
function createNuxtApp(options) {
  let hydratingCount = 0;
  const nuxtApp = {
    _id: options.id || appId || "nuxt-app",
    _scope: effectScope(),
    provide: void 0,
    globalName: "nuxt",
    versions: {
      get nuxt() {
        return "3.21.11";
      },
      get vue() {
        return nuxtApp.vueApp.version;
      }
    },
    payload: shallowReactive({
      ...options.ssrContext?.payload || {},
      data: shallowReactive({}),
      state: reactive({}),
      once: /* @__PURE__ */ new Set(),
      _errors: shallowReactive({})
    }),
    static: {
      data: {}
    },
    runWithContext(fn) {
      if (nuxtApp._scope.active && !getCurrentScope()) {
        return nuxtApp._scope.run(() => callWithNuxt(nuxtApp, fn));
      }
      return callWithNuxt(nuxtApp, fn);
    },
    isHydrating: false,
    deferHydration() {
      if (!nuxtApp.isHydrating) {
        return () => {
        };
      }
      hydratingCount++;
      let called = false;
      return () => {
        if (called) {
          return;
        }
        called = true;
        hydratingCount--;
        if (hydratingCount === 0) {
          nuxtApp.isHydrating = false;
          return nuxtApp.callHook("app:suspense:resolve");
        }
      };
    },
    _asyncDataPromises: {},
    _asyncData: shallowReactive({}),
    _payloadRevivers: {},
    ...options
  };
  {
    nuxtApp.payload.serverRendered = true;
  }
  if (nuxtApp.ssrContext) {
    nuxtApp.payload.path = nuxtApp.ssrContext.url;
    nuxtApp.ssrContext.nuxt = nuxtApp;
    nuxtApp.ssrContext.payload = nuxtApp.payload;
    nuxtApp.ssrContext.config = {
      public: nuxtApp.ssrContext.runtimeConfig.public,
      app: nuxtApp.ssrContext.runtimeConfig.app
    };
  }
  nuxtApp.hooks = createHooks();
  nuxtApp.hook = nuxtApp.hooks.hook;
  {
    const contextCaller = async function(hooks, args) {
      for (const hook of hooks) {
        await nuxtApp.runWithContext(() => hook(...args));
      }
    };
    nuxtApp.hooks.callHook = (name, ...args) => nuxtApp.hooks.callHookWith(contextCaller, name, ...args);
  }
  nuxtApp.callHook = nuxtApp.hooks.callHook;
  nuxtApp.provide = (name, value) => {
    const $name = "$" + name;
    defineGetter(nuxtApp, $name, value);
    defineGetter(nuxtApp.vueApp.config.globalProperties, $name, value);
  };
  defineGetter(nuxtApp.vueApp, "$nuxt", nuxtApp);
  defineGetter(nuxtApp.vueApp.config.globalProperties, "$nuxt", nuxtApp);
  const runtimeConfig = options.ssrContext.runtimeConfig;
  nuxtApp.provide("config", runtimeConfig);
  return nuxtApp;
}
function registerPluginHooks(nuxtApp, plugin2) {
  if (plugin2.hooks) {
    nuxtApp.hooks.addHooks(plugin2.hooks);
  }
}
async function applyPlugin(nuxtApp, plugin2) {
  if (typeof plugin2 === "function") {
    const { provide: provide2 } = await nuxtApp.runWithContext(() => plugin2(nuxtApp)) || {};
    if (provide2 && typeof provide2 === "object") {
      for (const key in provide2) {
        nuxtApp.provide(key, provide2[key]);
      }
    }
  }
}
async function applyPlugins(nuxtApp, plugins2) {
  const resolvedPlugins = /* @__PURE__ */ new Set();
  const unresolvedPlugins = [];
  const parallels = [];
  let error = void 0;
  let promiseDepth = 0;
  async function executePlugin(plugin2) {
    const unresolvedPluginsForThisPlugin = plugin2.dependsOn?.filter((name) => plugins2.some((p) => p._name === name) && !resolvedPlugins.has(name)) ?? [];
    if (unresolvedPluginsForThisPlugin.length > 0) {
      unresolvedPlugins.push([new Set(unresolvedPluginsForThisPlugin), plugin2]);
    } else {
      const promise = applyPlugin(nuxtApp, plugin2).then(async () => {
        if (plugin2._name) {
          resolvedPlugins.add(plugin2._name);
          await Promise.all(unresolvedPlugins.map(async ([dependsOn, unexecutedPlugin]) => {
            if (dependsOn.has(plugin2._name)) {
              dependsOn.delete(plugin2._name);
              if (dependsOn.size === 0) {
                promiseDepth++;
                await executePlugin(unexecutedPlugin);
              }
            }
          }));
        }
      }).catch((e) => {
        if (!plugin2.parallel && !nuxtApp.payload.error) {
          throw e;
        }
        error ||= e;
      });
      if (plugin2.parallel) {
        parallels.push(promise);
      } else {
        await promise;
      }
    }
  }
  for (const plugin2 of plugins2) {
    if (nuxtApp.ssrContext?.islandContext && plugin2.env?.islands === false) {
      continue;
    }
    registerPluginHooks(nuxtApp, plugin2);
  }
  for (const plugin2 of plugins2) {
    if (nuxtApp.ssrContext?.islandContext && plugin2.env?.islands === false) {
      continue;
    }
    await executePlugin(plugin2);
  }
  await Promise.all(parallels);
  if (promiseDepth) {
    for (let i = 0; i < promiseDepth; i++) {
      await Promise.all(parallels);
    }
  }
  if (error) {
    throw nuxtApp.payload.error || error;
  }
}
// @__NO_SIDE_EFFECTS__
function defineNuxtPlugin(plugin2) {
  if (typeof plugin2 === "function") {
    return plugin2;
  }
  const _name = plugin2._name || plugin2.name;
  delete plugin2.name;
  return Object.assign(plugin2.setup || (() => {
  }), plugin2, { [NuxtPluginIndicator]: true, _name });
}
const definePayloadPlugin = defineNuxtPlugin;
function callWithNuxt(nuxt, setup, args) {
  const fn = () => setup();
  const nuxtAppCtx = getNuxtAppCtx(nuxt._id);
  {
    return nuxt.vueApp.runWithContext(() => nuxtAppCtx.callAsync(nuxt, fn));
  }
}
function tryUseNuxtApp(id2) {
  let nuxtAppInstance;
  if (hasInjectionContext()) {
    nuxtAppInstance = getCurrentInstance()?.appContext.app.$nuxt;
  }
  nuxtAppInstance ||= getNuxtAppCtx(id2).tryUse();
  return nuxtAppInstance || null;
}
function useNuxtApp(id2) {
  const nuxtAppInstance = tryUseNuxtApp(id2);
  if (!nuxtAppInstance) {
    {
      throw new Error("[nuxt] instance unavailable");
    }
  }
  return nuxtAppInstance;
}
// @__NO_SIDE_EFFECTS__
function useRuntimeConfig(_event) {
  return useNuxtApp().$config;
}
function defineGetter(obj, key, val) {
  Object.defineProperty(obj, key, { get: () => val });
}
const LayoutMetaSymbol = /* @__PURE__ */ Symbol("layout-meta");
const PageRouteSymbol = /* @__PURE__ */ Symbol("route");
globalThis._importMeta_.url.replace(/\/app\/.*$/, "/");
const useRouter = () => {
  return useNuxtApp()?.$router;
};
function isScopeWithinInstance(instance) {
  const instanceScope = instance.scope;
  let scope = getCurrentScope();
  while (scope) {
    if (scope === instanceScope) {
      return true;
    }
    scope = scope.parent;
  }
  return false;
}
const useRoute = () => {
  if (hasInjectionContext()) {
    const instance = getCurrentInstance();
    if (!instance || isScopeWithinInstance(instance)) {
      return inject(PageRouteSymbol, useNuxtApp()._route);
    }
  }
  return useNuxtApp()._route;
};
// @__NO_SIDE_EFFECTS__
function defineNuxtRouteMiddleware(middleware) {
  return middleware;
}
const isProcessingMiddleware = () => {
  try {
    if (useNuxtApp()._processingMiddleware) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
};
const HTML_ATTR_UNSAFE_RE = /[&"'<>]/g;
const HTML_ATTR_ENCODE_MAP = {
  "&": "%26",
  '"': "%22",
  "'": "%27",
  "<": "%3C",
  ">": "%3E"
};
function encodeForHtmlAttr(value) {
  return value.replace(HTML_ATTR_UNSAFE_RE, (c) => HTML_ATTR_ENCODE_MAP[c]);
}
const navigateTo = (to, options) => {
  to ||= "/";
  const toPath = typeof to === "string" ? to : "path" in to ? resolveRouteObject(to) : useRouter().resolve(to).href;
  const isExternalHost = hasProtocol(toPath, { acceptRelative: true });
  const isExternal = options?.external || isExternalHost;
  if (isExternal) {
    if (!options?.external) {
      throw new Error("Navigating to an external URL is not allowed by default. Use `navigateTo(url, { external: true })`.");
    }
    const { protocol } = new URL(toPath, "http://localhost");
    if (protocol && isScriptProtocol(protocol)) {
      throw new Error(`Cannot navigate to a URL with '${protocol}' protocol.`);
    }
  }
  const inMiddleware = isProcessingMiddleware();
  const router = useRouter();
  const nuxtApp = useNuxtApp();
  {
    if (nuxtApp.ssrContext) {
      const fullPath = typeof to === "string" || isExternal ? toPath : router.resolve(to).fullPath || "/";
      const location2 = isExternal ? toPath : joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, fullPath);
      const redirect = async function(response) {
        await nuxtApp.callHook("app:redirected");
        const encodedHeader = encodeURL(location2, isExternalHost);
        const encodedLoc = encodeForHtmlAttr(encodedHeader);
        nuxtApp.ssrContext["~renderResponse"] = {
          statusCode: sanitizeStatusCode(options?.redirectCode || 302, 302),
          body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`,
          headers: { location: encodedHeader }
        };
        return response;
      };
      if (!isExternal && inMiddleware) {
        router.afterEach((final) => final.fullPath === fullPath ? redirect(false) : void 0);
        return to;
      }
      return redirect(!inMiddleware ? void 0 : (
        /* abort route navigation */
        false
      ));
    }
  }
  if (isExternal) {
    nuxtApp._scope.stop();
    if (options?.replace) {
      (void 0).replace(toPath);
    } else {
      (void 0).href = toPath;
    }
    if (inMiddleware) {
      if (!nuxtApp.isHydrating) {
        return false;
      }
      return new Promise(() => {
      });
    }
    return Promise.resolve();
  }
  const encodedTo = typeof to === "string" ? encodeRoutePath(to) : to;
  return options?.replace ? router.replace(encodedTo) : router.push(encodedTo);
};
function resolveRouteObject(to) {
  return withQuery(to.path || "", to.query || {}) + (to.hash || "");
}
function encodeURL(location2, isExternalHost = false) {
  const url = new URL(location2, "http://localhost");
  if (!isExternalHost) {
    const pathname = url.pathname.replace(/^\/{2,}/, "/");
    return pathname + url.search + url.hash;
  }
  if (location2.startsWith("//")) {
    return url.toString().replace(url.protocol, "");
  }
  return url.toString();
}
function encodeRoutePath(url) {
  const parsed = parseURL(url);
  return encodePath(decodePath(parsed.pathname)) + parsed.search + parsed.hash;
}
const NUXT_ERROR_SIGNATURE = "__nuxt_error";
const useError = /* @__NO_SIDE_EFFECTS__ */ () => toRef(useNuxtApp().payload, "error");
const showError = (error) => {
  const nuxtError = createError(error);
  try {
    const error2 = /* @__PURE__ */ useError();
    if (false) ;
    error2.value ||= nuxtError;
  } catch {
    throw nuxtError;
  }
  return nuxtError;
};
const isNuxtError = (error) => !!error && typeof error === "object" && NUXT_ERROR_SIGNATURE in error;
const createError = (error) => {
  if (typeof error !== "string" && error.statusText) {
    error.message ??= error.statusText;
  }
  const nuxtError = createError$1(error);
  Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
    value: true,
    configurable: false,
    writable: false
  });
  Object.defineProperty(nuxtError, "status", {
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    get: () => nuxtError.statusCode,
    configurable: true
  });
  Object.defineProperty(nuxtError, "statusText", {
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    get: () => nuxtError.statusMessage,
    configurable: true
  });
  return nuxtError;
};
function injectHead(nuxtApp) {
  const nuxt = nuxtApp || tryUseNuxtApp();
  return nuxt?.ssrContext?.head || nuxt?.runWithContext(() => {
    if (hasInjectionContext()) {
      return inject(headSymbol);
    }
  });
}
function useHead(input, options = {}) {
  const head = injectHead(options.nuxt);
  if (head) {
    return useHead$1(input, { head, ...options });
  }
}
const _wrapInTransition = (props, children) => {
  return { default: () => children.default?.() };
};
const ROUTE_KEY_PARENTHESES_RE$1 = /(:\w+)\([^)]+\)/g;
const ROUTE_KEY_SYMBOLS_RE$1 = /(:\w+)[?+*]/g;
const ROUTE_KEY_NORMAL_RE$1 = /:\w+/g;
function generateRouteKey$1(route) {
  const source = route?.meta.key ?? route.path.replace(ROUTE_KEY_PARENTHESES_RE$1, "$1").replace(ROUTE_KEY_SYMBOLS_RE$1, "$1").replace(ROUTE_KEY_NORMAL_RE$1, (r) => route.params[r.slice(1)]?.toString() || "");
  return typeof source === "function" ? source(route) : source;
}
function isChangingPage(to, from) {
  if (to === from || from === START_LOCATION) {
    return false;
  }
  if (generateRouteKey$1(to) !== generateRouteKey$1(from)) {
    return true;
  }
  const areComponentsSame = to.matched.every(
    (comp, index) => comp.components && comp.components.default === from.matched[index]?.components?.default
  );
  if (areComponentsSame) {
    return false;
  }
  return true;
}
const VALID_TAG_RE = /^[a-z][a-z0-9-]*$/i;
function sanitizeTag(tag, fallback) {
  return tag && VALID_TAG_RE.test(tag) ? tag : fallback;
}
function toArray$1(value) {
  return Array.isArray(value) ? value : [value];
}
function _mergeTransitionProps(routeProps) {
  const _props = [];
  for (const prop of routeProps) {
    if (!prop) {
      continue;
    }
    _props.push({
      ...prop,
      onAfterLeave: prop.onAfterLeave ? toArray$1(prop.onAfterLeave) : void 0,
      onBeforeLeave: prop.onBeforeLeave ? toArray$1(prop.onBeforeLeave) : void 0
    });
  }
  return defu(..._props);
}
const routerOptions0 = {
  scrollBehavior(to, from, savedPosition) {
    const nuxtApp = useNuxtApp();
    const router = useRouter();
    const hashScrollBehaviour = router.options?.scrollBehaviorType ?? "auto";
    if (to.path.replace(/\/$/, "") === from.path.replace(/\/$/, "")) {
      if (from.hash && !to.hash) {
        return { left: 0, top: 0 };
      }
      if (to.hash) {
        return { el: to.hash, top: _getHashElementScrollMarginTop(to.hash), behavior: hashScrollBehaviour };
      }
      return false;
    }
    const routeAllowsScrollToTop = typeof to.meta.scrollToTop === "function" ? to.meta.scrollToTop(to, from) : to.meta.scrollToTop;
    if (routeAllowsScrollToTop === false) {
      return false;
    }
    if (from === START_LOCATION) {
      return _calculatePosition(to, from, savedPosition, hashScrollBehaviour);
    }
    return new Promise((resolve) => {
      const doScroll = () => {
        requestAnimationFrame(() => {
          if (router.currentRoute.value.fullPath !== to.fullPath) {
            resolve(false);
            return;
          }
          resolve(_calculatePosition(to, from, savedPosition, hashScrollBehaviour));
        });
      };
      nuxtApp.hooks.hookOnce("page:loading:end", () => {
        const transitionPromise = nuxtApp["~transitionPromise"];
        if (transitionPromise) {
          transitionPromise.then(doScroll);
        } else {
          doScroll();
        }
      });
    });
  }
};
function _getHashElementScrollMarginTop(selector) {
  try {
    const elem = (void 0).querySelector(selector);
    if (elem) {
      return (Number.parseFloat(getComputedStyle(elem).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle((void 0).documentElement).scrollPaddingTop) || 0);
    }
  } catch {
  }
  return 0;
}
function _calculatePosition(to, from, savedPosition, defaultHashScrollBehaviour) {
  if (savedPosition) {
    return savedPosition;
  }
  if (to.hash) {
    return {
      el: to.hash,
      top: _getHashElementScrollMarginTop(to.hash),
      behavior: isChangingPage(to, from) ? defaultHashScrollBehaviour : "instant"
    };
  }
  return {
    left: 0,
    top: 0
  };
}
const configRouterOptions = {
  hashMode: false,
  scrollBehaviorType: "auto"
};
const routerOptions = {
  ...configRouterOptions,
  ...routerOptions0
};
const sensitiveMatcher = /* @__PURE__ */ (() => {
  const $0 = {};
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
    let s = p.split("/");
    if (s.length > 1 && s[s.length - 1] === "") {
      s.pop();
      p = p.slice(0, -1);
    }
    let l = s.length;
    if (l > 1) {
      if (s[1] === "api") {
        r.push({ data: $0, params: { "_": p.slice(5) } });
      } else if (s[1] === "uploads") {
        r.push({ data: $0, params: { "_": p.slice(9) } });
      }
    }
    return r.reverse();
  };
})();
const foldedMatcher = sensitiveMatcher;
const decodeRoutePath = function decodeRoutePath2(path) {
  if (!path.includes("%")) return path;
  const queryIndex = path.indexOf("?");
  const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
  try {
    return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
  } catch {
    return path;
  }
};
const normalizePath = (path, fold) => {
  if (typeof path !== "string") {
    return path;
  }
  const decoded = decodeRoutePath(path);
  return fold ? decoded.toLowerCase() : decoded;
};
const _routeRulesMatcher = (path) => routerOptions.sensitive ? defu({}, ...sensitiveMatcher("", normalizePath(path, false)).map((r) => r.data).reverse()) : defu({}, ...foldedMatcher("", normalizePath(path, true)).map((r) => r.data).reverse());
const routeRulesMatcher$1 = _routeRulesMatcher;
function getRouteRules(arg) {
  const path = typeof arg === "string" ? arg : arg.path;
  try {
    return routeRulesMatcher$1(path);
  } catch (e) {
    console.error("[nuxt] Error matching route rules.", e);
    return {};
  }
}
function definePayloadReducer(name, reduce) {
  {
    useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
  }
}
const payloadPlugin = definePayloadPlugin(() => {
  definePayloadReducer(
    "skipHydrate",
    // We need to return something truthy to be treated as a match
    (data) => !shouldHydrate(data) && 1
  );
});
function freezeHead(head) {
  const realPush = head.push;
  head.push = () => ({ dispose: () => {
  }, patch: () => {
  }, _poll: () => {
  } });
  return () => {
    head.push = realPush;
  };
}
const unhead_k2P3m_ZDyjlr2mMYnoDPwavjsDN8hBlk9cFai0bbopU = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:head",
  enforce: "pre",
  setup(nuxtApp) {
    const head = nuxtApp.ssrContext.head;
    if (nuxtApp.ssrContext.islandContext) {
      const unfreeze = freezeHead(head);
      nuxtApp.hooks.hookOnce("app:created", unfreeze);
    }
    nuxtApp.vueApp.use(head);
  }
});
const ROUTE_KEY_PARENTHESES_RE = /(:\w+)\([^)]+\)/g;
const ROUTE_KEY_SYMBOLS_RE = /(:\w+)[?+*]/g;
const ROUTE_KEY_NORMAL_RE = /:\w+/g;
const interpolatePath = (route, match) => {
  return match.path.replace(ROUTE_KEY_PARENTHESES_RE, "$1").replace(ROUTE_KEY_SYMBOLS_RE, "$1").replace(ROUTE_KEY_NORMAL_RE, (r) => route.params[r.slice(1)]?.toString() || "");
};
const generateRouteKey = (routeProps, override) => {
  const matchedRoute = routeProps.route.matched.find((m) => m.components?.default === routeProps.Component.type);
  const source = matchedRoute?.meta.key ?? (matchedRoute && interpolatePath(routeProps.route, matchedRoute));
  return typeof source === "function" ? source(routeProps.route) : source;
};
function toArray(value) {
  return Array.isArray(value) ? value : [value];
}
const __nuxt_page_meta$6 = {
  layout: false
};
const __nuxt_page_meta$5 = {
  layout: false
};
const __nuxt_page_meta$4 = { layout: "admin" };
const __nuxt_page_meta$3 = { layout: "admin" };
const __nuxt_page_meta$2 = { layout: "admin" };
const __nuxt_page_meta$1 = { layout: "admin" };
const __nuxt_page_meta = { layout: "admin" };
const _routes = [
  {
    name: "cart",
    path: "/cart",
    component: () => import('./cart-D6ltkY6L.mjs')
  },
  {
    name: "shop",
    path: "/shop",
    component: () => import('./shop-3MhRXdKa.mjs')
  },
  {
    name: "index",
    path: "/",
    component: () => import('./index-B7NzEOqR.mjs')
  },
  {
    name: "login",
    path: "/login",
    meta: __nuxt_page_meta$6 || {},
    component: () => import('./login-CQM5lsQc.mjs')
  },
  {
    name: "orders",
    path: "/orders",
    component: () => import('./orders-Zc2_kOj4.mjs')
  },
  {
    name: "profile",
    path: "/profile",
    component: () => import('./profile-CVAC1fyr.mjs')
  },
  {
    name: "checkout",
    path: "/checkout",
    component: () => import('./checkout-Bz-7-6K6.mjs')
  },
  {
    name: "register",
    path: "/register",
    meta: __nuxt_page_meta$5 || {},
    component: () => import('./register-Dzr6KrEj.mjs')
  },
  {
    name: "wishlist",
    path: "/wishlist",
    component: () => import('./wishlist-BRpLroit.mjs')
  },
  {
    name: "admin",
    path: "/admin",
    meta: __nuxt_page_meta$4 || {},
    component: () => import('./index-BgS0U7rY.mjs')
  },
  {
    name: "products-id",
    path: "/products/:id()",
    component: () => import('./_id_-CWc3E32o.mjs')
  },
  {
    name: "products",
    path: "/products",
    component: () => import('./index-Di9-5aJa.mjs')
  },
  {
    name: "admin-user",
    path: "/admin/user",
    meta: __nuxt_page_meta$3 || {},
    component: () => import('./index-CrckEVrP.mjs')
  },
  {
    name: "admin-product",
    path: "/admin/product",
    meta: __nuxt_page_meta$2 || {},
    component: () => import('./index-CtMobbAb.mjs')
  },
  {
    name: "admin-kategori",
    path: "/admin/kategori",
    meta: __nuxt_page_meta$1 || {},
    component: () => import('./index-C9I7kAhQ.mjs')
  },
  {
    name: "admin-transaksi",
    path: "/admin/transaksi",
    meta: __nuxt_page_meta || {},
    component: () => import('./index-CTQtXj6k.mjs')
  }
];
const validate = /* @__PURE__ */ defineNuxtRouteMiddleware(async (to) => {
  let __temp, __restore;
  if (!to.meta?.validate) {
    return;
  }
  const result = ([__temp, __restore] = executeAsync(() => Promise.resolve(to.meta.validate(to))), __temp = await __temp, __restore(), __temp);
  if (result === true) {
    return;
  }
  const error = createError({
    fatal: false,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    status: result && (result.status || result.statusCode) || 404,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    statusText: result && (result.statusText || result.statusMessage) || `Page Not Found: ${to.fullPath}`,
    data: {
      path: to.fullPath
    }
  });
  return error;
});
const manifest_45route_45rule = /* @__PURE__ */ defineNuxtRouteMiddleware((to) => {
  {
    return;
  }
});
const globalMiddleware = [
  validate,
  manifest_45route_45rule
];
const namedMiddleware = {};
Object.assign(/* @__PURE__ */ Object.create(null), {});
const pageIslandRoutes = Object.assign(/* @__PURE__ */ Object.create(null), {});
const plugin$1 = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:router",
  enforce: "pre",
  async setup(nuxtApp) {
    let __temp, __restore;
    let routerBase = (/* @__PURE__ */ useRuntimeConfig()).app.baseURL;
    const history = routerOptions.history?.(routerBase) ?? createMemoryHistory(routerBase);
    const routes = routerOptions.routes ? ([__temp, __restore] = executeAsync(() => routerOptions.routes(_routes)), __temp = await __temp, __restore(), __temp) ?? _routes : _routes;
    let startPosition;
    const router = createRouter({
      ...routerOptions,
      scrollBehavior: (to, from, savedPosition) => {
        if (from === START_LOCATION) {
          startPosition = savedPosition;
          return;
        }
        if (routerOptions.scrollBehavior) {
          router.options.scrollBehavior = routerOptions.scrollBehavior;
          if ("scrollRestoration" in (void 0).history) {
            const unsub = router.beforeEach(() => {
              unsub();
              (void 0).history.scrollRestoration = "manual";
            });
          }
          return routerOptions.scrollBehavior(to, START_LOCATION, startPosition || savedPosition);
        }
      },
      history,
      routes
    });
    nuxtApp.vueApp.use(router);
    const previousRoute = shallowRef(router.currentRoute.value);
    router.afterEach((_to, from) => {
      previousRoute.value = from;
    });
    Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "previousRoute", {
      get: () => previousRoute.value
    });
    const initialURL = nuxtApp.ssrContext.url;
    const _route = shallowRef(router.currentRoute.value);
    const syncCurrentRoute = () => {
      _route.value = router.currentRoute.value;
    };
    router.afterEach((to, from) => {
      const lastTo = to.matched.at(-1)?.components?.default;
      const lastFrom = from.matched.at(-1)?.components?.default;
      if (lastTo === lastFrom) {
        const toKey = generateRouteKey({ route: to, Component: { type: lastTo } });
        const fromKey = generateRouteKey({ route: from, Component: { type: lastFrom } });
        if (toKey === fromKey) {
          syncCurrentRoute();
        }
        return;
      }
      if (to.matched.length < from.matched.length && to.matched.every((m, i) => m.components?.default === from.matched[i]?.components?.default)) {
        syncCurrentRoute();
      }
    });
    const route = { sync: syncCurrentRoute };
    for (const key in _route.value) {
      Object.defineProperty(route, key, {
        get: () => _route.value[key],
        enumerable: true
      });
    }
    nuxtApp._route = shallowReactive(route);
    nuxtApp._middleware ||= {
      global: [],
      named: {}
    };
    const error = /* @__PURE__ */ useError();
    const isServerPage = nuxtApp.ssrContext?.islandContext?.name?.startsWith("page_");
    if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
      router.afterEach(async (to, _from, failure) => {
        delete nuxtApp._processingMiddleware;
        {
          delete nuxtApp._middlewareTo;
        }
        if (failure) {
          await nuxtApp.callHook("page:loading:end");
        }
        if (failure?.type === 4) {
          return;
        }
        if (to.redirectedFrom && to.fullPath !== initialURL) {
          await nuxtApp.runWithContext(() => navigateTo(to.fullPath || "/"));
        }
      });
    }
    try {
      if (true) {
        ;
        [__temp, __restore] = executeAsync(() => router.push(initialURL)), await __temp, __restore();
        ;
      }
      ;
      [__temp, __restore] = executeAsync(() => router.isReady()), await __temp, __restore();
      ;
    } catch (error2) {
      [__temp, __restore] = executeAsync(() => nuxtApp.runWithContext(() => showError(error2))), await __temp, __restore();
    }
    const resolvedInitialRoute = router.currentRoute.value;
    const hasDeferredRoute = false;
    syncCurrentRoute();
    if (nuxtApp.ssrContext?.islandContext && !isServerPage) {
      return { provide: { router } };
    }
    function pushErroredRoute(to) {
    }
    const initialLayout = nuxtApp.payload.state._layout;
    router.beforeEach(async (to, from) => {
      await nuxtApp.callHook("page:loading:start");
      to.meta = reactive(to.meta);
      if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) {
        to.meta.layout = initialLayout;
      }
      nuxtApp._processingMiddleware = true;
      {
        nuxtApp._middlewareTo = to;
      }
      if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
        const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
        for (const component of to.matched) {
          const componentMiddleware = component.meta.middleware;
          if (!componentMiddleware) {
            continue;
          }
          for (const entry2 of toArray(componentMiddleware)) {
            middlewareEntries.add(entry2);
          }
        }
        const routeRules = getRouteRules({ path: to.path });
        if (routeRules.appMiddleware) {
          for (const key in routeRules.appMiddleware) {
            if (routeRules.appMiddleware[key]) {
              middlewareEntries.add(key);
            } else {
              middlewareEntries.delete(key);
            }
          }
        }
        for (const entry2 of middlewareEntries) {
          const middleware = typeof entry2 === "string" ? nuxtApp._middleware.named[entry2] || await namedMiddleware[entry2]?.().then((r) => r.default || r) : entry2;
          if (!middleware) {
            throw new Error(`Unknown route middleware: '${entry2}'.`);
          }
          try {
            if (false) ;
            const result = await nuxtApp.runWithContext(() => middleware(to, from));
            if (true) {
              if (result === false || result instanceof Error) {
                const error2 = result || createError({
                  status: 404,
                  statusText: `Page Not Found: ${initialURL}`
                });
                await nuxtApp.runWithContext(() => showError(error2));
                return false;
              }
            }
            if (result === true) {
              continue;
            }
            if (result === false) {
              return result;
            }
            if (result) {
              if (isNuxtError(result) && result.fatal) {
                await nuxtApp.runWithContext(() => showError(result));
                pushErroredRoute(to);
              }
              return result;
            }
          } catch (err) {
            const error2 = createError(err);
            if (error2.fatal) {
              await nuxtApp.runWithContext(() => showError(error2));
            }
            return error2;
          }
        }
      }
    });
    if (isServerPage) {
      router.beforeResolve((to) => {
        const expected = pageIslandRoutes[nuxtApp.ssrContext.islandContext.name];
        const actual = to.matched.find((m) => m.components?.default?.__nuxt_island)?.components?.default;
        if (!expected || expected !== actual?.__nuxt_island) {
          nuxtApp.ssrContext["~renderResponse"] = {
            statusCode: 400,
            statusMessage: "Invalid island request path"
          };
          return false;
        }
      });
    }
    router.onError(async () => {
      delete nuxtApp._processingMiddleware;
      {
        delete nuxtApp._middlewareTo;
      }
      await nuxtApp.callHook("page:loading:end");
    });
    router.afterEach((to) => {
      if (to.matched.length === 0 && !error.value) {
        return nuxtApp.runWithContext(() => showError(createError({
          status: 404,
          fatal: false,
          statusText: `Page not found: ${to.fullPath}`,
          data: {
            path: to.fullPath
          }
        })));
      }
    });
    nuxtApp.hooks.hookOnce("app:created", async () => {
      try {
        if ("name" in resolvedInitialRoute) {
          resolvedInitialRoute.name = void 0;
        }
        const pluginNavigatedAway = false;
        if (pluginNavigatedAway) ;
        else if (hasDeferredRoute) ;
        else {
          await router.replace({
            ...resolvedInitialRoute,
            force: true
          });
        }
        router.options.scrollBehavior = routerOptions.scrollBehavior;
      } catch (error2) {
        await nuxtApp.runWithContext(() => showError(error2));
      }
    });
    return { provide: { router } };
  }
});
const reducers = [
  ["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
  ["EmptyShallowRef", (data) => isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
  ["EmptyRef", (data) => isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
  ["ShallowRef", (data) => isRef(data) && isShallow(data) && data.value],
  ["ShallowReactive", (data) => isReactive(data) && isShallow(data) && toRaw(data)],
  ["Ref", (data) => isRef(data) && data.value],
  ["Reactive", (data) => isReactive(data) && toRaw(data)]
];
const revive_payload_server_MVtmlZaQpj6ApFmshWfUWl5PehCebzaBf2NuRMiIbms = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:revive-payload:server",
  setup() {
    for (const [reducer, fn] of reducers) {
      definePayloadReducer(reducer, fn);
    }
  }
});
defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
const clientOnlySymbol = /* @__PURE__ */ Symbol.for("nuxt:client-only");
defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
  ...false,
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) {
      vm._nuxtClientOnly = true;
    }
    provide(clientOnlySymbol, true);
    return () => {
      if (mounted.value) {
        const vnodes = slots.default?.();
        if (vnodes && vnodes.length === 1) {
          return [cloneVNode(vnodes[0], attrs)];
        }
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) {
        return h(slot);
      }
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});
const useStateKeyPrefix = "$s";
function useState(...args) {
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") {
    args.unshift(autoKey);
  }
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") {
    throw new TypeError("[nuxt] [useState] key must be a string: " + _key);
  }
  if (init !== void 0 && typeof init !== "function") {
    throw new Error("[nuxt] [useState] init must be a function: " + init);
  }
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state = toRef(nuxtApp.payload.state, key);
  if (state.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return initialValue;
    }
    state.value = initialValue;
  }
  return state;
}
function useRequestEvent(nuxtApp) {
  nuxtApp ||= useNuxtApp();
  return nuxtApp.ssrContext?.event;
}
const CookieDefaults = {
  path: "/",
  watch: true,
  decode: (val) => {
    const decoded = decodeURIComponent(val);
    const parsed = destr(decoded);
    if (typeof parsed === "number" && (!Number.isFinite(parsed) || String(parsed) !== decoded)) {
      return decoded;
    }
    return parsed;
  },
  encode: (val) => encodeURIComponent(typeof val === "string" ? val : JSON.stringify(val))
};
function useCookie(name, _opts) {
  const opts = { ...CookieDefaults, ..._opts };
  opts.filter ??= (key) => key === name;
  const cookies = readRawCookies(opts) || {};
  let delay;
  if (opts.maxAge !== void 0) {
    delay = opts.maxAge * 1e3;
  } else if (opts.expires) {
    delay = opts.expires.getTime() - Date.now();
  }
  const hasExpired = delay !== void 0 && delay <= 0;
  const cookieValue = klona(hasExpired ? void 0 : cookies[name] ?? opts.default?.());
  const cookie = ref(cookieValue);
  {
    const nuxtApp = useNuxtApp();
    const writeFinalCookieValue = () => {
      if (opts.readonly || isEqual(cookie.value, cookies[name])) {
        return;
      }
      nuxtApp._cookies ||= {};
      if (name in nuxtApp._cookies) {
        if (isEqual(cookie.value, nuxtApp._cookies[name])) {
          return;
        }
      }
      nuxtApp._cookies[name] = cookie.value;
      writeServerCookie(useRequestEvent(nuxtApp), name, cookie.value, opts);
    };
    const unhook = nuxtApp.hooks.hookOnce("app:rendered", writeFinalCookieValue);
    nuxtApp.hooks.hookOnce("app:error", () => {
      unhook();
      return writeFinalCookieValue();
    });
  }
  return cookie;
}
function readRawCookies(opts = {}) {
  {
    return parse(getRequestHeader(useRequestEvent(), "cookie") || "", opts);
  }
}
function writeServerCookie(event, name, value, opts = {}) {
  if (event) {
    if (value !== null && value !== void 0) {
      return setCookie(event, name, value, opts);
    }
    if (getCookie(event, name) !== void 0) {
      return deleteCookie(event, name, opts);
    }
  }
}
const plugin = /* @__PURE__ */ defineNuxtPlugin({
  name: "pinia",
  setup(nuxtApp) {
    const pinia = createPinia();
    nuxtApp.vueApp.use(pinia);
    setActivePinia(pinia);
    {
      nuxtApp.payload.pinia = toRaw(pinia.state.value);
    }
    return {
      provide: {
        pinia
      }
    };
  }
});
const components_plugin_z4hgvsiddfKkfXTP6M8M4zG5Cb7sGnDhcryKVM45Di4 = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:global-components"
});
const plugins = [
  payloadPlugin,
  unhead_k2P3m_ZDyjlr2mMYnoDPwavjsDN8hBlk9cFai0bbopU,
  plugin$1,
  revive_payload_server_MVtmlZaQpj6ApFmshWfUWl5PehCebzaBf2NuRMiIbms,
  plugin,
  components_plugin_z4hgvsiddfKkfXTP6M8M4zG5Cb7sGnDhcryKVM45Di4
];
const layouts = {
  admin: defineAsyncComponent(() => import('./admin-DhG2YmTz.mjs').then((m) => m.default || m)),
  default: defineAsyncComponent(() => import('./default-Pwnzhqg9.mjs').then((m) => m.default || m))
};
const routeRulesMatcher = _routeRulesMatcher;
const LayoutLoader = defineComponent({
  name: "LayoutLoader",
  inheritAttrs: false,
  props: {
    name: String,
    layoutProps: Object
  },
  setup(props, context) {
    return () => h(layouts[props.name], props.layoutProps, context.slots);
  }
});
const nuxtLayoutProps = {
  name: {
    type: [String, Boolean, Object],
    default: null
  },
  fallback: {
    type: [String, Object],
    default: null
  }
};
const __nuxt_component_0 = defineComponent({
  name: "NuxtLayout",
  inheritAttrs: false,
  props: nuxtLayoutProps,
  setup(props, context) {
    const nuxtApp = useNuxtApp();
    const injectedRoute = inject(PageRouteSymbol);
    const shouldUseEagerRoute = !injectedRoute || injectedRoute === useRoute();
    const route = shouldUseEagerRoute ? useRoute$1() : injectedRoute;
    const layout = computed(() => {
      let layout2 = unref(props.name) ?? route?.meta.layout ?? routeRulesMatcher(route?.path).appLayout ?? "default";
      if (layout2 && !(layout2 in layouts)) {
        if (props.fallback) {
          layout2 = unref(props.fallback);
        }
      }
      return layout2;
    });
    const layoutRef = shallowRef();
    context.expose({ layoutRef });
    const done = nuxtApp.deferHydration();
    let lastLayout;
    return () => {
      const hasLayout = !!layout.value && layout.value in layouts;
      const hasTransition = hasLayout && !!(route?.meta.layoutTransition ?? appLayoutTransition);
      const transitionProps = hasTransition && _mergeTransitionProps([
        route?.meta.layoutTransition,
        appLayoutTransition,
        {
          onBeforeLeave() {
            nuxtApp["~transitionPromise"] = new Promise((resolve) => {
              nuxtApp["~transitionFinish"] = resolve;
            });
          },
          onAfterLeave() {
            nuxtApp["~transitionFinish"]?.();
            delete nuxtApp["~transitionFinish"];
            delete nuxtApp["~transitionPromise"];
          }
        }
      ]);
      const previouslyRenderedLayout = lastLayout;
      lastLayout = layout.value;
      return _wrapInTransition(transitionProps, {
        default: () => h(
          Suspense,
          {
            suspensible: true,
            onResolve: async () => {
              await nextTick(done);
            }
          },
          {
            default: () => h(
              LayoutProvider,
              {
                layoutProps: mergeProps(context.attrs, route.meta.layoutProps ?? {}, { ref: layoutRef }),
                key: layout.value || void 0,
                name: layout.value,
                shouldProvide: !props.name,
                isRenderingNewLayout: (name) => {
                  return name !== previouslyRenderedLayout && name === layout.value;
                },
                hasTransition
              },
              context.slots
            )
          }
        )
      }).default();
    };
  }
});
const LayoutProvider = defineComponent({
  name: "NuxtLayoutProvider",
  inheritAttrs: false,
  props: {
    name: {
      type: [String, Boolean]
    },
    layoutProps: {
      type: Object
    },
    hasTransition: {
      type: Boolean
    },
    shouldProvide: {
      type: Boolean
    },
    isRenderingNewLayout: {
      type: Function,
      required: true
    }
  },
  setup(props, context) {
    const name = props.name;
    if (props.shouldProvide) {
      provide(LayoutMetaSymbol, {
        // When name=false, always return true so NuxtPage doesn't skip rendering
        isCurrent: (route) => name === false || name === (route.meta.layout ?? routeRulesMatcher(route.path).appLayout ?? "default")
      });
    }
    const injectedRoute = inject(PageRouteSymbol);
    const isNotWithinNuxtPage = injectedRoute && injectedRoute === useRoute();
    const enclosingLayout = inject(LayoutMetaSymbol, null);
    if (isNotWithinNuxtPage) {
      const vueRouterRoute = useRoute$1();
      const reactiveChildRoute = {};
      for (const _key in vueRouterRoute) {
        const key = _key;
        Object.defineProperty(reactiveChildRoute, key, {
          enumerable: true,
          get: () => {
            const useEagerRoute = props.isRenderingNewLayout(props.name) && (!enclosingLayout || enclosingLayout.isCurrent(vueRouterRoute));
            return useEagerRoute ? vueRouterRoute[key] : injectedRoute[key];
          }
        });
      }
      provide(PageRouteSymbol, shallowReactive(reactiveChildRoute));
    }
    return () => {
      if (!name || typeof name === "string" && !(name in layouts)) {
        return context.slots.default?.();
      }
      return h(
        LayoutLoader,
        { key: name, layoutProps: props.layoutProps, name },
        context.slots
      );
    };
  }
});
const defineRouteProvider = (name = "RouteProvider") => defineComponent({
  name,
  props: {
    route: {
      type: Object,
      required: true
    },
    vnode: Object,
    vnodeRef: Object,
    renderKey: String,
    trackRootNodes: Boolean
  },
  setup(props) {
    const previousKey = props.renderKey;
    const previousRoute = props.route;
    const route = {};
    for (const key in props.route) {
      Object.defineProperty(route, key, {
        get: () => previousKey === props.renderKey ? props.route[key] : previousRoute[key],
        enumerable: true
      });
    }
    provide(PageRouteSymbol, shallowReactive(route));
    return () => {
      if (!props.vnode) {
        return props.vnode;
      }
      return h(props.vnode, { ref: props.vnodeRef });
    };
  }
});
const RouteProvider = defineRouteProvider();
const __nuxt_component_1 = defineComponent({
  name: "NuxtPage",
  inheritAttrs: false,
  props: {
    name: {
      type: String
    },
    transition: {
      type: [Boolean, Object],
      default: void 0
    },
    keepalive: {
      type: [Boolean, Object],
      default: void 0
    },
    route: {
      type: Object
    },
    pageKey: {
      type: [Function, String],
      default: null
    }
  },
  setup(props, { attrs, slots, expose }) {
    const nuxtApp = useNuxtApp();
    const pageRef = ref();
    inject(PageRouteSymbol, null);
    expose({ pageRef });
    inject(LayoutMetaSymbol, null);
    nuxtApp.deferHydration();
    return () => {
      return h(RouterView, { name: props.name, route: props.route, ...attrs }, {
        default: markStableSlot((routeProps) => {
          return h(Suspense, { suspensible: true }, {
            default() {
              return h(RouteProvider, {
                vnode: slots.default ? normalizeSlot(slots.default, routeProps) : routeProps.Component,
                route: routeProps.route,
                vnodeRef: pageRef
              });
            }
          });
        })
      });
    };
  }
});
function markStableSlot(fn) {
  const wrapped = ((routeProps) => {
    const result = fn(routeProps);
    if (Array.isArray(result)) {
      return result;
    }
    if (result == null || !isVNode(result)) {
      return [createCommentVNode()];
    }
    return [result];
  });
  wrapped._n = true;
  return wrapped;
}
function normalizeSlot(slot, data) {
  const slotContent = slot(data);
  return slotContent.length === 1 ? h(slotContent[0]) : h(Fragment, void 0, slotContent);
}
const useToast = () => {
  const toasts = useState("global_toasts", () => []);
  const remove = (id2) => {
    toasts.value = toasts.value.filter((t) => t.id !== id2);
  };
  const add = (toast) => {
    const id2 = Math.random().toString(36).substring(2, 9);
    const duration = toast.duration ?? 4e3;
    const newToast = {
      ...toast,
      id: id2,
      duration
    };
    toasts.value.push(newToast);
    if (duration > 0) {
      setTimeout(() => {
        remove(id2);
      }, duration);
    }
    return id2;
  };
  const showToast = (message, type = "info", title, duration) => {
    return add({ type, message, title, duration });
  };
  const success = (message, title, duration) => {
    return add({ type: "success", message, title, duration });
  };
  const error = (message, title, duration) => {
    return add({ type: "error", message, title, duration });
  };
  const warning = (message, title, duration) => {
    return add({ type: "warning", message, title, duration });
  };
  const info = (message, title, duration) => {
    return add({ type: "info", message, title, duration });
  };
  return {
    toasts,
    add,
    remove,
    showToast,
    success,
    error,
    warning,
    info
  };
};
const en = {
  common: {
    merch: "MERCH",
    soldOut: "SOLD OUT",
    limitedDrop: "LIMITED DROP",
    lowStock: "LOW STOCK: {count}",
    soldCount: "{count} SOLD",
    sizeLabel: "Size: {size}",
    selectSize: "SELECT SIZE",
    addToBag: "+ BAG",
    bag: "BAG",
    bagCount: "BAG ({count})",
    authRequired: "AUTH REQUIRED",
    close: "CLOSE",
    cancel: "CANCEL",
    edit: "EDIT",
    delete: "DEL",
    home: "HOME",
    go: "GO",
    clear: "CLEAR",
    stock: "STOCK: {count}"
  },
  nav: {
    marquee: "★ CRAYON CASE // OFFICIAL MERCH ARCHIVE ★ LIMITED PHYSICAL & APPAREL DROP VOL. 01 ★ MUSIC / ART / INDEPENDENT SPIRIT ★",
    bandHome: "BAND HOME",
    merchShop: "MERCH SHOP",
    shopHome: "Shop Home",
    allCatalog: "All Catalog",
    music: "Music",
    story: "Story",
    tour: "Tour",
    merchShopArrow: "MERCH SHOP →",
    bandNavAria: "Band navigation",
    shopNavAria: "Shop navigation",
    homeAria: "Crayon Case band home",
    mobileBandNav: "Mobile band navigation",
    mobileStoreNav: "Mobile store navigation",
    musicArtMerch: "MUSIC / ART / MERCH",
    categoryFilterAria: "Filter merch category",
    allMerch: "ALL MERCH",
    searchPlaceholder: "Search tees, cassette, CD, postcards...",
    clearSearch: "Clear search",
    find: "FIND",
    orders: "Orders",
    wishlist: "Wishlist",
    shoppingBag: "Shopping Bag",
    menuButton: "☰ MENU",
    signIn: "Sign In",
    signInUpper: "SIGN IN",
    crewProfile: "Crew Profile",
    myOrders: "My Orders & Tracking",
    savedWishlist: "Saved Wishlist",
    savedWishlistCount: "Saved Wishlist ({count})",
    adminPortal: "Crayon Case Admin Portal",
    signOut: "Sign Out",
    joinFanClub: "Join Fan Club",
    login: "Login",
    menuTitle: "CRAYON CASE // MENU",
    closeMenu: "Close menu",
    searchAria: "Search Crayon Case merch",
    searchPlaceholderMobile: "Search Crayon Case merch...",
    profile: "Profile",
    languageLabel: "Language",
    switchToId: "Switch language to Indonesian",
    switchToEn: "Switch language to English"
  },
  theme: {
    switchToLight: "Switch to Light Mode",
    switchToDark: "Switch to Dark Mode",
    light: "LIGHT",
    dark: "DARK"
  },
  toast: {
    closeAria: "Close notification",
    closeTitle: "Close"
  },
  validation: {
    phone: "Phone number must be 10-15 digits, with an optional + at the start",
    formInvalid: "Name is required, email must be valid, and password must be at least 6 characters",
    passwordMismatch: "Password confirmation does not match"
  },
  errors: {
    generic: "Something went wrong. Please try again.",
    trackingNumberMax: "Tracking number must be at most 100 characters",
    trackingNumberFormat: "Tracking number may only contain letters, numbers, single spaces, and hyphens (-)",
    trackingGenerateFailed: "Failed to generate tracking number automatically",
    demoPayNotPending: "Only pending orders can be paid",
    demoPayForbidden: "You do not have access to this order",
    demoPayFailed: "Failed to process order payment",
    adminOnly: "Access denied: Admins only",
    reviewDuplicate: "You have already reviewed this product. Delete your previous review to write again.",
    reviewDeleteForbidden: "You cannot delete this review",
    checkoutIncomplete: "Order data incomplete (Name, Phone, Address, and Payment Method are required)",
    productDataInvalid: "Product data incomplete or invalid",
    registerInvalid: "Registration data incomplete or invalid format",
    invalidCredentials: "Email or password is incorrect",
    emailPasswordRequired: "Email and password are required",
    emailRegistered: "Email is already registered",
    uploadFolderUnavailable: "Upload folder unavailable",
    productFormatInvalid: "Invalid product data format",
    invalidFormat: "Invalid data format",
    authHeaderInvalid: "Invalid Authorization header format",
    clearCartFailed: "Failed to clear cart",
    categoryCreateFailed: "Failed to create new category. Make sure the slug is not already used.",
    productCreateFailed: "Failed to create new product",
    tokenCreateFailed: "Failed to create access token",
    transactionCreateFailed: "Failed to create new transaction",
    reviewEligibilityFailed: "Failed to check review eligibility",
    stockCheckFailed: "Failed to check stock",
    productUpdateFailed: "Failed to update product data",
    categoryUpdateFailed: "Failed to update category",
    quantityUpdateFailed: "Failed to update quantity",
    orderStatusStockFailed: "Failed to update order status and stock",
    productStockUpdateFailed: "Failed to update product stock",
    usersFetchFailed: "Failed to fetch user list",
    productsFetchFailed: "Failed to fetch product list",
    transactionsFetchFailed: "Failed to fetch transaction list",
    categoriesFetchFailed: "Failed to fetch category data",
    transactionsDataFetchFailed: "Failed to fetch transaction data",
    cartFetchFailed: "Failed to fetch shopping cart",
    reviewsFetchFailed: "Failed to fetch reviews",
    passwordEncryptFailed: "Failed to encrypt password",
    cartItemDeleteFailed: "Failed to remove item from cart",
    categoryDeleteFailed: "Failed to delete category",
    productDeleteFailed: "Failed to delete product",
    reviewDeleteFailed: "Failed to delete review",
    transactionCompleteFailed: "Failed to complete transaction",
    accountSaveFailed: "Failed to save new account",
    imageSaveFailed: "Failed to save image",
    transactionItemSaveFailed: "Failed to save transaction item",
    reviewSaveFailed: "Failed to save review",
    imageSize: "Image must be at most 5MB and cannot be empty",
    imageType: "Use JPG, JPEG, PNG, or WEBP images",
    productIdRequired: "Product ID is required",
    imageContentMismatch: "File content does not match image format",
    cartItemNotFound: "Cart item not found",
    categoryOrSizeInvalid: "Category or product size is invalid",
    categoryHasProducts: "Category cannot be deleted because it still has related products",
    categoryNotFound: "Category not found",
    cartEmpty: "Your shopping cart is still empty",
    quantityExceedsStock: "Quantity exceeds available stock",
    quantityMin: "Minimum quantity is 1",
    nameAddressRequired: "Name and shipping address are required",
    categoryNameRequired: "Category name is required",
    reviewNotEligible: "Only buyers with completed orders can review this product",
    userNotFound: "User not found",
    fileRequired: "Choose an image in the file field",
    productNotFound: "Product not found",
    reviewRatingRequired: "Rating must be 1-5 and comment is required",
    invalidOrderStatus: "Invalid transaction status",
    orderStatusRequired: "Transaction status is required",
    tokenMissing: "Authentication token not found",
    tokenInvalid: "Token is invalid or expired",
    transactionNotFound: "Transaction not found",
    reviewNotFound: "Review not found",
    uploadInvalid: "Upload is invalid or exceeds the 5MB limit",
    nameRequired: "Name is required",
    emailInvalid: "Email must be a valid email address",
    passwordMin: "Password must be at least 6 characters",
    selectSizeAgain: "Please reselect size '{product}' from the product page",
    insufficientStock: "Product '{product}' stock is insufficient ({count} left)",
    restoreStockFailed: "Failed to restore product stock",
    sizeRequired: "Select an available product size",
    totalQuantityExceedsStock: "Total quantity exceeds available stock",
    cartAddFailed: "Failed to add product to cart",
    orderAlreadyCancelled: "Order is already cancelled",
    orderCannotCancel: "Only pending orders can be cancelled"
  },
  footer: {
    dispatch: "CRAYON CASE DISPATCH",
    neverMiss: "NEVER MISS A CRAYON CASE DROP",
    subscribeDesc: "Get notified about Crayon Case live dates, physical releases, and official merch restocks.",
    emailPlaceholder: "Enter your email for tour & drop alerts...",
    joinList: "JOIN THE LIST →",
    brandDesc: "Crayon Case Merch Division — Indonesia. Official indie / alternative apparel, physical releases, and art collectibles.",
    merchCatalog: "Merch Catalog",
    allOfficialMerch: "All Official Merch",
    latestDrops: "Latest Drops",
    fanFavorites: "Fan Favorites",
    savedWishlist: "Saved Wishlist",
    fanAccount: "Fan Account",
    crewProfile: "Crew Profile",
    shoppingBag: "Shopping Bag",
    checkout: "Checkout",
    orderManifest: "Order Manifest",
    crayonCase: "Crayon Case",
    bandHome: "Band Home",
    musicReleases: "Music & Releases",
    tour: "Tour",
    signIn: "Sign In",
    joinFanClub: "Join Fan Club",
    adminPortal: "Crayon Case Admin Portal →",
    rights: "ALL RIGHTS RESERVED.",
    tagApparel: "APPAREL",
    tagPhysical: "PHYSICAL",
    tagArt: "ART",
    tagMusic: "MUSIC",
    toastSubscribed: "Subscribed to Crayon Case // Official Drop Alerts!"
  },
  band: {
    pageTitle: "Crayon Case — Official Band Archive & Merch Store",
    topLeft: "Independent music / art / community",
    topRight: "Turn it up. Stay a while. ↘",
    label: "SOUND OUTSIDE THE LINES",
    tagline: "Official Band Archive & Merch Store",
    description: "Crayon Case is an independent music group based in Surabaya, East Java, Indonesia, specializing in noise pop with shoegaze influences. Formed in 2023, the group consists of two members who perform under the stage names Aiden and fein.",
    heroAlt: "{name} — band photo placeholder",
    playLoud: "PLAY IT LOUD ↘",
    theMerchShop: "THE MERCH SHOP →",
    figcaption: "FOTO BAND / THE PEOPLE BEHIND THE NOISE",
    storyEyebrow: "01 / OUR STORY",
    meet: "Meet",
    listenNow: "LISTEN NOW",
    viewTour: "VIEW TOUR",
    enterMerchShop: "ENTER MERCH SHOP →",
    profileAlt: "Crayon Case members — photo placeholder",
    moreThanSetlist: "MORE THAN A SETLIST.",
    pressPlayEyebrow: "02 / PRESS PLAY",
    songsTitle: "Songs & sessions",
    archiveNote: "FROM THE CRAYON CASE ARCHIVE ↗",
    videoAria: "{title} on YouTube (opens in a new tab)",
    youtubeBadge: "0{index} / ▶ YOUTUBE",
    videoTag: "Official Music Video",
    lyricVideoTag: "Official Lyric Video",
    linkedVideosOne: "{count} VIDEO CONNECTED · Watch songs & sessions on YouTube ↗",
    linkedVideosMany: "{count} VIDEOS CONNECTED · Watch songs & sessions on YouTube ↗",
    releasesEyebrow: "03 / THE RECORD SHELF",
    latestReleases: "Latest releases",
    releasesNote1: "A place for our next chapter.",
    releasesNote2: "Sample releases — details to be announced.",
    albumAlt: "{title} — sample artwork",
    spotifyAria: "Listen to {title} on Spotify (opens in a new tab)",
    listenSpotify: "LISTEN ON SPOTIFY ↗",
    tourEyebrow: "04 / SEE YOU IN THE CROWD",
    onTour: "On tour",
    tourNote1: "New rooms. Familiar faces. Loud nights.",
    tourNote2: "Dates and venues to be announced.",
    upcomingDates: "UPCOMING TOUR DATES",
    tourCaption: "Provisional tour schedule — dates and venues are not confirmed",
    date: "Date",
    city: "City",
    venue: "Venue",
    shopEyebrow: "05 / TAKE THE MUSIC WITH YOU",
    shopTitle: "Shop",
    shopDesc: "Graphic apparel, cassette tapes, stickers & collectibles. Physical pieces of the music, straight from the official merch store.",
    exploreAllMerch: "EXPLORE ALL MERCH →",
    loadingShelf: "LOADING THE MERCH SHELF…",
    unableMerch: "Unable to load the merch shelf.",
    tryAgain: "TRY AGAIN",
    officialMerch: "OFFICIAL MERCH",
    merchComing: "New merch is on its way. Check back soon."
  },
  shop: {
    breadcrumbAria: "Breadcrumb",
    officialBandMerch: "OFFICIAL BAND MERCH",
    indieAlt: "INDIE / ALTERNATIVE",
    liveDrop: "LIVE DROP VOL. 01",
    heroDesc: "Limited physical releases, graphic tees, and artwork from Crayon Case. Explore the official indie / alternative merch archive and carry the music with you.",
    shopTheDrop: "SHOP THE DROP",
    fullCatalog: "FULL CATALOG",
    liveReelSticker: "★ CRAYON CASE LIVE REEL",
    liveReelTitle: "CRAYON CASE // LIVE & VISUAL REEL",
    liveReelAria: "Crayon Case live and visual reel",
    teaserSoundAria: "Teaser sound",
    muted: "🔇 MUTED",
    soundOn: "🔊 SOUND ON",
    headliner: "HEADLINER PIECE",
    dropVol: "DROP VOL. 01",
    shopTheDropArrow: "SHOP THE DROP →",
    collection1Label: "APPAREL & TEES",
    collection1Title: "GRAPHIC TEES",
    collection2Label: "MUSIC & PHYSICAL",
    collection2Title: "CASSETTE / CD",
    collection3Label: "ACCESSORIES",
    collection3Title: "KEYCHAINS",
    collection4Label: "COLLECTIBLES & PRINT",
    collection4Title: "ART / STICKERS",
    viewIndex: "{index} // VIEW →",
    catalogTitle: "BAND MERCH CATALOG",
    catalogSub: "APPAREL // CASSETTE // CD // ART & ACCESSORIES",
    allDrops: "All Drops",
    loadingCatalog: "Loading Crayon Case merch drops...",
    noCategoryMerch: "No merch items found in this category yet.",
    openArchive: "OPEN FULL MERCH ARCHIVE →"
  },
  product: {
    catalogTitleFull: "CRAYON CASE // OFFICIAL MERCH ARCHIVE",
    showingPrefix: "SHOWING",
    showingSuffix: "ITEMS",
    openFilters: "⚙ FILTER & SORT",
    closeFilters: "✕ CLOSE FILTER & SORT",
    filterPanel: "Filter Panel",
    reset: "RESET",
    keywordSearch: "Keyword Search",
    searchPlaceholder: "Tee, cassette, CD, sticker...",
    categories: "Categories",
    sortBy: "Sort By",
    sortByLabel: "Sort By:",
    sortLatest: "Latest",
    sortPopular: "Popular",
    sortPriceAsc: "Price: Low → High",
    sortPriceDesc: "Price: High → Low",
    priceRange: "Price Range (Rp)",
    minPrice: "Min Rp",
    maxPrice: "Max Rp",
    minPriceAria: "Minimum price",
    maxPriceAria: "Maximum price",
    applyFilter: "APPLY FILTER",
    clearAllFilters: "CLEAR ALL FILTERS",
    searchResultsFor: 'SEARCH RESULTS FOR: "{query}"',
    loadingCatalog: "Loading Crayon Case merch catalog...",
    noMatches: "NO MATCHES",
    noMerchFound: "No Merch Found",
    noMerchDesc: "Try searching with different keywords or reset your active filters.",
    resetFilters: "RESET FILTERS",
    catalogCrumb: "CATALOG",
    officialMerch: "OFFICIAL MERCH",
    viewPhoto: "View product photo {number}",
    dropBadge: "-{percent}% DROP",
    ratingAria: "{rating} out of 5 stars",
    reviewsCount: "({count} REVIEWS)",
    selectSizeEdition: "SELECT SIZE / EDITION",
    selectedValue: "SELECTED: {value}",
    spec1: "Official Crayon Case // Merch Archive Release.",
    spec2: "Limited physical releases, apparel and art collectibles.",
    spec3: "Dispatched by Crayon Case Merch Division.",
    stockStatus: "STOCK STATUS:",
    inStock: "IN STOCK ({count} PCS)",
    lowStockLeft: "LOW STOCK ({count} LEFT)",
    decreaseQtyAria: "Decrease quantity",
    increaseQtyAria: "Increase quantity",
    quantityAria: "Quantity",
    addToBag: "ADD TO BAG",
    inWishlist: "♥ IN WISHLIST",
    saveWishlist: "♡ SAVE TO WISHLIST",
    shareLink: "SHARE LINK",
    tabDescription: "Description",
    tabSpecs: "Specs & Sizing",
    tabReviews: "Fan Reviews ({count})",
    descFallback: "Official Crayon Case // Merch Archive release.",
    descSub: "Part of the official Crayon Case physical, apparel and art collection.",
    specSelectedSize: "SELECTED SIZE",
    specCategory: "CATEGORY",
    specLabel: "LABEL",
    specLabelValue: "CRAYON CASE // OFFICIAL MERCH",
    metaStoreTitle: "CRAYON CASE // OFFICIAL MERCH STORE",
    toast: {
      loadFailed: "Failed to load product details",
      added: "{qty}x {name} added to bag!",
      addedSimple: "{name} added to bag!",
      addFailed: "Failed to add merch to bag",
      signInFirst: "Sign in first to add merch to your bag!",
      linkCopied: "Merch link copied to clipboard!"
    }
  },
  reviews: {
    shareThoughts: "Share your thoughts",
    yourRating: "YOUR RATING",
    required: "(required)",
    ratingGroupAria: "Your rating",
    star: "star",
    stars: "stars",
    yourReview: "YOUR REVIEW",
    placeholder: "Tell the crew what you think about this merch…",
    posting: "POSTING…",
    postReview: "POST REVIEW",
    alreadyReviewed: "YOU HAVE ALREADY REVIEWED THIS ITEM — THANK YOU FOR YOUR FEEDBACK.",
    onlyVerified: "ONLY VERIFIED BUYERS WITH COMPLETED ORDERS CAN WRITE A REVIEW.",
    checkOrders: "CHECK MY ORDERS →",
    loading: "LOADING FAN REVIEWS…",
    tryAgain: "TRY AGAIN",
    noReviews: "NO FAN REVIEWS YET — BE THE FIRST TO SHARE YOUR THOUGHTS.",
    verifiedBuyer: "VERIFIED BUYER",
    ratingAria: "{rating} out of 5 stars",
    deleteByAria: "Delete review by {name}",
    deleting: "DELETING…",
    deleteReview: "DELETE REVIEW",
    loadError: "Unable to load fan reviews. Please try again.",
    postError: "Unable to post your review. Please try again.",
    deleteError: "Unable to delete this review. Please try again.",
    toastPosted: "Review posted!",
    toastDeleted: "Review deleted",
    writeTitle: "WRITE A FAN REVIEW",
    closeAria: "Close review modal",
    modalPlaceholder: "How was your merch? Share your thoughts with the crew…",
    submitting: "SUBMITTING…",
    submit: "SUBMIT REVIEW",
    postedToast: "Review posted! Thank you for your feedback.",
    submitError: "Unable to submit your review. Please try again.",
    reviewed: "REVIEWED ★ {rating}",
    writeReview: "WRITE REVIEW"
  },
  categoryGrid: {
    browseByCategory: "Browse By Category",
    allDrops: "ALL DROPS"
  },
  flashSale: {
    badge: "FLASH DROP",
    title: "Limited Time Deals",
    endsIn: "Ends in:",
    days: "D",
    hours: "H",
    minutes: "M",
    seconds: "S"
  },
  wishlist: {
    addToWishlist: "Add to Wishlist",
    removeFromWishlist: "Remove from Wishlist",
    title: "SAVED DROPS",
    itemCount: "{count} ITEMS",
    subtitle: "Keep track of your favorite Crayon Case merch drops and move them to your bag anytime.",
    clearAll: "CLEAR ALL",
    browseMore: "BROWSE MORE →",
    emptyTitle: "Your Wishlist Is Empty",
    emptyDesc: "You haven't saved any Crayon Case merch drops yet. Tap the heart icon on any item to save it here!",
    discover: "DISCOVER MERCH →",
    removeTitle: "Remove from wishlist",
    deleteItem: "Delete item",
    toast: {
      signInFirst: "Sign in first to add merch to your bag!",
      authTitle: "Authentication",
      addedTitle: "Bag Updated",
      added: "{name} added to bag!",
      addFailed: "Failed to add merch to bag",
      updatedTitle: "Wishlist Updated",
      addedWishlist: "Added to Wishlist: {name}",
      removedWishlist: "Removed from Wishlist: {name}",
      cleared: "Wishlist has been cleared",
      clearedTitle: "Wishlist Cleared"
    }
  },
  cart: {
    title: "Cart",
    shoppingBag: "SHOPPING BAG",
    authTitle: "Sign In To View Your Bag",
    authDesc: "Log in to your Crayon Case Crew account to manage your saved merch items and checkout.",
    signInNow: "SIGN IN NOW →",
    emptyTitle: "Your Bag Is Empty",
    emptyDesc: "Looks like you haven't copped any Crayon Case merch drops yet!",
    exploreMerch: "EXPLORE MERCH →",
    yourBag: "YOUR BAG ({count})",
    addMore: "+ ADD MORE MERCH",
    removeTitle: "Remove Item",
    removeAria: "Remove item",
    decreaseAria: "Decrease quantity",
    increaseAria: "Increase quantity",
    orderManifest: "ORDER MANIFEST",
    totalItems: "TOTAL ITEMS",
    pcs: "{count} PCS",
    merchSubtotal: "MERCH SUBTOTAL",
    bonus: "BONUS",
    bonusValue: "OFFICIAL MERCH DROP",
    estSubtotal: "EST. SUBTOTAL",
    checkout: "CHECKOUT",
    emptyToast: "Your bag is empty. Please select merch first.",
    signInFirst: "Please sign in first to shop",
    addedSuccess: "Product added to bag!",
    updateFailed: "Failed to update quantity"
  },
  checkout: {
    bag: "BAG",
    title: "CHECKOUT",
    step1: "STEP 01",
    shippingTitle: "Shipping Address & Contact",
    recipientName: "Recipient Full Name",
    recipientPlaceholder: "Enter recipient full name",
    phoneLabel: "Phone / WhatsApp",
    phonePlaceholder: "e.g. 081234567890",
    addressLabel: "Full Delivery Address",
    addressPlaceholder: "Street, Building, City, Postal Code",
    notesLabel: "Delivery Notes (Optional)",
    notesPlaceholder: "e.g. Leave with security guard",
    step2: "STEP 02",
    courierTitle: "Select Shipping Courier",
    eta: "ETA: {eta}",
    courier1Name: "Express Courier (J&T Express)",
    courier1Eta: "1 - 2 business days",
    courier2Name: "Standard Saver (SiCepat Halo)",
    courier2Eta: "3 - 5 business days",
    courier3Name: "Cargo & Heavy Freight (JNE Trucking)",
    courier3Eta: "4 - 7 business days",
    step3: "STEP 03",
    paymentTitle: "Select Payment Method",
    pay1Name: "Bank Transfer / Virtual Account (BCA)",
    pay1Desc: "Instant 24/7 automated payment verification",
    pay2Name: "Credit / Debit Card (VISA / MasterCard)",
    pay2Desc: "Secure 3D-secure encrypted checkout",
    pay3Name: "E-Wallet / QRIS Instant Pay",
    pay3Desc: "Scan and pay instantly from any mobile banking app",
    pay4Name: "Cash on Delivery (COD)",
    pay4Desc: "Pay in cash directly to delivery courier upon arrival",
    itemsManifest: "Items Manifest ({count})",
    paymentSummary: "PAYMENT SUMMARY",
    itemsSubtotal: "ITEMS SUBTOTAL",
    shippingCost: "SHIPPING COST",
    serviceFee: "SERVICE FEE",
    grandTotal: "GRAND TOTAL",
    processingOrder: "PROCESSING ORDER...",
    placeOrder: "PLACE ORDER NOW →",
    terms: "By placing this order, you agree to Crayon Case // Official Merch Store Terms.",
    toast: {
      authTitle: "Authentication Required",
      authMsg: "Please sign in to proceed with checkout",
      bagEmptyTitle: "Bag Empty",
      bagEmptyMsg: "Your bag is empty. Please add merch first.",
      requiredTitle: "Required Field",
      nameRequired: "Please enter the recipient full name",
      addressRequired: "Please enter the full shipping address",
      successTitle: "Checkout Successful",
      successMsg: "Order created successfully!\nInvoice Number: {invoice}",
      errorTitle: "Checkout Error",
      failedTitle: "Checkout Failed",
      failedMsg: "Failed to process order",
      serverError: "Server error while creating order"
    }
  },
  orders: {
    title: "MY ORDERS & TRACKING",
    orderManifest: "ORDER MANIFEST",
    shopMore: "SHOP MORE DROPS →",
    loading: "Loading your order manifest...",
    emptyBadge: "EMPTY MANIFEST",
    emptyTitle: "No Orders Found",
    emptyDesc: "Orders you place will appear here as trackable Crayon Case dispatch tickets.",
    startShopping: "START SHOPPING →",
    qty: "QTY",
    courier: "COURIER:",
    trackingLabel: "TRACKING NUMBER:",
    copy: "COPY",
    copied: "COPIED!",
    copyTrackingAria: "Copy tracking number {tracking}",
    payment: "PAYMENT:",
    grandTotal: "GRAND TOTAL",
    viewTicket: "VIEW TICKET",
    cancelOrder: "CANCEL ORDER",
    cancelling: "CANCELLING…",
    ticketTitle: "CRAYON CASE DISPATCH TICKET",
    closeTicketModalAria: "Close ticket modal",
    statusLabel: "STATUS",
    shippingDestination: "Shipping Destination",
    note: "NOTE",
    items: "Items",
    productSubtotal: "PRODUCT SUBTOTAL:",
    shippingWithMethod: "SHIPPING ({method}):",
    serviceFee: "SERVICE FEE:",
    grandTotalColon: "GRAND TOTAL:",
    closeTicket: "CLOSE TICKET",
    confirmCancel: "Cancel this order? Product stock will be restored.",
    cancelSuccess: "Order cancelled and product stock restored.",
    cancelFailed: "Failed to cancel order",
    payNow: "PAY NOW",
    payNowAria: "Pay order {invoice} with demo payment"
  },
  demoPay: {
    badge: "DEMO SIMULATION MODE",
    title: "DEMO PAYMENT TERMINAL",
    closeAria: "Close demo payment",
    invoice: "INVOICE",
    grandTotal: "GRAND TOTAL",
    method: "PAYMENT METHOD",
    qrisTitle: "QRIS / E-WALLET",
    qrisAlt: "Dummy QR code for demo payment",
    qrisInstruction: "Scan this dummy QR code with any e-wallet app to simulate payment. No real charge will be made.",
    vaTitle: "VIRTUAL ACCOUNT",
    vaInstruction: "Use this dummy virtual account number to simulate the transfer. No real money will be moved.",
    copy: "COPY",
    copied: "COPIED!",
    copyVaAria: "Copy virtual account number {number}",
    genericInstruction: "This is a demo payment simulation. No real charge will be made.",
    noRealCharge: "Simulation only - no real money is charged.",
    payNow: "PAY NOW (DEMO)",
    payLater: "PAY LATER",
    paying: "PROCESSING PAYMENT...",
    successTitle: "Demo Payment",
    successMsg: "Payment for {invoice} simulated successfully. Your order is now being packed.",
    failedTitle: "Demo Payment Failed",
    failedMsg: "Failed to simulate payment"
  },
  status: {
    all: "All",
    pending: "Unpaid",
    processing: "Packing",
    shipped: "Shipped",
    completed: "Completed",
    cancelled: "Cancelled",
    orderPending: "Unpaid",
    orderProcessing: "Packing",
    orderShipped: "In Transit",
    orderCompleted: "Order Completed",
    orderCancelled: "Cancelled"
  },
  auth: {
    loginTitle: "CRAYON CASE PASS",
    signIn: "SIGN IN",
    emailAddress: "Email Address",
    emailPlaceholder: "admin@crayoncase.id or demo@crayoncase.id",
    password: "Password",
    passwordPlaceholder: "Enter password (default: password123)",
    signingIn: "SIGNING IN...",
    signInBtn: "SIGN IN TO CRAYON//CASE →",
    quickAccounts: "⚡ Quick Test Accounts:",
    demoAdmin: "DEMO ADMIN",
    demoCrew: "DEMO CREW",
    newHere: "New to Crayon Case Merch?",
    createAccountLink: "CREATE AN ACCOUNT →",
    rights: "ALL RIGHTS RESERVED.",
    newFanClub: "NEW FAN CLUB",
    joinCrew: "JOIN CREW",
    free: "FREE",
    fullName: "Full Name",
    fullNamePlaceholder: "Your full name",
    phoneNumber: "Phone Number",
    phonePlaceholder: "08xxxxxxxxxx",
    address: "Delivery Address",
    addressPlaceholder: "City / Delivery Address",
    passwordMinPlaceholder: "Minimum 6 characters",
    confirmPassword: "Confirm Password",
    confirmPlaceholder: "Re-enter password",
    creatingAccount: "CREATING ACCOUNT...",
    createAccount: "CREATE ACCOUNT →",
    alreadyHave: "Already have an account?",
    signInArrow: "SIGN IN →",
    heroSignIn: "SIGN IN →",
    profile: {
      title: "Sign In Required",
      desc: "Please sign in to view your Crayon Case Crew profile.",
      staff: "CRAYON CASE STAFF",
      crew: "CRAYON CASE CREW",
      email: "EMAIL ADDRESS",
      phone: "PHONE / WHATSAPP",
      address: "DEFAULT SHIPPING ADDRESS",
      myOrders: "MY ORDERS",
      wishlistCount: "WISHLIST ({count})",
      bagCount: "BAG ({count})",
      openAdmin: "OPEN CRAYON CASE ADMIN PORTAL →",
      signOut: "SIGN OUT"
    },
    loginFailed: "Login failed. Please check your email and password.",
    registerFailed: "Registration failed. Please try again.",
    loginSuccess: "Login successful!",
    registerSuccess: "Registration successful!"
  },
  admin: {
    portalBrand: "CRAYON CASE PORTAL",
    portalBrandLegacy: "Store Management Portal",
    analytics: "ANALYTICS",
    overview: "Overview",
    storeManagement: "STORE MANAGEMENT",
    navOrders: "Orders",
    merchCatalog: "Merch Catalog",
    categories: "Categories",
    crewFans: "Crew & Fans",
    loggedInAs: "LOGGED IN AS",
    lightMode: "☀ LIGHT MODE",
    darkMode: "☾ DARK MODE",
    viewStore: "← VIEW STORE",
    signOut: "SIGN OUT",
    closeSidebar: "Close sidebar",
    adminMenu: "☰ ADMIN MENU",
    portalTagline: "CRAYON//CASE — OFFICIAL ADMIN PORTAL",
    last30Days: "LAST 30 DAYS",
    newMerch: "+ NEW MERCH",
    pageOrders: "ORDERS MANAGEMENT",
    pageProduct: "MERCH CATALOG",
    pageCategory: "CATEGORIES",
    pageUser: "CREW & FANS",
    pageOverview: "OVERVIEW",
    adminNavAria: "Admin navigation",
    legacy: {
      main: "Main",
      dashboard: "Dashboard",
      transactions: "Transactions",
      users: "Users",
      masterData: "Master Data",
      products: "Products",
      visitStore: "Visit Crayon Case Store",
      exit: "Exit"
    },
    dashboard: {
      totalRevenue: "TOTAL REVENUE",
      activeNonCancelled: "ACTIVE NON-CANCELLED",
      totalOrders: "TOTAL ORDERS",
      live: "LIVE",
      customerCheckouts: "CUSTOMER CHECKOUTS",
      merchCatalog: "MERCH CATALOG",
      active: "ACTIVE",
      unitsSold: "{count} UNITS SOLD",
      registeredFans: "REGISTERED FANS",
      crew: "CREW",
      fanClubMembers: "FAN CLUB MEMBERS",
      revenueTrend: "REVENUE TREND",
      revenueTrendSub: "CURRENT PERIOD VS PREVIOUS DROP CYCLE",
      current: "CURRENT",
      previous: "PREVIOUS",
      period: "PERIOD: {label}",
      currentColon: "CURRENT:",
      previousColon: "PREVIOUS:",
      weekShort: "W{number}",
      nowShort: "NOW",
      trendAria: "Revenue trend for the current and previous periods",
      pointAria: "{label}: Current {current}, Previous {previous}",
      salesByCategory: "SALES BY CATEGORY",
      shareUnits: "SHARE OF UNITS SOLD",
      shareAria: "Share of units sold by category",
      recentOrders: "RECENT ORDERS",
      updateInline: "UPDATE ORDER STATUS INLINE",
      viewAll: "VIEW ALL →",
      recentTableAria: "Recent orders table, scroll horizontally",
      colInvoice: "Invoice",
      colCustomer: "Customer",
      colTotal: "Total",
      colStatus: "Status",
      colDate: "Date",
      orderStatusAria: "Order status",
      noRecentOrders: "No recent orders recorded yet.",
      topMerch: "TOP MERCH",
      bestSelling: "BEST SELLING ITEMS",
      manage: "MANAGE →",
      noProducts: "No products yet.",
      other: "Other",
      fallbackApparel: "Apparel & Tees",
      fallbackMusic: "Music & Physical",
      fallbackAccessories: "Accessories & Picks",
      fallbackPosters: "Posters",
      toast: {
        statusUpdatedTitle: "Status Updated",
        statusUpdated: "Order {invoice} updated to {status}",
        errorTitle: "Error",
        updateFailed: "Failed to update status"
      }
    },
    category: {
      total: "TOTAL CATEGORIES",
      add: "+ ADD CATEGORY",
      tableAria: "Categories table, scroll horizontally",
      colId: "ID",
      colIcon: "Icon",
      colName: "Name",
      colSlug: "Slug",
      colDescription: "Description",
      colActions: "Actions",
      noCategories: "No categories found.",
      editTitle: "EDIT CATEGORY",
      newTitle: "NEW CATEGORY",
      closeForm: "Close category form",
      name: "Category Name",
      namePlaceholder: "e.g. Apparel & Tees",
      slug: "Slug",
      slugPlaceholder: "apparel-tees",
      iconUrl: "Icon URL",
      description: "Description",
      update: "UPDATE",
      create: "CREATE",
      toastTitle: "Category",
      created: "New category added successfully!",
      updated: "Category updated successfully!",
      deleted: "Category deleted",
      confirmDelete: "Are you sure you want to delete this category?",
      saveFailed: "Failed to save category",
      deleteFailed: "Failed to delete category",
      failedTitle: "Failed"
    },
    product: {
      searchPlaceholder: "Search merch by name...",
      totalLabel: "TOTAL:",
      itemsSuffix: "ITEMS",
      add: "+ ADD MERCH",
      tableAria: "Merch catalog table, scroll horizontally",
      colSku: "SKU",
      colPhoto: "Photo",
      colName: "Merch Name",
      colCategory: "Category",
      colPrice: "Price",
      colPromo: "Promo",
      colStock: "Stock",
      colSizes: "Sizes",
      colSold: "Sold",
      colFeatured: "Featured",
      colActions: "Actions",
      featuredDrop: "DROP",
      featuredStandard: "STD",
      noProducts: "No merch products found.",
      editTitle: "EDIT MERCH ITEM",
      newTitle: "ADD NEW MERCH",
      closeForm: "Close merch form",
      hasSizeVariants: "Has Size Variants",
      category: "Category",
      name: "Merch Name",
      priceLabel: "Price (Rp)",
      promoLabel: "Promo (Rp)",
      stockLabel: "Stock",
      imageUrl: "Image URL",
      imageUrlPlaceholder: "/images/merch/blackshirt-front.jpg or https://...",
      uploadPhoto: "UPLOAD PHOTO",
      uploading: "UPLOADING…",
      uploadMainAria: "Upload main photo",
      uploadHint: "JPG, JPEG, PNG, WEBP · Max. 5MB/photo. Local paths and URLs are still supported.",
      previewMainAlt: "Main image preview",
      galleryLabel: "Gallery images (one path per line)",
      uploadingGallery: "UPLOADING GALLERY…",
      uploadGallery: "+ UPLOAD GALLERY PHOTOS",
      uploadGalleryAria: "Upload gallery photos",
      previewGalleryAlt: "Gallery preview {number}",
      removeGalleryAria: "Remove gallery photo {number}",
      removeGallery: "DELETE {number}",
      description: "Description",
      highlightFeatured: "Highlight as Featured / Headliner Drop",
      saving: "SAVING…",
      updateMerch: "UPDATE MERCH",
      createMerch: "CREATE MERCH",
      upload: {
        uploadingMain: "Uploading main image…",
        mainUploaded: "Main image uploaded successfully.",
        mainUploadFailed: "Failed to upload main image.",
        photoTitle: "Photo Upload",
        galleryTitle: "Gallery Upload",
        failed: "Upload failed",
        galleryProgress: "Uploading gallery {current}/{total}…",
        galleryUploaded: "{uploaded}/{total} gallery photos uploaded successfully.",
        typeError: "Use JPG, JPEG, PNG, or WEBP images",
        sizeError: "Image must be at most 5MB and cannot be empty"
      },
      sizeRequiredError: "Select at least one size or disable Has Size Variants",
      sizeTitle: "Merch Sizes",
      toast: {
        catalogTitle: "Merch Catalog",
        updated: "Merch updated successfully!",
        created: "New merch added successfully!",
        deleted: "Merch deleted",
        saveFailed: "Failed to save merch",
        deleteFailed: "Failed to delete merch",
        confirmDelete: "Are you sure you want to delete this merch?",
        failedTitle: "Failed"
      }
    },
    transaction: {
      searchPlaceholder: "Search by invoice number or customer name...",
      statusLabel: "STATUS:",
      allStatus: "ALL STATUS",
      filterAria: "Filter order status",
      tableAria: "Orders table, scroll horizontally",
      colInvoice: "Invoice",
      colCustomer: "Customer",
      colAddress: "Shipping Address",
      colPayment: "Payment & Courier",
      colTracking: "Tracking Number",
      colGrandTotal: "Grand Total",
      colStatus: "Status",
      colActions: "Actions",
      detail: "DETAIL",
      status: "STATUS",
      noTransactions: "No transactions match the current filter.",
      updateTitle: "UPDATE ORDER STATUS",
      selectStatus: "Select Status",
      trackingNumberLabel: "Tracking Number / Nomor Resi",
      auto: "AUTO",
      autoAria: "Generate tracking number preview for this courier",
      autoTrackingHint: "Leave empty to auto-generate on the server based on the order courier.",
      shippedTrackingBadge: "SHIPPED",
      trackingPlaceholder: "e.g. JP1234567890 or JNE-001 234",
      trackingHint: "Optional. Letters, numbers, single spaces, and hyphens, max 100 characters.",
      trackingShippedHint: "Shown to buyers once shipped. You can still edit it to correct the number.",
      saveStatus: "SAVE STATUS",
      detailTitle: "ORDER TICKET DETAIL",
      closeStatusAria: "Close status form",
      closeDetailsAria: "Close order details",
      note: "NOTE",
      close: "CLOSE",
      confirmCancel: "Cancel this order and restore product stock?",
      toastStatusTitle: "Transaction Status",
      statusUpdated: "Transaction status updated successfully!",
      updateFailed: "Failed to change transaction status",
      failedTitle: "Failed"
    },
    user: {
      searchPlaceholder: "Search crew & fans by name or email...",
      totalUsers: "TOTAL USERS",
      tableAria: "Users table, scroll horizontally",
      colId: "ID",
      colName: "Name",
      colEmail: "Email",
      colPhone: "Phone",
      colAddress: "Address",
      colRole: "Role",
      colJoined: "Joined",
      noUsers: "No users found.",
      roleAdmin: "admin",
      roleUser: "user"
    }
  }
};
const id = {
  common: {
    merch: "MERCH",
    soldOut: "STOK HABIS",
    limitedDrop: "DROPS TERBATAS",
    lowStock: "STOK TIPIS: {count}",
    soldCount: "{count} TERJUAL",
    sizeLabel: "Ukuran: {size}",
    selectSize: "PILIH UKURAN",
    addToBag: "+ TAS",
    bag: "TAS",
    bagCount: "TAS ({count})",
    authRequired: "PERLU MASUK",
    close: "TUTUP",
    cancel: "BATAL",
    edit: "UBAH",
    delete: "HAPUS",
    home: "BERANDA",
    go: "CARI",
    clear: "HAPUS",
    stock: "STOK: {count}"
  },
  nav: {
    marquee: "★ CRAYON CASE // ARSIP MERCH RESMI ★ DROPS FISIK & PAKAIAN TERBATAS VOL. 01 ★ MUSIK / SENI / JIWA INDEPENDEN ★",
    bandHome: "BERANDA BAND",
    merchShop: "TOKO MERCH",
    shopHome: "Beranda Toko",
    allCatalog: "Semua Katalog",
    music: "Musik",
    story: "Cerita",
    tour: "Tur",
    merchShopArrow: "TOKO MERCH →",
    bandNavAria: "Navigasi band",
    shopNavAria: "Navigasi toko",
    homeAria: "Beranda band Crayon Case",
    mobileBandNav: "Navigasi band seluler",
    mobileStoreNav: "Navigasi toko seluler",
    musicArtMerch: "MUSIK / SENI / MERCH",
    categoryFilterAria: "Filter kategori merch",
    allMerch: "SEMUA MERCH",
    searchPlaceholder: "Cari kaos, kaset, CD, kartu pos...",
    clearSearch: "Hapus pencarian",
    find: "CARI",
    orders: "Pesanan",
    wishlist: "Wishlist",
    shoppingBag: "Tas Belanja",
    menuButton: "☰ MENU",
    signIn: "Masuk",
    signInUpper: "MASUK",
    crewProfile: "Profil Kru",
    myOrders: "Pesanan & Pelacakan Saya",
    savedWishlist: "Wishlist Tersimpan",
    savedWishlistCount: "Wishlist Tersimpan ({count})",
    adminPortal: "Portal Admin Crayon Case",
    signOut: "Keluar",
    joinFanClub: "Gabung Fan Club",
    login: "Masuk",
    menuTitle: "CRAYON CASE // MENU",
    closeMenu: "Tutup menu",
    searchAria: "Cari merch Crayon Case",
    searchPlaceholderMobile: "Cari merch Crayon Case...",
    profile: "Profil",
    languageLabel: "Bahasa",
    switchToId: "Ganti bahasa ke Indonesia",
    switchToEn: "Ganti bahasa ke Inggris"
  },
  theme: {
    switchToLight: "Ganti ke Mode Terang",
    switchToDark: "Ganti ke Mode Gelap",
    light: "TERANG",
    dark: "GELAP"
  },
  toast: {
    closeAria: "Tutup notifikasi",
    closeTitle: "Tutup"
  },
  validation: {
    phone: "Nomor telepon harus berupa 10-15 digit angka, dengan tanda + opsional di awal",
    formInvalid: "Nama wajib diisi, email harus valid, dan kata sandi minimal 6 karakter",
    passwordMismatch: "Konfirmasi kata sandi tidak cocok"
  },
  errors: {
    generic: "Terjadi kesalahan. Silakan coba lagi.",
    trackingNumberMax: "Nomor resi maksimal 100 karakter",
    trackingNumberFormat: "Nomor resi hanya boleh berisi huruf, angka, spasi tunggal, dan tanda hubung (-)",
    trackingGenerateFailed: "Gagal membuat nomor resi otomatis",
    demoPayNotPending: "Hanya pesanan berstatus pending yang dapat dibayar",
    demoPayForbidden: "Anda tidak memiliki akses ke pesanan ini",
    demoPayFailed: "Gagal memproses pembayaran pesanan",
    adminOnly: "Akses ditolak: Hanya admin yang diizinkan",
    reviewDuplicate: "Anda sudah mengulas produk ini. Hapus ulasan sebelumnya untuk menulis ulang.",
    reviewDeleteForbidden: "Anda tidak dapat menghapus ulasan ini",
    checkoutIncomplete: "Data pemesanan tidak lengkap (Nama, No HP, Alamat, dan Metode Pembayaran wajib diisi)",
    productDataInvalid: "Data produk tidak lengkap atau tidak valid",
    registerInvalid: "Data registrasi tidak lengkap atau format salah",
    invalidCredentials: "Email atau kata sandi tidak sesuai",
    emailPasswordRequired: "Email dan kata sandi wajib diisi",
    emailRegistered: "Email sudah terdaftar",
    uploadFolderUnavailable: "Folder upload tidak tersedia",
    productFormatInvalid: "Format data produk tidak valid",
    invalidFormat: "Format data tidak valid",
    authHeaderInvalid: "Format header Authorization tidak valid",
    clearCartFailed: "Gagal membersihkan keranjang",
    categoryCreateFailed: "Gagal membuat kategori baru. Pastikan slug belum digunakan.",
    productCreateFailed: "Gagal membuat produk baru",
    tokenCreateFailed: "Gagal membuat token akses",
    transactionCreateFailed: "Gagal membuat transaksi baru",
    reviewEligibilityFailed: "Gagal memeriksa kelayakan ulasan",
    stockCheckFailed: "Gagal memeriksa stok",
    productUpdateFailed: "Gagal memperbarui data produk",
    categoryUpdateFailed: "Gagal memperbarui kategori",
    quantityUpdateFailed: "Gagal memperbarui kuantitas",
    orderStatusStockFailed: "Gagal memperbarui status dan stok pesanan",
    productStockUpdateFailed: "Gagal memperbarui stok produk",
    usersFetchFailed: "Gagal mengambil daftar pengguna",
    productsFetchFailed: "Gagal mengambil daftar produk",
    transactionsFetchFailed: "Gagal mengambil daftar transaksi",
    categoriesFetchFailed: "Gagal mengambil data kategori",
    transactionsDataFetchFailed: "Gagal mengambil data transaksi",
    cartFetchFailed: "Gagal mengambil keranjang belanja",
    reviewsFetchFailed: "Gagal mengambil ulasan",
    passwordEncryptFailed: "Gagal mengenkripsi kata sandi",
    cartItemDeleteFailed: "Gagal menghapus item dari keranjang",
    categoryDeleteFailed: "Gagal menghapus kategori",
    productDeleteFailed: "Gagal menghapus produk",
    reviewDeleteFailed: "Gagal menghapus ulasan",
    transactionCompleteFailed: "Gagal menyelesaikan transaksi",
    accountSaveFailed: "Gagal menyimpan akun baru",
    imageSaveFailed: "Gagal menyimpan gambar",
    transactionItemSaveFailed: "Gagal menyimpan item transaksi",
    reviewSaveFailed: "Gagal menyimpan ulasan",
    imageSize: "Gambar harus berukuran maksimal 5MB dan tidak boleh kosong",
    imageType: "Gunakan gambar JPG, JPEG, PNG, atau WEBP",
    productIdRequired: "ID produk wajib disertakan",
    imageContentMismatch: "Isi file tidak sesuai dengan format gambar",
    cartItemNotFound: "Item keranjang tidak ditemukan",
    categoryOrSizeInvalid: "Kategori atau ukuran produk tidak valid",
    categoryHasProducts: "Kategori tidak dapat dihapus karena masih memiliki produk terkait",
    categoryNotFound: "Kategori tidak ditemukan",
    cartEmpty: "Keranjang belanja Anda masih kosong",
    quantityExceedsStock: "Kuantitas melebihi stok yang tersedia",
    quantityMin: "Kuantitas minimal 1",
    nameAddressRequired: "Nama dan alamat pengiriman wajib diisi",
    categoryNameRequired: "Nama kategori wajib diisi",
    reviewNotEligible: "Hanya pembeli dengan pesanan selesai yang dapat mengulas produk ini",
    userNotFound: "Pengguna tidak ditemukan",
    fileRequired: "Pilih gambar pada field file",
    productNotFound: "Produk tidak ditemukan",
    reviewRatingRequired: "Rating harus 1-5 dan komentar wajib diisi",
    invalidOrderStatus: "Status transaksi tidak valid",
    orderStatusRequired: "Status transaksi wajib diisi",
    tokenMissing: "Token otentikasi tidak ditemukan",
    tokenInvalid: "Token tidak valid atau telah kedaluwarsa",
    transactionNotFound: "Transaksi tidak ditemukan",
    reviewNotFound: "Ulasan tidak ditemukan",
    uploadInvalid: "Upload tidak valid atau melebihi batas 5MB",
    nameRequired: "Nama wajib diisi",
    emailInvalid: "Email harus berformat email valid",
    passwordMin: "Password minimal 6 karakter",
    selectSizeAgain: "Pilih ulang ukuran '{product}' dari halaman produk",
    insufficientStock: "Stok produk '{product}' tidak mencukupi (sisa {count})",
    restoreStockFailed: "Gagal mengembalikan stok produk",
    sizeRequired: "Pilih ukuran produk yang tersedia",
    totalQuantityExceedsStock: "Total kuantitas melebihi stok yang tersedia",
    cartAddFailed: "Gagal menambahkan produk ke keranjang",
    orderAlreadyCancelled: "Pesanan sudah dibatalkan",
    orderCannotCancel: "Hanya pesanan berstatus pending yang dapat dibatalkan"
  },
  footer: {
    dispatch: "KIRIMAN CRAYON CASE",
    neverMiss: "JANGAN LEWATKAN DROPS CRAYON CASE",
    subscribeDesc: "Dapatkan kabar tentang jadwal live Crayon Case, rilisan fisik, dan restock merch resmi.",
    emailPlaceholder: "Masukkan email untuk info tur & drops...",
    joinList: "GABUNG DAFTAR →",
    brandDesc: "Divisi Merch Crayon Case — Indonesia. Pakaian indie / alternatif resmi, rilisan fisik, dan koleksi seni.",
    merchCatalog: "Katalog Merch",
    allOfficialMerch: "Semua Merch Resmi",
    latestDrops: "Drops Terbaru",
    fanFavorites: "Favorit Penggemar",
    savedWishlist: "Wishlist Tersimpan",
    fanAccount: "Akun Penggemar",
    crewProfile: "Profil Kru",
    shoppingBag: "Tas Belanja",
    checkout: "Checkout",
    orderManifest: "Rincian Pesanan",
    crayonCase: "Crayon Case",
    bandHome: "Beranda Band",
    musicReleases: "Musik & Rilisan",
    tour: "Tur",
    signIn: "Masuk",
    joinFanClub: "Gabung Fan Club",
    adminPortal: "Portal Admin Crayon Case →",
    rights: "SEMUA HAK DILINDUNGI.",
    tagApparel: "PAKAIAN",
    tagPhysical: "FISIK",
    tagArt: "SENI",
    tagMusic: "MUSIK",
    toastSubscribed: "Berlangganan Info Drops Resmi Crayon Case //!"
  },
  band: {
    pageTitle: "Crayon Case — Arsip Resmi Band & Toko Merch",
    topLeft: "Musik / seni / komunitas independen",
    topRight: "Keraskan. Singgah sebentar. ↘",
    label: "SUARA DI LUAR GARIS",
    tagline: "Arsip Resmi Band & Toko Merch",
    description: "Crayon Case adalah grup musik independen asal Surabaya, Jawa Timur, Indonesia, yang berfokus pada noise pop dengan pengaruh shoegaze. Dibentuk pada 2023, grup ini terdiri dari dua anggota yang tampil dengan nama panggung Aiden dan fein.",
    heroAlt: "{name} — placeholder foto band",
    playLoud: "PUTAR KERAS ↘",
    theMerchShop: "TOKO MERCH →",
    figcaption: "FOTO BAND / ORANG-ORANG DI BALIK RIUH",
    storyEyebrow: "01 / CERITA KAMI",
    meet: "Kenali",
    listenNow: "DENGAR SEKARANG",
    viewTour: "LIHAT TUR",
    enterMerchShop: "MASUK TOKO MERCH →",
    profileAlt: "Anggota Crayon Case — placeholder foto",
    moreThanSetlist: "LEBIH DARI SETLIST.",
    pressPlayEyebrow: "02 / TEKAN PUTAR",
    songsTitle: "Lagu & sesi",
    archiveNote: "DARI ARSIP CRAYON CASE ↗",
    videoAria: "{title} di YouTube (membuka tab baru)",
    youtubeBadge: "0{index} / ▶ YOUTUBE",
    videoTag: "Video Musik Resmi",
    lyricVideoTag: "Video Lirik Resmi",
    linkedVideosOne: "{count} VIDEO TERHUBUNG · Tonton lagu & sesi di YouTube ↗",
    linkedVideosMany: "{count} VIDEO TERHUBUNG · Tonton lagu & sesi di YouTube ↗",
    releasesEyebrow: "03 / RAK REKAMAN",
    latestReleases: "Rilisan terbaru",
    releasesNote1: "Tempat untuk babak berikutnya.",
    releasesNote2: "Contoh rilisan — detail akan diumumkan.",
    albumAlt: "{title} — contoh karya",
    spotifyAria: "Dengarkan {title} di Spotify (membuka tab baru)",
    listenSpotify: "DENGAR DI SPOTIFY ↗",
    tourEyebrow: "04 / SAMPAI JUMPA DI KERAMAIAN",
    onTour: "Sedang tur",
    tourNote1: "Ruangan baru. Wajah akrab. Malam yang riuh.",
    tourNote2: "Tanggal dan lokasi akan diumumkan.",
    upcomingDates: "JADWAL TUR MENDATANG",
    tourCaption: "Jadwal tur sementara — tanggal dan lokasi belum dikonfirmasi",
    date: "Tanggal",
    city: "Kota",
    venue: "Lokasi",
    shopEyebrow: "05 / BAWA MUSIKNYA BERSAMAMU",
    shopTitle: "Belanja",
    shopDesc: "Kaos grafis, kaset, stiker & koleksi. Wujud fisik dari musik, langsung dari toko merch resmi.",
    exploreAllMerch: "JELAJAHI SEMUA MERCH →",
    loadingShelf: "MEMUAT RAK MERCH…",
    unableMerch: "Gagal memuat rak merch.",
    tryAgain: "COBA LAGI",
    officialMerch: "MERCH RESMI",
    merchComing: "Merch baru segera hadir. Cek lagi nanti."
  },
  shop: {
    breadcrumbAria: "Jejak navigasi",
    officialBandMerch: "MERCH RESMI BAND",
    indieAlt: "INDIE / ALTERNATIF",
    liveDrop: "DROPS LANGSUNG VOL. 01",
    heroDesc: "Rilisan fisik terbatas, kaos grafis, dan karya seni dari Crayon Case. Jelajahi arsip merch indie / alternatif resmi dan bawa musiknya bersamamu.",
    shopTheDrop: "BELANJA DROPS",
    fullCatalog: "KATALOG LENGKAP",
    liveReelSticker: "★ REEL LANGSUNG CRAYON CASE",
    liveReelTitle: "CRAYON CASE // REEL LANGSUNG & VISUAL",
    liveReelAria: "Reel langsung dan visual Crayon Case",
    teaserSoundAria: "Suara teaser",
    muted: "🔇 BISU",
    soundOn: "🔊 SUARA AKTIF",
    headliner: "KARYA UTAMA",
    dropVol: "DROPS VOL. 01",
    shopTheDropArrow: "BELANJA DROPS →",
    collection1Label: "PAKAIAN & KAOS",
    collection1Title: "KAOS GRAFIS",
    collection2Label: "MUSIK & FISIK",
    collection2Title: "KASET / CD",
    collection3Label: "AKSESORIS",
    collection3Title: "GANTUNGAN KUNCI",
    collection4Label: "KOLEKSI & CETAKAN",
    collection4Title: "SENI / STIKER",
    viewIndex: "{index} // LIHAT →",
    catalogTitle: "KATALOG MERCH BAND",
    catalogSub: "PAKAIAN // KASET // CD // SENI & AKSESORIS",
    allDrops: "Semua Drops",
    loadingCatalog: "Memuat drops merch Crayon Case...",
    noCategoryMerch: "Belum ada merch di kategori ini.",
    openArchive: "BUKA ARSIP MERCH LENGKAP →"
  },
  product: {
    catalogTitleFull: "CRAYON CASE // ARSIP MERCH RESMI",
    showingPrefix: "MENAMPILKAN",
    showingSuffix: "BARANG",
    openFilters: "⚙ FILTER & URUTKAN",
    closeFilters: "✕ TUTUP FILTER & URUTKAN",
    filterPanel: "Panel Filter",
    reset: "ATUR ULANG",
    keywordSearch: "Cari Kata Kunci",
    searchPlaceholder: "Kaos, kaset, CD, stiker...",
    categories: "Kategori",
    sortBy: "Urutkan",
    sortByLabel: "Urutkan:",
    sortLatest: "Terbaru",
    sortPopular: "Populer",
    sortPriceAsc: "Harga: Rendah → Tinggi",
    sortPriceDesc: "Harga: Tinggi → Rendah",
    priceRange: "Rentang Harga (Rp)",
    minPrice: "Min Rp",
    maxPrice: "Maks Rp",
    minPriceAria: "Harga minimum",
    maxPriceAria: "Harga maksimum",
    applyFilter: "TERAPKAN FILTER",
    clearAllFilters: "HAPUS SEMUA FILTER",
    searchResultsFor: 'HASIL PENCARIAN UNTUK: "{query}"',
    loadingCatalog: "Memuat katalog merch Crayon Case...",
    noMatches: "TIDAK ADA HASIL",
    noMerchFound: "Merch Tidak Ditemukan",
    noMerchDesc: "Coba cari dengan kata kunci lain atau atur ulang filter yang aktif.",
    resetFilters: "ATUR ULANG FILTER",
    catalogCrumb: "KATALOG",
    officialMerch: "MERCH RESMI",
    viewPhoto: "Lihat foto produk {number}",
    dropBadge: "-{percent}% DISKON",
    ratingAria: "{rating} dari 5 bintang",
    reviewsCount: "({count} ULASAN)",
    selectSizeEdition: "PILIH UKURAN / EDISI",
    selectedValue: "TERPILIH: {value}",
    spec1: "Rilisan Resmi Arsip Merch Crayon Case //.",
    spec2: "Rilisan fisik terbatas, pakaian, dan koleksi seni.",
    spec3: "Dikirim oleh Divisi Merch Crayon Case.",
    stockStatus: "STATUS STOK:",
    inStock: "TERSEDIA ({count} PCS)",
    lowStockLeft: "STOK TIPIS (SISA {count})",
    decreaseQtyAria: "Kurangi jumlah",
    increaseQtyAria: "Tambah jumlah",
    quantityAria: "Jumlah",
    addToBag: "TAMBAH KE TAS",
    inWishlist: "♥ DI WISHLIST",
    saveWishlist: "♡ SIMPAN KE WISHLIST",
    shareLink: "BAGIKAN TAUTAN",
    tabDescription: "Deskripsi",
    tabSpecs: "Spesifikasi & Ukuran",
    tabReviews: "Ulasan Penggemar ({count})",
    descFallback: "Rilisan Resmi Arsip Merch Crayon Case //.",
    descSub: "Bagian dari koleksi fisik, pakaian, dan seni resmi Crayon Case.",
    specSelectedSize: "UKURAN TERPILIH",
    specCategory: "KATEGORI",
    specLabel: "LABEL",
    specLabelValue: "CRAYON CASE // MERCH RESMI",
    metaStoreTitle: "CRAYON CASE // TOKO MERCH RESMI",
    toast: {
      loadFailed: "Gagal memuat detail produk",
      added: "{qty}x {name} masuk ke tas!",
      addedSimple: "{name} masuk ke tas!",
      addFailed: "Gagal menambahkan merch ke tas",
      signInFirst: "Masuk dulu untuk memasukkan merch ke tas!",
      linkCopied: "Tautan merch disalin ke clipboard!"
    }
  },
  reviews: {
    shareThoughts: "Bagikan pendapatmu",
    yourRating: "RATING KAMU",
    required: "(wajib)",
    ratingGroupAria: "Rating kamu",
    star: "bintang",
    stars: "bintang",
    yourReview: "ULASAN KAMU",
    placeholder: "Ceritakan pendapatmu tentang merch ini…",
    posting: "MENGIRIM…",
    postReview: "KIRIM ULASAN",
    alreadyReviewed: "KAMU SUDAH MENGULAS BARANG INI — TERIMA KASIH ATAS MASUKANMU.",
    onlyVerified: "HANYA PEMBELI TERVERIFIKASI DENGAN PESANAN SELESAI YANG DAPAT MENULIS ULASAN.",
    checkOrders: "CEK PESANAN SAYA →",
    loading: "MEMUAT ULASAN PENGGEMAR…",
    tryAgain: "COBA LAGI",
    noReviews: "BELUM ADA ULASAN — JADILAH YANG PERTAMA BERBAGI PENDAPAT.",
    verifiedBuyer: "PEMBELI TERVERIFIKASI",
    ratingAria: "{rating} dari 5 bintang",
    deleteByAria: "Hapus ulasan oleh {name}",
    deleting: "MENGHAPUS…",
    deleteReview: "HAPUS ULASAN",
    loadError: "Gagal memuat ulasan penggemar. Silakan coba lagi.",
    postError: "Gagal mengirim ulasan. Silakan coba lagi.",
    deleteError: "Gagal menghapus ulasan ini. Silakan coba lagi.",
    toastPosted: "Ulasan terkirim!",
    toastDeleted: "Ulasan dihapus",
    writeTitle: "TULIS ULASAN PENGGEMAR",
    closeAria: "Tutup modal ulasan",
    modalPlaceholder: "Bagaimana merch-mu? Bagikan pendapatmu kepada kru…",
    submitting: "MENGIRIM…",
    submit: "KIRIM ULASAN",
    postedToast: "Ulasan terkirim! Terima kasih atas masukannya.",
    submitError: "Gagal mengirim ulasan. Silakan coba lagi.",
    reviewed: "DIULAS ★ {rating}",
    writeReview: "TULIS ULASAN"
  },
  categoryGrid: {
    browseByCategory: "Jelajahi Kategori",
    allDrops: "SEMUA DROPS"
  },
  flashSale: {
    badge: "FLASH DROP",
    title: "Penawaran Terbatas",
    endsIn: "Berakhir dalam:",
    days: "H",
    hours: "J",
    minutes: "M",
    seconds: "D"
  },
  wishlist: {
    addToWishlist: "Tambah ke Wishlist",
    removeFromWishlist: "Hapus dari Wishlist",
    title: "DROPS TERSIMPAN",
    itemCount: "{count} BARANG",
    subtitle: "Pantau drops merch Crayon Case favoritmu dan pindahkan ke tas kapan saja.",
    clearAll: "HAPUS SEMUA",
    browseMore: "JELAJAHI LAINNYA →",
    emptyTitle: "Wishlist Kamu Kosong",
    emptyDesc: "Belum ada drops merch Crayon Case yang disimpan. Ketuk ikon hati pada barang untuk menyimpannya di sini!",
    discover: "TEMUKAN MERCH →",
    removeTitle: "Hapus dari wishlist",
    deleteItem: "Hapus barang",
    toast: {
      signInFirst: "Masuk dulu untuk memasukkan merch ke tas!",
      authTitle: "Autentikasi",
      addedTitle: "Tas Diperbarui",
      added: "{name} masuk ke tas!",
      addFailed: "Gagal menambahkan merch ke tas",
      updatedTitle: "Wishlist Diperbarui",
      addedWishlist: "Ditambahkan ke Wishlist: {name}",
      removedWishlist: "Dihapus dari Wishlist: {name}",
      cleared: "Wishlist telah dikosongkan",
      clearedTitle: "Wishlist Dikosongkan"
    }
  },
  cart: {
    title: "Keranjang",
    shoppingBag: "TAS BELANJA",
    authTitle: "Masuk Untuk Melihat Tas Kamu",
    authDesc: "Masuk ke akun Kru Crayon Case untuk mengelola merch tersimpan dan checkout.",
    signInNow: "MASUK SEKARANG →",
    emptyTitle: "Tas Kamu Kosong",
    emptyDesc: "Sepertinya kamu belum mengambil drops merch Crayon Case!",
    exploreMerch: "JELAJAHI MERCH →",
    yourBag: "TAS KAMU ({count})",
    addMore: "+ TAMBAH MERCH",
    removeTitle: "Hapus Barang",
    removeAria: "Hapus barang",
    decreaseAria: "Kurangi jumlah",
    increaseAria: "Tambah jumlah",
    orderManifest: "RINCIAN PESANAN",
    totalItems: "TOTAL BARANG",
    pcs: "{count} PCS",
    merchSubtotal: "SUBTOTAL MERCH",
    bonus: "BONUS",
    bonusValue: "DROPS MERCH RESMI",
    estSubtotal: "PERKIRAAN SUBTOTAL",
    checkout: "CHECKOUT",
    emptyToast: "Tasmu kosong. Silakan pilih merch dulu.",
    signInFirst: "Silakan masuk terlebih dahulu untuk belanja",
    addedSuccess: "Produk berhasil ditambahkan ke tas!",
    updateFailed: "Gagal mengubah kuantitas"
  },
  checkout: {
    bag: "TAS",
    title: "CHECKOUT",
    step1: "LANGKAH 01",
    shippingTitle: "Alamat Pengiriman & Kontak",
    recipientName: "Nama Lengkap Penerima",
    recipientPlaceholder: "Masukkan nama lengkap penerima",
    phoneLabel: "Telepon / WhatsApp",
    phonePlaceholder: "contoh: 081234567890",
    addressLabel: "Alamat Pengiriman Lengkap",
    addressPlaceholder: "Jalan, Gedung, Kota, Kode Pos",
    notesLabel: "Catatan Pengiriman (Opsional)",
    notesPlaceholder: "contoh: Titipkan ke satpam",
    step2: "LANGKAH 02",
    courierTitle: "Pilih Kurir Pengiriman",
    eta: "Estimasi: {eta}",
    courier1Name: "Kurir Ekspres (J&T Express)",
    courier1Eta: "1 - 2 hari kerja",
    courier2Name: "Hemat Standar (SiCepat Halo)",
    courier2Eta: "3 - 5 hari kerja",
    courier3Name: "Kargo & Barang Berat (JNE Trucking)",
    courier3Eta: "4 - 7 hari kerja",
    step3: "LANGKAH 03",
    paymentTitle: "Pilih Metode Pembayaran",
    pay1Name: "Transfer Bank / Virtual Account (BCA)",
    pay1Desc: "Verifikasi pembayaran otomatis 24/7 instan",
    pay2Name: "Kartu Kredit / Debit (VISA / MasterCard)",
    pay2Desc: "Checkout terenkripsi 3D-secure yang aman",
    pay3Name: "Dompet Digital / QRIS Bayar Instan",
    pay3Desc: "Pindai dan bayar instan dari aplikasi m-banking apa pun",
    pay4Name: "Bayar di Tempat (COD)",
    pay4Desc: "Bayar tunai langsung ke kurir saat barang tiba",
    itemsManifest: "Rincian Barang ({count})",
    paymentSummary: "RINGKASAN PEMBAYARAN",
    itemsSubtotal: "SUBTOTAL BARANG",
    shippingCost: "BIAYA PENGIRIMAN",
    serviceFee: "BIAYA LAYANAN",
    grandTotal: "TOTAL AKHIR",
    processingOrder: "MEMPROSES PESANAN...",
    placeOrder: "PESAN SEKARANG →",
    terms: "Dengan melakukan pemesanan, kamu menyetujui Ketentuan Toko Merch Resmi Crayon Case //.",
    toast: {
      authTitle: "Perlu Masuk",
      authMsg: "Silakan masuk untuk melanjutkan checkout",
      bagEmptyTitle: "Tas Kosong",
      bagEmptyMsg: "Tasmu kosong. Silakan tambah merch dulu.",
      requiredTitle: "Kolom Wajib",
      nameRequired: "Silakan masukkan nama lengkap penerima",
      addressRequired: "Silakan masukkan alamat pengiriman lengkap",
      successTitle: "Checkout Berhasil",
      successMsg: "Pesanan berhasil dibuat!\nNomor Invoice: {invoice}",
      errorTitle: "Kesalahan Checkout",
      failedTitle: "Checkout Gagal",
      failedMsg: "Gagal memproses pesanan",
      serverError: "Terjadi kesalahan server saat membuat pesanan"
    }
  },
  orders: {
    title: "PESANAN & PELACAKAN SAYA",
    orderManifest: "RINCIAN PESANAN",
    shopMore: "BELANJA DROPS LAINNYA →",
    loading: "Memuat rincian pesanan...",
    emptyBadge: "PESANAN KOSONG",
    emptyTitle: "Pesanan Tidak Ditemukan",
    emptyDesc: "Pesanan yang kamu buat akan muncul di sini sebagai tiket pengiriman Crayon Case yang dapat dilacak.",
    startShopping: "MULAI BELANJA →",
    qty: "JUMLAH",
    courier: "KURIR:",
    trackingLabel: "NOMOR RESI:",
    copy: "SALIN",
    copied: "TERSALIN!",
    copyTrackingAria: "Salin nomor resi {tracking}",
    payment: "PEMBAYARAN:",
    grandTotal: "TOTAL AKHIR",
    viewTicket: "LIHAT TIKET",
    cancelOrder: "BATALKAN PESANAN",
    cancelling: "MEMBATALKAN…",
    ticketTitle: "TIKET PENGIRIMAN CRAYON CASE",
    closeTicketModalAria: "Tutup modal tiket",
    statusLabel: "STATUS",
    shippingDestination: "Tujuan Pengiriman",
    note: "CATATAN",
    items: "Barang",
    productSubtotal: "SUBTOTAL PRODUK:",
    shippingWithMethod: "PENGIRIMAN ({method}):",
    serviceFee: "BIAYA LAYANAN:",
    grandTotalColon: "TOTAL AKHIR:",
    closeTicket: "TUTUP TIKET",
    confirmCancel: "Batalkan pesanan ini? Stok produk akan dikembalikan.",
    cancelSuccess: "Pesanan dibatalkan dan stok produk dikembalikan.",
    cancelFailed: "Gagal membatalkan pesanan",
    payNow: "BAYAR SEKARANG",
    payNowAria: "Bayar pesanan {invoice} dengan pembayaran demo"
  },
  demoPay: {
    badge: "MODE SIMULASI DEMO",
    title: "TERMINAL PEMBAYARAN DEMO",
    closeAria: "Tutup pembayaran demo",
    invoice: "INVOICE",
    grandTotal: "TOTAL AKHIR",
    method: "METODE PEMBAYARAN",
    qrisTitle: "QRIS / E-WALLET",
    qrisAlt: "Kode QR dummy untuk pembayaran demo",
    qrisInstruction: "Pindai kode QR dummy ini dengan aplikasi e-wallet apa pun untuk simulasi pembayaran. Tidak ada tagihan sungguhan.",
    vaTitle: "VIRTUAL ACCOUNT",
    vaInstruction: "Gunakan nomor virtual account dummy ini untuk simulasi transfer. Tidak ada uang sungguhan yang dipindahkan.",
    copy: "SALIN",
    copied: "TERSALIN!",
    copyVaAria: "Salin nomor virtual account {number}",
    genericInstruction: "Ini adalah simulasi pembayaran demo. Tidak ada tagihan sungguhan.",
    noRealCharge: "Hanya simulasi - tidak ada uang sungguhan yang ditagih.",
    payNow: "BAYAR SEKARANG (DEMO)",
    payLater: "BAYAR NANTI",
    paying: "MEMPROSES PEMBAYARAN...",
    successTitle: "Pembayaran Demo",
    successMsg: "Pembayaran untuk {invoice} berhasil disimulasikan. Pesanan kamu sedang dikemas.",
    failedTitle: "Pembayaran Demo Gagal",
    failedMsg: "Gagal mensimulasikan pembayaran"
  },
  status: {
    all: "Semua",
    pending: "Belum Bayar",
    processing: "Sedang Dikemas",
    shipped: "Dikirim",
    completed: "Selesai",
    cancelled: "Dibatalkan",
    orderPending: "Belum Bayar",
    orderProcessing: "Sedang Dikemas",
    orderShipped: "Sedang Dikirim",
    orderCompleted: "Pesanan Selesai",
    orderCancelled: "Dibatalkan"
  },
  auth: {
    loginTitle: "CRAYON CASE PASS",
    signIn: "MASUK",
    emailAddress: "Alamat Email",
    emailPlaceholder: "admin@crayoncase.id atau demo@crayoncase.id",
    password: "Kata Sandi",
    passwordPlaceholder: "Masukkan kata sandi (bawaan: password123)",
    signingIn: "MEMASUKKAN...",
    signInBtn: "MASUK KE CRAYON//CASE →",
    quickAccounts: "⚡ Akun Uji Cepat:",
    demoAdmin: "DEMO ADMIN",
    demoCrew: "DEMO KRU",
    newHere: "Baru di Merch Crayon Case?",
    createAccountLink: "BUAT AKUN →",
    rights: "SEMUA HAK DILINDUNGI.",
    newFanClub: "FAN CLUB BARU",
    joinCrew: "GABUNG KRU",
    free: "GRATIS",
    fullName: "Nama Lengkap",
    fullNamePlaceholder: "Nama lengkap kamu",
    phoneNumber: "Nomor Telepon",
    phonePlaceholder: "08xxxxxxxxxx",
    address: "Alamat Pengiriman",
    addressPlaceholder: "Kota / Alamat Pengiriman",
    passwordMinPlaceholder: "Minimal 6 karakter",
    confirmPassword: "Konfirmasi Kata Sandi",
    confirmPlaceholder: "Masukkan ulang kata sandi",
    creatingAccount: "MEMBUAT AKUN...",
    createAccount: "BUAT AKUN →",
    alreadyHave: "Sudah punya akun?",
    signInArrow: "MASUK →",
    heroSignIn: "MASUK →",
    profile: {
      title: "Perlu Masuk",
      desc: "Silakan masuk untuk melihat profil Kru Crayon Case.",
      staff: "STAF CRAYON CASE",
      crew: "KRU CRAYON CASE",
      email: "ALAMAT EMAIL",
      phone: "TELEPON / WHATSAPP",
      address: "ALAMAT PENGIRIMAN UTAMA",
      myOrders: "PESANAN SAYA",
      wishlistCount: "WISHLIST ({count})",
      bagCount: "TAS ({count})",
      openAdmin: "BUKA PORTAL ADMIN CRAYON CASE →",
      signOut: "KELUAR"
    },
    loginFailed: "Gagal login. Silakan periksa kembali email dan kata sandi Anda.",
    registerFailed: "Gagal mendaftar. Silakan coba kembali.",
    loginSuccess: "Berhasil masuk!",
    registerSuccess: "Registrasi berhasil!"
  },
  admin: {
    portalBrand: "PORTAL CRAYON CASE",
    portalBrandLegacy: "Portal Manajemen Toko",
    analytics: "ANALITIK",
    overview: "Ringkasan",
    storeManagement: "MANAJEMEN TOKO",
    navOrders: "Pesanan",
    merchCatalog: "Katalog Merch",
    categories: "Kategori",
    crewFans: "Kru & Penggemar",
    loggedInAs: "MASUK SEBAGAI",
    lightMode: "☀ MODE TERANG",
    darkMode: "☾ MODE GELAP",
    viewStore: "← LIHAT TOKO",
    signOut: "KELUAR",
    closeSidebar: "Tutup sidebar",
    adminMenu: "☰ MENU ADMIN",
    portalTagline: "CRAYON//CASE — PORTAL ADMIN RESMI",
    last30Days: "30 HARI TERAKHIR",
    newMerch: "+ MERCH BARU",
    pageOrders: "MANAJEMEN PESANAN",
    pageProduct: "KATALOG MERCH",
    pageCategory: "KATEGORI",
    pageUser: "KRU & PENGGEMAR",
    pageOverview: "RINGKASAN",
    adminNavAria: "Navigasi admin",
    legacy: {
      main: "Utama",
      dashboard: "Dasbor",
      transactions: "Transaksi",
      users: "Pengguna",
      masterData: "Data Master",
      products: "Produk",
      visitStore: "Kunjungi Toko Crayon Case",
      exit: "Keluar"
    },
    dashboard: {
      totalRevenue: "TOTAL PENDAPATAN",
      activeNonCancelled: "AKTIF NON-BATAL",
      totalOrders: "TOTAL PESANAN",
      live: "LANGSUNG",
      customerCheckouts: "CHECKOUT PELANGGAN",
      merchCatalog: "KATALOG MERCH",
      active: "AKTIF",
      unitsSold: "{count} UNIT TERJUAL",
      registeredFans: "PENGGEMAR TERDAFTAR",
      crew: "KRU",
      fanClubMembers: "ANGGOTA FAN CLUB",
      revenueTrend: "TREN PENDAPATAN",
      revenueTrendSub: "PERIODE SAAT INI VS SIKLUS DROPS SEBELUMNYA",
      current: "SAAT INI",
      previous: "SEBELUMNYA",
      period: "PERIODE: {label}",
      currentColon: "SAAT INI:",
      previousColon: "SEBELUMNYA:",
      weekShort: "M{number}",
      nowShort: "KINI",
      trendAria: "Tren pendapatan untuk periode saat ini dan sebelumnya",
      pointAria: "{label}: Saat ini {current}, Sebelumnya {previous}",
      salesByCategory: "PENJUALAN PER KATEGORI",
      shareUnits: "PANGSA UNIT TERJUAL",
      shareAria: "Pangsa unit terjual per kategori",
      recentOrders: "PESANAN TERBARU",
      updateInline: "PERBARUI STATUS PESANAN LANGSUNG",
      viewAll: "LIHAT SEMUA →",
      recentTableAria: "Tabel pesanan terbaru, gulir horizontal",
      colInvoice: "Invoice",
      colCustomer: "Pelanggan",
      colTotal: "Total",
      colStatus: "Status",
      colDate: "Tanggal",
      orderStatusAria: "Status pesanan",
      noRecentOrders: "Belum ada pesanan tercatat.",
      topMerch: "MERCH TERATAS",
      bestSelling: "BARANG TERLARIS",
      manage: "KELOLA →",
      noProducts: "Belum ada produk.",
      other: "Lainnya",
      fallbackApparel: "Pakaian & Kaos",
      fallbackMusic: "Musik & Fisik",
      fallbackAccessories: "Aksesoris & Picks",
      fallbackPosters: "Poster",
      toast: {
        statusUpdatedTitle: "Status Diperbarui",
        statusUpdated: "Pesanan {invoice} diperbarui ke {status}",
        errorTitle: "Kesalahan",
        updateFailed: "Gagal memperbarui status"
      }
    },
    category: {
      total: "TOTAL KATEGORI",
      add: "+ TAMBAH KATEGORI",
      tableAria: "Tabel kategori, gulir horizontal",
      colId: "ID",
      colIcon: "Ikon",
      colName: "Nama",
      colSlug: "Slug",
      colDescription: "Deskripsi",
      colActions: "Aksi",
      noCategories: "Kategori tidak ditemukan.",
      editTitle: "UBAH KATEGORI",
      newTitle: "KATEGORI BARU",
      closeForm: "Tutup form kategori",
      name: "Nama Kategori",
      namePlaceholder: "contoh: Pakaian & Kaos",
      slug: "Slug",
      slugPlaceholder: "apparel-tees",
      iconUrl: "URL Ikon",
      description: "Deskripsi",
      update: "PERBARUI",
      create: "BUAT",
      toastTitle: "Kategori",
      created: "Kategori baru berhasil ditambahkan!",
      updated: "Kategori berhasil diperbarui!",
      deleted: "Kategori dihapus",
      confirmDelete: "Yakin ingin menghapus kategori ini?",
      saveFailed: "Gagal menyimpan kategori",
      deleteFailed: "Gagal menghapus kategori",
      failedTitle: "Gagal"
    },
    product: {
      searchPlaceholder: "Cari merch berdasarkan nama...",
      totalLabel: "TOTAL:",
      itemsSuffix: "BARANG",
      add: "+ TAMBAH MERCH",
      tableAria: "Tabel katalog merch, gulir horizontal",
      colSku: "SKU",
      colPhoto: "Foto",
      colName: "Nama Merch",
      colCategory: "Kategori",
      colPrice: "Harga",
      colPromo: "Promo",
      colStock: "Stok",
      colSizes: "Ukuran",
      colSold: "Terjual",
      colFeatured: "Unggulan",
      colActions: "Aksi",
      featuredDrop: "DROP",
      featuredStandard: "STD",
      noProducts: "Produk merch tidak ditemukan.",
      editTitle: "UBAH BARANG MERCH",
      newTitle: "TAMBAH MERCH BARU",
      closeForm: "Tutup form merch",
      hasSizeVariants: "Punya Varian Ukuran",
      category: "Kategori",
      name: "Nama Merch",
      priceLabel: "Harga (Rp)",
      promoLabel: "Promo (Rp)",
      stockLabel: "Stok",
      imageUrl: "URL Gambar",
      imageUrlPlaceholder: "/images/merch/blackshirt-front.jpg atau https://...",
      uploadPhoto: "UNGGAH FOTO",
      uploading: "MENGUNGGAH…",
      uploadMainAria: "Unggah foto utama",
      uploadHint: "JPG, JPEG, PNG, WEBP · Maks. 5MB/foto. Path lokal dan URL tetap didukung.",
      previewMainAlt: "Pratinjau gambar utama",
      galleryLabel: "Gambar galeri (satu path per baris)",
      uploadingGallery: "MENGUNGGAH GALERI…",
      uploadGallery: "+ UNGGAH FOTO GALERI",
      uploadGalleryAria: "Unggah foto galeri",
      previewGalleryAlt: "Pratinjau galeri {number}",
      removeGalleryAria: "Hapus foto galeri {number}",
      removeGallery: "HAPUS {number}",
      description: "Deskripsi",
      highlightFeatured: "Tandai sebagai Unggulan / Headliner Drop",
      saving: "MENYIMPAN…",
      updateMerch: "PERBARUI MERCH",
      createMerch: "BUAT MERCH",
      upload: {
        uploadingMain: "Mengunggah gambar utama…",
        mainUploaded: "Gambar utama berhasil diunggah.",
        mainUploadFailed: "Gagal mengunggah gambar utama.",
        photoTitle: "Unggah Foto",
        galleryTitle: "Unggah Galeri",
        failed: "Unggah gagal",
        galleryProgress: "Mengunggah galeri {current}/{total}…",
        galleryUploaded: "{uploaded}/{total} foto galeri berhasil diunggah.",
        typeError: "Gunakan gambar JPG, JPEG, PNG, atau WEBP",
        sizeError: "Gambar harus berukuran maksimal 5MB dan tidak boleh kosong"
      },
      sizeRequiredError: "Pilih setidaknya satu ukuran atau nonaktifkan Punya Varian Ukuran",
      sizeTitle: "Ukuran Merch",
      toast: {
        catalogTitle: "Katalog Merch",
        updated: "Merch berhasil diperbarui!",
        created: "Merch baru berhasil ditambahkan!",
        deleted: "Merch dihapus",
        saveFailed: "Gagal menyimpan merch",
        deleteFailed: "Gagal menghapus merch",
        confirmDelete: "Yakin ingin menghapus merch ini?",
        failedTitle: "Gagal"
      }
    },
    transaction: {
      searchPlaceholder: "Cari berdasarkan nomor invoice atau nama pelanggan...",
      statusLabel: "STATUS:",
      allStatus: "SEMUA STATUS",
      filterAria: "Filter status pesanan",
      tableAria: "Tabel pesanan, gulir horizontal",
      colInvoice: "Invoice",
      colCustomer: "Pelanggan",
      colAddress: "Alamat Pengiriman",
      colPayment: "Pembayaran & Kurir",
      colTracking: "Nomor Resi",
      colGrandTotal: "Total Akhir",
      colStatus: "Status",
      colActions: "Aksi",
      detail: "DETAIL",
      status: "STATUS",
      noTransactions: "Tidak ada transaksi sesuai filter saat ini.",
      updateTitle: "PERBARUI STATUS PESANAN",
      selectStatus: "Pilih Status",
      trackingNumberLabel: "Nomor Resi / Tracking Number",
      auto: "AUTO",
      autoAria: "Buat pratinjau nomor resi untuk kurir ini",
      autoTrackingHint: "Kosongkan untuk auto-generate otomatis dari server sesuai kurir.",
      shippedTrackingBadge: "DIKIRIM",
      trackingPlaceholder: "contoh: JP1234567890 atau JNE-001 234",
      trackingHint: "Opsional. Huruf, angka, spasi tunggal, dan tanda hubung, maks. 100 karakter.",
      trackingShippedHint: "Ditampilkan ke pembeli saat dikirim. Tetap bisa diedit untuk memperbaiki nomor resi.",
      saveStatus: "SIMPAN STATUS",
      detailTitle: "DETAIL TIKET PESANAN",
      closeStatusAria: "Tutup form status",
      closeDetailsAria: "Tutup detail pesanan",
      note: "CATATAN",
      close: "TUTUP",
      confirmCancel: "Batalkan pesanan ini dan kembalikan stok produk?",
      toastStatusTitle: "Status Transaksi",
      statusUpdated: "Status transaksi berhasil diperbarui!",
      updateFailed: "Gagal mengubah status transaksi",
      failedTitle: "Gagal"
    },
    user: {
      searchPlaceholder: "Cari kru & penggemar berdasarkan nama atau email...",
      totalUsers: "TOTAL PENGGUNA",
      tableAria: "Tabel pengguna, gulir horizontal",
      colId: "ID",
      colName: "Nama",
      colEmail: "Email",
      colPhone: "Telepon",
      colAddress: "Alamat",
      colRole: "Peran",
      colJoined: "Bergabung",
      noUsers: "Pengguna tidak ditemukan.",
      roleAdmin: "admin",
      roleUser: "user"
    }
  }
};
const LOCALE_COOKIE = "crayon_locale";
const dictionaries = { en, id };
const resolveKey = (source, key) => {
  return key.split(".").reduce((acc, part) => {
    if (acc && typeof acc === "object" && part in acc) {
      return acc[part];
    }
    return void 0;
  }, source);
};
const normalizeMessage = (raw) => raw.replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
const ERROR_KEY_MAP = {
  // Auth
  "Email sudah terdaftar": "errors.emailRegistered",
  "Email dan kata sandi wajib diisi": "errors.emailPasswordRequired",
  "Email atau kata sandi tidak sesuai": "errors.invalidCredentials",
  "Nama wajib diisi": "errors.nameRequired",
  "Email harus berformat email valid": "errors.emailInvalid",
  "Password minimal 6 karakter": "errors.passwordMin",
  "Nomor telepon harus berupa 10-15 digit angka, dengan tanda + opsional di awal": "validation.phone",
  "Data registrasi tidak lengkap atau format salah": "errors.registerInvalid",
  "Akun tidak ditemukan": "errors.userNotFound",
  // Reviews
  "Only buyers with completed orders can review this product": "errors.reviewNotEligible",
  "Anda sudah mengulas produk ini. Hapus ulasan sebelumnya untuk menulis ulang.": "errors.reviewDuplicate",
  "Rating harus 1-5 dan komentar wajib diisi": "errors.reviewRatingRequired",
  "Anda tidak dapat menghapus ulasan ini": "errors.reviewDeleteForbidden",
  "Ulasan tidak ditemukan": "errors.reviewNotFound",
  // Orders / checkout / cancel
  "Order is already cancelled": "errors.orderAlreadyCancelled",
  "Only pending orders can be cancelled": "errors.orderCannotCancel",
  "Keranjang belanja Anda masih kosong": "errors.cartEmpty",
  "Data pemesanan tidak lengkap (Nama, No HP, Alamat, dan Metode Pembayaran wajib diisi)": "errors.checkoutIncomplete",
  "Nama dan alamat pengiriman wajib diisi": "errors.nameAddressRequired",
  "Transaksi tidak ditemukan": "errors.transactionNotFound",
  "Gagal memperbarui status dan stok pesanan": "errors.orderStatusStockFailed",
  "Gagal mengembalikan stok produk": "errors.restoreStockFailed",
  "Nomor resi maksimal 100 karakter": "errors.trackingNumberMax",
  "Nomor resi hanya boleh berisi huruf, angka, spasi tunggal, dan tanda -": "errors.trackingNumberFormat",
  "Gagal membuat nomor resi otomatis": "errors.trackingGenerateFailed",
  "Hanya pesanan berstatus pending yang dapat dibayar": "errors.demoPayNotPending",
  "Anda tidak memiliki akses ke pesanan ini": "errors.demoPayForbidden",
  "Gagal memproses pembayaran pesanan": "errors.demoPayFailed",
  // Cart
  "Gagal menambahkan produk ke keranjang": "errors.cartAddFailed",
  "ID produk wajib disertakan": "errors.productIdRequired",
  "Pilih ukuran produk yang tersedia": "errors.sizeRequired",
  "Total kuantitas melebihi stok yang tersedia": "errors.totalQuantityExceedsStock",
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
  "Gagal membuat kategori baru. Pastikan slug belum digunakan.": "errors.categoryCreateFailed",
  "Kategori tidak ditemukan": "errors.categoryNotFound",
  "Format data tidak valid": "errors.invalidFormat",
  "Gagal memperbarui kategori": "errors.categoryUpdateFailed",
  "Kategori tidak dapat dihapus karena masih memiliki produk terkait": "errors.categoryHasProducts",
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
  "Gambar harus berukuran maksimal 5MB dan tidak boleh kosong": "errors.imageSize",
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
  "Gagal membuat token akses": "errors.tokenCreateFailed"
};
const NORMALIZED_ERROR_KEYS = Object.fromEntries(
  Object.entries(ERROR_KEY_MAP).map(([message, key]) => [
    normalizeMessage(message),
    key
  ])
);
const extractRawError = (input) => {
  if (!input) return "";
  if (typeof input === "string") return input;
  if (typeof input === "object") {
    const source = input;
    const candidates = [
      source.data?.error,
      source.data?.message,
      source.response?._data?.error,
      source.response?._data?.message,
      source.error,
      source.message
    ];
    const found = candidates.find(
      (value) => typeof value === "string" && value.trim().length > 0
    );
    return found || "";
  }
  return "";
};
const useLocale = () => {
  const cookie = useCookie(LOCALE_COOKIE, {
    default: () => "en",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    path: "/"
  });
  const locale = computed({
    get: () => cookie.value === "id" ? "id" : "en",
    set: (value) => {
      cookie.value = value === "id" ? "id" : "en";
    }
  });
  const setLocale = (next) => {
    locale.value = next === "id" ? "id" : "en";
  };
  const toggleLocale = () => {
    setLocale(locale.value === "en" ? "id" : "en");
  };
  const dateLocale = computed(() => locale.value === "id" ? "id-ID" : "en-US");
  const t = (key, params) => {
    const active = dictionaries[locale.value];
    let value = resolveKey(active, key);
    if (typeof value !== "string") {
      value = resolveKey(dictionaries.en, key);
    }
    if (typeof value !== "string") {
      return key;
    }
    if (!params) return value;
    return value.replace(
      /\{(\w+)\}/g,
      (match, name) => params[name] !== void 0 && params[name] !== null ? String(params[name]) : match
    );
  };
  const translateError = (input, fallbackKey = "errors.generic") => {
    const raw = normalizeMessage(extractRawError(input));
    if (!raw) return t(fallbackKey);
    const mappedKey = NORMALIZED_ERROR_KEYS[raw];
    if (mappedKey) return t(mappedKey);
    const sizeMatch = raw.match(
      /^Pilih ulang ukuran '(.+)' dari halaman produk$/
    );
    if (sizeMatch) {
      return t("errors.selectSizeAgain", { product: sizeMatch[1] });
    }
    const stockMatch = raw.match(
      /^Stok produk '(.+)' tidak mencukupi \(sisa (\d+)\)$/
    );
    if (stockMatch) {
      return t("errors.insufficientStock", {
        product: stockMatch[1],
        count: stockMatch[2]
      });
    }
    return raw;
  };
  useHead(() => ({
    htmlAttrs: {
      lang: locale.value === "id" ? "id" : "en"
    }
  }));
  return {
    locale,
    dateLocale,
    t,
    setLocale,
    toggleLocale,
    translateError
  };
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "TheToast",
  __ssrInlineRender: true,
  setup(__props) {
    const { toasts } = useToast();
    const { t } = useLocale();
    const getAccentBg = (type) => {
      switch (type) {
        case "success":
          return "bg-[#86EFAC]";
        case "error":
          return "bg-[#FDA4AF]";
        case "warning":
          return "bg-[#FDE047]";
        default:
          return "bg-[#7DD3FC]";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "fixed top-4 left-4 right-4 sm:top-5 sm:left-auto sm:right-5 z-[99999] flex flex-col gap-3 sm:max-w-sm sm:w-full pointer-events-none",
        "aria-live": "polite"
      }, _attrs))}><!--[-->`);
      ssrRenderList(unref(toasts), (toast) => {
        _push(`<div class="nb-card pointer-events-auto flex items-stretch overflow-hidden"><div class="${ssrRenderClass([getAccentBg(toast.type), "w-3 flex-shrink-0 border-r-[3px] border-[var(--border-main)]"])}"></div><div class="flex-1 min-w-0 p-3 sm:p-3.5 flex items-start justify-between gap-3"><div class="min-w-0 [overflow-wrap:anywhere]">`);
        if (toast.title) {
          _push(`<h4 class="font-display text-xs uppercase tracking-wider text-[var(--text-main)] mb-0.5">${ssrInterpolate(toast.title)}</h4>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<p class="text-xs font-medium text-[var(--text-main)] whitespace-pre-line leading-snug">${ssrInterpolate(toast.message)}</p></div><button type="button" class="flex-shrink-0 w-11 h-11 md:w-6 md:h-6 border-2 border-[var(--border-main)] bg-[var(--bg-muted)] hover:bg-[#6C9CE6] hover:text-[#0F172A] flex items-center justify-center font-bold text-xs transition-colors"${ssrRenderAttr("title", unref(t)("toast.closeTitle"))}${ssrRenderAttr("aria-label", unref(t)("toast.closeAria"))}> ✕ </button></div></div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TheToast.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const useApi = () => {
  const config = /* @__PURE__ */ useRuntimeConfig();
  const baseURL2 = config.public.apiBase || "/api";
  const getHeaders = (customHeaders = {}) => {
    const token = useCookie("crayon_case_token").value;
    const headers = {
      "Content-Type": "application/json",
      ...customHeaders
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
  };
  const apiFetch = async (endpoint, options = {}) => {
    const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const normalizedBase = baseURL2.replace(/\/$/, "");
    const prefix = normalizedBase.endsWith("/api") && /^\/api(?:\/|\?|$)/.test(path) ? normalizedBase.slice(0, -4) : normalizedBase;
    const url = `${prefix}${path}`;
    const headers = getHeaders(options.headers || {});
    if (typeof FormData !== "undefined" && options.body instanceof FormData) {
      delete headers["Content-Type"];
    }
    return await $fetch(url, {
      ...options,
      headers
    });
  };
  const get = async (endpoint, options = {}) => {
    return apiFetch(endpoint, { ...options, method: "GET" });
  };
  const post = async (endpoint, body, options = {}) => {
    return apiFetch(endpoint, { ...options, method: "POST", body });
  };
  const put = async (endpoint, body, options = {}) => {
    return apiFetch(endpoint, { ...options, method: "PUT", body });
  };
  const del = async (endpoint, options = {}) => {
    return apiFetch(endpoint, { ...options, method: "DELETE" });
  };
  return {
    baseURL: baseURL2,
    apiFetch,
    getHeaders,
    get,
    post,
    put,
    delete: del
  };
};
const useAuthStore = defineStore("auth", () => {
  const { apiFetch } = useApi();
  const { t, translateError } = useLocale();
  const tokenCookie = useCookie("crayon_case_token", {
    maxAge: 60 * 60 * 24 * 7,
    // 7 hari
    sameSite: "lax"
  });
  const userCookie = useCookie("crayon_case_user", {
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "lax"
  });
  const token = ref(tokenCookie.value || null);
  const user = ref(userCookie.value || null);
  const loading = ref(false);
  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.role === "admin");
  const setAuth = (newToken, newUser) => {
    token.value = newToken;
    user.value = newUser;
    tokenCookie.value = newToken;
    userCookie.value = newUser;
  };
  const login = async (credentials) => {
    loading.value = true;
    try {
      const res = await apiFetch("/auth/login", {
        method: "POST",
        body: credentials
      });
      setAuth(res.token, res.user);
      return { success: true, message: t("auth.loginSuccess"), user: res.user };
    } catch (err) {
      const msg = translateError(err, "auth.loginFailed");
      return {
        success: false,
        message: msg,
        errorSource: err,
        errorFallbackKey: "auth.loginFailed"
      };
    } finally {
      loading.value = false;
    }
  };
  const register = async (data) => {
    loading.value = true;
    try {
      const res = await apiFetch("/auth/register", {
        method: "POST",
        body: data
      });
      setAuth(res.token, res.user);
      return { success: true, message: t("auth.registerSuccess"), user: res.user };
    } catch (err) {
      const msg = translateError(err, "auth.registerFailed");
      return {
        success: false,
        message: msg,
        errorSource: err,
        errorFallbackKey: "auth.registerFailed"
      };
    } finally {
      loading.value = false;
    }
  };
  const logout = () => {
    token.value = null;
    user.value = null;
    tokenCookie.value = null;
    userCookie.value = null;
    navigateTo("/login");
  };
  const fetchMe = async () => {
    if (!token.value) return;
    try {
      const res = await apiFetch("/auth/me");
      if (res?.user) {
        user.value = res.user;
        userCookie.value = res.user;
      }
    } catch (err) {
      logout();
    }
  };
  return {
    token,
    user,
    loading,
    isAuthenticated,
    isAdmin,
    login,
    register,
    logout,
    fetchMe
  };
});
const useCartStore = defineStore("cart", () => {
  const { apiFetch } = useApi();
  const { t, translateError } = useLocale();
  const authStore = useAuthStore();
  const toast = useToast();
  const items = ref([]);
  const loading = ref(false);
  const subtotal = ref(0);
  const totalCount = computed(() => {
    return items.value.reduce((acc, item) => acc + item.quantity, 0);
  });
  const totalAmount = computed(() => {
    return items.value.reduce((acc, item) => {
      const price = item.product.discount_price > 0 ? item.product.discount_price : item.product.price;
      return acc + price * item.quantity;
    }, 0);
  });
  const fetchCart = async () => {
    if (!authStore.isAuthenticated) {
      items.value = [];
      subtotal.value = 0;
      return;
    }
    loading.value = true;
    try {
      const res = await apiFetch("/cart");
      items.value = res.data || [];
      subtotal.value = res.subtotal || 0;
    } catch (err) {
      console.error("Error fetching cart:", err);
    } finally {
      loading.value = false;
    }
  };
  const addToCart = async (productId, quantity = 1, size = "") => {
    if (!authStore.isAuthenticated) {
      navigateTo("/login");
      return { success: false, message: t("cart.signInFirst") };
    }
    loading.value = true;
    try {
      const res = await apiFetch("/cart", {
        method: "POST",
        body: { product_id: productId, quantity, size }
      });
      await fetchCart();
      return { success: true, message: t("cart.addedSuccess") };
    } catch (err) {
      const msg = translateError(err, "errors.cartAddFailed");
      return { success: false, message: msg };
    } finally {
      loading.value = false;
    }
  };
  const updateQuantity = async (itemId, newQty) => {
    if (newQty < 1) return;
    try {
      await apiFetch(`/cart/${itemId}`, {
        method: "PUT",
        body: { quantity: newQty }
      });
      await fetchCart();
    } catch (err) {
      console.error("Error updating quantity:", err);
      toast.error(translateError(err, "cart.updateFailed"), t("cart.title"));
    }
  };
  const removeItem = async (itemId) => {
    try {
      await apiFetch(`/cart/${itemId}`, {
        method: "DELETE"
      });
      await fetchCart();
    } catch (err) {
      console.error("Error deleting cart item:", err);
    }
  };
  const clearCart = () => {
    items.value = [];
    subtotal.value = 0;
  };
  return {
    items,
    loading,
    subtotal,
    totalCount,
    totalAmount,
    totalPrice: totalAmount,
    fetchCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart
  };
});
const useTheme = () => {
  const theme = useState("crayon-case-theme", () => "dark");
  const isDark = computed(() => theme.value === "dark");
  const applyTheme = (mode) => {
    theme.value = mode;
  };
  const initTheme = () => {
    return;
  };
  const toggleTheme = () => {
    applyTheme(isDark.value ? "light" : "dark");
  };
  return {
    theme,
    isDark,
    initTheme,
    toggleTheme,
    applyTheme
  };
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "app",
  __ssrInlineRender: true,
  setup(__props) {
    useAuthStore();
    useCartStore();
    useTheme();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLayout = __nuxt_component_0;
      const _component_NuxtPage = __nuxt_component_1;
      const _component_TheToast = _sfc_main$3;
      _push(ssrRenderComponent(_component_NuxtLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="min-h-screen flex flex-col justify-between font-sans"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtPage, null, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_TheToast, null, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "min-h-screen flex flex-col justify-between font-sans" }, [
                createVNode(_component_NuxtPage),
                createVNode(_component_TheToast)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {
  __name: "nuxt-error-page",
  __ssrInlineRender: true,
  props: {
    error: Object
  },
  setup(__props) {
    const props = __props;
    const _error = props.error;
    const status = Number(_error.statusCode || 500);
    const is404 = status === 404;
    const statusText = _error.statusMessage ?? (is404 ? "Page Not Found" : "Internal Server Error");
    const description = _error.message || _error.toString();
    const stack = void 0;
    const _Error404 = defineAsyncComponent(() => import('./error-404-B8GLy7cM.mjs'));
    const _Error = defineAsyncComponent(() => import('./error-500-Z9NqVcOb.mjs'));
    const ErrorTemplate = is404 ? _Error404 : _Error;
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(ErrorTemplate), mergeProps({ status: unref(status), statusText: unref(statusText), statusCode: unref(status), statusMessage: unref(statusText), description: unref(description), stack: unref(stack) }, _attrs), null, _parent));
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/nuxt-error-page.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "nuxt-root",
  __ssrInlineRender: true,
  setup(__props) {
    const IslandRenderer = () => null;
    const nuxtApp = useNuxtApp();
    nuxtApp.deferHydration();
    nuxtApp.ssrContext.url;
    const SingleRenderer = false;
    provide(PageRouteSymbol, useRoute());
    nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup", []);
    const error = /* @__PURE__ */ useError();
    const abortRender = error.value && !nuxtApp.ssrContext.error;
    function invokeAppErrorHandler(err, target, info) {
      const errorHandler = nuxtApp.vueApp.config.errorHandler;
      if (errorHandler && !errorHandler.__nuxt_default) {
        try {
          errorHandler(err, target, info);
        } catch (handlerError) {
          console.error("[nuxt] Error in `app.config.errorHandler`", handlerError);
        }
      }
    }
    onErrorCaptured((err, target, info) => {
      nuxtApp.hooks.callHook("vue:error", err, target, info).catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
      {
        const p = nuxtApp.runWithContext(() => showError(err));
        onServerPrefetch(() => p);
        invokeAppErrorHandler(err, target, info);
        return false;
      }
    });
    const islandContext = nuxtApp.ssrContext.islandContext;
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderSuspense(_push, {
        default: () => {
          if (unref(abortRender)) {
            _push(`<div></div>`);
          } else if (unref(error)) {
            _push(ssrRenderComponent(unref(_sfc_main$1), { error: unref(error) }, null, _parent));
          } else if (unref(islandContext)) {
            _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
          } else if (unref(SingleRenderer)) {
            ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
          } else {
            _push(ssrRenderComponent(unref(_sfc_main$2), null, null, _parent));
          }
        },
        _: 1
      });
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/nuxt-root.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
let entry;
{
  entry = async function createNuxtAppServer(ssrContext) {
    const vueApp = createApp(_sfc_main);
    const nuxt = createNuxtApp({ vueApp, ssrContext });
    try {
      await applyPlugins(nuxt, plugins);
      await nuxt.hooks.callHook("app:created", vueApp);
    } catch (error) {
      await nuxt.hooks.callHook("app:error", error);
      nuxt.payload.error ||= createError(error);
    }
    if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) {
      throw new Error("skipping render");
    }
    return vueApp;
  };
}
const entry_default = ((ssrContext) => entry(ssrContext));

export { useAuthStore as a, useCartStore as b, useToast as c, useLocale as d, entry_default as default, useApi as e, useTheme as f, useRoute as g, useRouter as h, useCookie as i, encodeRoutePath as j, useNuxtApp as k, useRuntimeConfig as l, nuxtLinkDefaults as m, navigateTo as n, resolveRouteObject as r, useHead as u };
//# sourceMappingURL=server.mjs.map
