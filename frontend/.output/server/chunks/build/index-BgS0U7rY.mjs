import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrRenderStyle, ssrRenderComponent, ssrRenderClass } from 'vue/server-renderer';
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
    const { formatRupiah, formatDate } = useFormat();
    useToast();
    const { t } = useLocale();
    const stats = ref({
      total_revenue: 0,
      total_transactions: 0,
      total_products: 0,
      total_users: 0
    });
    const recentTransactions = ref([]);
    const products = ref([]);
    const revenueTrend = ref([
      { label: "W1", current: 0, previous: 0 },
      { label: "W2", current: 0, previous: 0 },
      { label: "W3", current: 0, previous: 0 },
      { label: "W4", current: 0, previous: 0 },
      { label: "W5", current: 0, previous: 0 },
      { label: "W6", current: 0, previous: 0 },
      { label: "NOW", current: 0, previous: 0 }
    ]);
    const activeTrendIndex = ref(null);
    const trendLabel = (raw) => {
      if (raw === "NOW") return t("admin.dashboard.nowShort");
      const week = raw.match(/^W(\d+)$/);
      if (week) return t("admin.dashboard.weekShort", { number: week[1] });
      return raw;
    };
    const chartPoints = computed(() => {
      const pts = revenueTrend.value;
      const maxVal = Math.max(
        1,
        ...pts.map((p) => Math.max(p.current || 0, p.previous || 0))
      );
      const xStart = 50;
      const xEnd = 610;
      const yBottom = 180;
      const yTop = 34;
      const step = pts.length > 1 ? (xEnd - xStart) / (pts.length - 1) : 0;
      return pts.map((p, idx) => {
        const x = Math.round(xStart + idx * step);
        const currVal = p.current || 0;
        const prevVal = p.previous || 0;
        const currY = Math.round(yBottom - currVal / maxVal * (yBottom - yTop));
        const prevY = Math.round(yBottom - prevVal / maxVal * (yBottom - yTop));
        return {
          label: trendLabel(p.label),
          current: currVal,
          previous: prevVal,
          x,
          currY,
          prevY
        };
      });
    });
    const activeTrendPoint = computed(() => {
      if (activeTrendIndex.value === null) return null;
      return chartPoints.value[activeTrendIndex.value] || null;
    });
    const currentPolylinePoints = computed(() => {
      return chartPoints.value.map((p) => `${p.x},${p.currY}`).join(" ");
    });
    const previousPolylinePoints = computed(() => {
      return chartPoints.value.map((p) => `${p.x},${p.prevY}`).join(" ");
    });
    const areaPolygonPoints = computed(() => {
      if (chartPoints.value.length === 0) return "";
      const first = chartPoints.value[0];
      const last = chartPoints.value[chartPoints.value.length - 1];
      return `${first.x},180 ${currentPolylinePoints.value} ${last.x},180`;
    });
    const circumference = 2 * Math.PI * 42;
    const bandColors = ["#FDE047", "#7DD3FC", "#86EFAC", "#FDA4AF"];
    const totalSoldCount = computed(() => {
      return products.value.reduce((acc, p) => acc + (p.sold_count || 0), 0);
    });
    const topProducts = computed(() => {
      return [...products.value].sort((a, b) => (b.sold_count || 0) - (a.sold_count || 0)).slice(0, 5);
    });
    const donutSegments = computed(() => {
      var _a;
      const map = /* @__PURE__ */ new Map();
      for (const p of products.value) {
        const catName = ((_a = p.category) == null ? void 0 : _a.name) || t("admin.dashboard.other");
        const sold = Math.max(1, p.sold_count || 1);
        map.set(catName, (map.get(catName) || 0) + sold);
      }
      let entries = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
      if (entries.length === 0) {
        return [
          { name: t("admin.dashboard.fallbackApparel"), percent: 40, color: bandColors[0], dash: circumference * 0.4, offset: 0 },
          { name: t("admin.dashboard.fallbackMusic"), percent: 25, color: bandColors[1], dash: circumference * 0.25, offset: circumference * 0.4 },
          { name: t("admin.dashboard.fallbackAccessories"), percent: 20, color: bandColors[2], dash: circumference * 0.2, offset: circumference * 0.65 },
          { name: t("admin.dashboard.fallbackPosters"), percent: 15, color: bandColors[3], dash: circumference * 0.15, offset: circumference * 0.85 }
        ];
      }
      if (entries.length > 4) {
        const topThree = entries.slice(0, 3);
        const otherSum = entries.slice(3).reduce((acc, [, val]) => acc + val, 0);
        entries = [...topThree, [t("admin.dashboard.other"), otherSum]];
      }
      const total = entries.reduce((acc, [, val]) => acc + val, 0);
      const raw = entries.map(([name, val]) => {
        const exact = val / total * 100;
        const floored = Math.floor(exact);
        return { name, val, floored, remainder: exact - floored };
      });
      let remaining = 100 - raw.reduce((acc, item) => acc + item.floored, 0);
      const byRemainder = [...raw].map((item, idx) => ({ idx, remainder: item.remainder })).sort((a, b) => b.remainder - a.remainder);
      const percents = raw.map((item) => item.floored);
      for (let i = 0; i < remaining; i++) {
        percents[byRemainder[i % byRemainder.length].idx] += 1;
      }
      let cumulativeOffset = 0;
      return raw.map((item, idx) => {
        const ratio = item.val / total;
        const dash = ratio * circumference;
        const seg = {
          name: item.name,
          percent: percents[idx],
          color: bandColors[idx % bandColors.length],
          dash,
          offset: cumulativeOffset
        };
        cumulativeOffset += dash;
        return seg;
      });
    });
    const statusLabel = (status) => {
      switch (status) {
        case "pending":
          return t("status.orderPending");
        case "processing":
          return t("status.orderProcessing");
        case "shipped":
          return t("status.orderShipped");
        case "completed":
          return t("status.orderCompleted");
        case "cancelled":
          return t("status.orderCancelled");
        default:
          return status;
      }
    };
    const getStatusSelectClass = (status) => {
      switch (status) {
        case "pending":
          return "bg-[#FDE047] text-[#0F172A]";
        case "processing":
          return "bg-[#7DD3FC] text-[#0F172A]";
        case "shipped":
          return "bg-[#6C9CE6] text-[#0F172A]";
        case "completed":
          return "bg-[#86EFAC] text-[#0F172A]";
        case "cancelled":
          return "bg-[#FDA4AF] text-[#0F172A]";
        default:
          return "bg-[var(--bg-surface)] text-[var(--text-main)]";
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"><div class="nb-card bg-[#FDE047] text-[#0F172A] p-5 flex flex-col justify-between gap-3"><div class="flex items-start justify-between gap-2"><span class="font-mono text-[11px] font-bold uppercase text-[#0F172A]">${ssrInterpolate(unref(t)("admin.dashboard.totalRevenue"))}</span><span class="bg-[#86EFAC] text-[#0F172A] border-2 border-[var(--border-main)] font-mono text-[10px] font-bold px-2 py-0.5"> +18.4% </span></div><div class="flex flex-wrap items-end justify-between gap-2"><div class="min-w-0"><h2 class="font-mono text-2xl font-bold tracking-tight [overflow-wrap:anywhere]">${ssrInterpolate(unref(formatRupiah)(unref(stats).total_revenue))}</h2><p class="font-mono text-[10px] text-[#0F172A] mt-1">${ssrInterpolate(unref(t)("admin.dashboard.activeNonCancelled"))}</p></div><svg class="w-20 h-10 flex-shrink-0" viewBox="0 0 80 36" fill="none"><polyline points="2,30 16,24 30,27 44,15 58,18 76,5" stroke="#0F172A" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"></polyline></svg></div></div><div class="nb-card bg-[#7DD3FC] text-[#0F172A] p-5 flex flex-col justify-between gap-3"><div class="flex items-start justify-between gap-2"><span class="font-mono text-[11px] font-bold uppercase text-[#0F172A]">${ssrInterpolate(unref(t)("admin.dashboard.totalOrders"))}</span><span class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] font-mono text-[10px] font-bold px-2 py-0.5">${ssrInterpolate(unref(t)("admin.dashboard.live"))}</span></div><div class="flex flex-wrap items-end justify-between gap-2"><div><h2 class="font-mono text-3xl font-bold tracking-tight">${ssrInterpolate(unref(stats).total_transactions)}</h2><p class="font-mono text-[10px] text-[#0F172A] mt-1">${ssrInterpolate(unref(t)("admin.dashboard.customerCheckouts"))}</p></div><svg class="w-20 h-10 flex-shrink-0" viewBox="0 0 80 36" fill="none"><polyline points="2,28 18,20 34,22 50,12 64,14 76,6" stroke="#0F172A" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"></polyline></svg></div></div><div class="nb-card bg-[#86EFAC] text-[#0F172A] p-5 flex flex-col justify-between gap-3"><div class="flex items-start justify-between gap-2"><span class="font-mono text-[11px] font-bold uppercase text-[#0F172A]">${ssrInterpolate(unref(t)("admin.dashboard.merchCatalog"))}</span><span class="bg-[#7DD3FC] text-[#0F172A] border-2 border-[var(--border-main)] font-mono text-[10px] font-bold px-2 py-0.5">${ssrInterpolate(unref(t)("admin.dashboard.active"))}</span></div><div class="flex flex-wrap items-end justify-between gap-2"><div><h2 class="font-mono text-3xl font-bold tracking-tight">${ssrInterpolate(unref(stats).total_products)}</h2><p class="font-mono text-[10px] text-[#0F172A] mt-1">${ssrInterpolate(unref(t)("admin.dashboard.unitsSold", { count: unref(totalSoldCount) }))}</p></div><svg class="w-20 h-10 flex-shrink-0" viewBox="0 0 80 36" fill="none"><polyline points="2,26 16,28 32,16 48,19 62,10 76,8" stroke="#0F172A" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"></polyline></svg></div></div><div class="nb-card bg-[#FDA4AF] text-[#0F172A] p-5 flex flex-col justify-between gap-3"><div class="flex items-start justify-between gap-2"><span class="font-mono text-[11px] font-bold uppercase text-[#0F172A]">${ssrInterpolate(unref(t)("admin.dashboard.registeredFans"))}</span><span class="bg-[#6C9CE6] text-[#0F172A] border-2 border-[var(--border-main)] font-mono text-[10px] font-bold px-2 py-0.5">${ssrInterpolate(unref(t)("admin.dashboard.crew"))}</span></div><div class="flex flex-wrap items-end justify-between gap-2"><div><h2 class="font-mono text-3xl font-bold tracking-tight">${ssrInterpolate(unref(stats).total_users)}</h2><p class="font-mono text-[10px] text-[#0F172A] mt-1">${ssrInterpolate(unref(t)("admin.dashboard.fanClubMembers"))}</p></div><svg class="w-20 h-10 flex-shrink-0" viewBox="0 0 80 36" fill="none"><polyline points="2,32 20,25 36,20 52,16 66,11 76,4" stroke="#0F172A" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"></polyline></svg></div></div></div><div class="grid grid-cols-1 lg:grid-cols-12 gap-6"><div class="lg:col-span-8 nb-card p-4 sm:p-6 space-y-4"><div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-[3px] border-[var(--border-main)]"><div><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(t)("admin.dashboard.revenueTrend"))}</h3><p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.dashboard.revenueTrendSub"))}</p></div><div class="flex flex-wrap items-center gap-4 font-mono text-[10px] font-bold"><span class="flex items-center gap-1.5"><span class="w-3 h-3 bg-[#6C9CE6] border border-[var(--border-main)] inline-block"></span> ${ssrInterpolate(unref(t)("admin.dashboard.current"))}</span><span class="flex items-center gap-1.5"><span class="w-4 border-t-2 border-dashed border-[#86EFAC] inline-block"></span> ${ssrInterpolate(unref(t)("admin.dashboard.previous"))}</span></div></div><div class="w-full min-w-0 relative">`);
      if (unref(activeTrendPoint)) {
        _push(`<div class="mb-3 sm:mb-0 sm:absolute sm:top-2 sm:right-2 z-10 bg-[var(--bg-surface)] border-[3px] border-[var(--border-main)] shadow-[3px_3px_0px_var(--shadow-btn)] px-3 py-2 font-mono text-[11px] space-y-1 pointer-events-none"><div class="font-bold uppercase text-[var(--text-main)] border-b border-[var(--border-main)]/30 pb-1">${ssrInterpolate(unref(t)("admin.dashboard.period", { label: unref(activeTrendPoint).label }))}</div><div class="flex items-center justify-between gap-4"><span class="text-[#6C9CE6] font-bold">${ssrInterpolate(unref(t)("admin.dashboard.currentColon"))}</span><span class="font-bold">${ssrInterpolate(unref(formatRupiah)(unref(activeTrendPoint).current))}</span></div><div class="flex items-center justify-between gap-4"><span class="text-[#16A34A] dark:text-[#86EFAC] font-bold">${ssrInterpolate(unref(t)("admin.dashboard.previousColon"))}</span><span class="font-bold">${ssrInterpolate(unref(formatRupiah)(unref(activeTrendPoint).previous))}</span></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<svg class="w-full h-auto lg:h-64" viewBox="0 0 640 220" fill="none" role="img"${ssrRenderAttr("aria-label", unref(t)("admin.dashboard.trendAria"))}><line x1="40" y1="30" x2="620" y2="30" stroke="var(--border-main)" stroke-opacity="0.18" stroke-width="1"></line><line x1="40" y1="80" x2="620" y2="80" stroke="var(--border-main)" stroke-opacity="0.18" stroke-width="1"></line><line x1="40" y1="130" x2="620" y2="130" stroke="var(--border-main)" stroke-opacity="0.18" stroke-width="1"></line><line x1="40" y1="180" x2="620" y2="180" stroke="var(--border-main)" stroke-width="2"></line><polygon${ssrRenderAttr("points", unref(areaPolygonPoints))} fill="#6C9CE6" fill-opacity="0.35"></polygon><polyline${ssrRenderAttr("points", unref(previousPolylinePoints))} stroke="#86EFAC" stroke-width="2.5" stroke-dasharray="6 5"></polyline><polyline${ssrRenderAttr("points", unref(currentPolylinePoints))} stroke="var(--border-main)" stroke-width="3.5" stroke-linejoin="miter"></polyline><!--[-->`);
      ssrRenderList(unref(chartPoints), (pt, idx) => {
        _push(`<g>`);
        if (unref(activeTrendIndex) === idx) {
          _push(`<line${ssrRenderAttr("x1", pt.x)} y1="30"${ssrRenderAttr("x2", pt.x)} y2="180" stroke="var(--border-main)" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="4 3"></line>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<circle${ssrRenderAttr("cx", pt.x)}${ssrRenderAttr("cy", pt.prevY)} r="4" fill="#86EFAC" stroke="var(--border-main)" stroke-width="2"></circle><circle${ssrRenderAttr("cx", pt.x)}${ssrRenderAttr("cy", pt.currY)}${ssrRenderAttr("r", unref(activeTrendIndex) === idx ? 7 : 5)}${ssrRenderAttr("fill", unref(activeTrendIndex) === idx ? "#FDE047" : "#6C9CE6")} stroke="var(--border-main)" stroke-width="2.5"></circle><circle${ssrRenderAttr("cx", pt.x)}${ssrRenderAttr("cy", pt.currY)} r="20" fill="transparent" class="cursor-pointer outline-none" tabindex="0"${ssrRenderAttr("aria-label", unref(t)("admin.dashboard.pointAria", { label: pt.label, current: unref(formatRupiah)(pt.current), previous: unref(formatRupiah)(pt.previous) }))}></circle><text${ssrRenderAttr("x", pt.x)} y="202" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="Space Mono, monospace">${ssrInterpolate(pt.label)}</text></g>`);
      });
      _push(`<!--]--></svg></div></div><div class="lg:col-span-4 nb-card p-4 sm:p-6 flex flex-col justify-between space-y-4"><div class="pb-3 border-b-[3px] border-[var(--border-main)]"><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(t)("admin.dashboard.salesByCategory"))}</h3><p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.dashboard.shareUnits"))}</p></div><div class="flex items-center justify-center py-2"><svg class="w-full max-w-44 h-auto" viewBox="0 0 120 120" role="img"${ssrRenderAttr("aria-label", unref(t)("admin.dashboard.shareAria"))}><circle cx="60" cy="60" r="42" fill="none" stroke="var(--bg-muted)" stroke-width="20"></circle><!--[-->`);
      ssrRenderList(unref(donutSegments), (seg) => {
        _push(`<circle cx="60" cy="60" r="42" fill="none"${ssrRenderAttr("stroke", seg.color)} stroke-width="20"${ssrRenderAttr("stroke-dasharray", `${seg.dash} ${circumference - seg.dash}`)}${ssrRenderAttr("stroke-dashoffset", -seg.offset)} transform="rotate(-90 60 60)"></circle>`);
      });
      _push(`<!--]--><circle cx="60" cy="60" r="31" fill="var(--bg-surface)" stroke="var(--border-main)" stroke-width="2.5"></circle><text x="60" y="58" text-anchor="middle" fill="var(--text-main)" font-size="12" font-weight="bold" font-family="Space Mono, monospace"> 100% </text><text x="60" y="72" text-anchor="middle" fill="var(--text-muted)" font-size="8" font-family="Space Mono, monospace">${ssrInterpolate(unref(t)("common.merch"))}</text></svg></div><div class="space-y-2 font-mono text-xs"><!--[-->`);
      ssrRenderList(unref(donutSegments), (seg) => {
        _push(`<div class="flex items-center justify-between gap-2 bg-[var(--bg-muted)] border-2 border-[var(--border-main)] px-2.5 py-1.5"><div class="flex items-center gap-2 min-w-0"><span class="w-3 h-3 border border-[var(--border-main)] flex-shrink-0" style="${ssrRenderStyle({ backgroundColor: seg.color })}"></span><span class="font-bold truncate">${ssrInterpolate(seg.name)}</span></div><span class="shrink-0 font-bold">${ssrInterpolate(seg.percent)}%</span></div>`);
      });
      _push(`<!--]--></div></div></div><div class="grid grid-cols-1 xl:grid-cols-12 gap-6"><div class="xl:col-span-8 nb-card overflow-hidden"><div class="p-4 sm:p-5 border-b-[3px] border-[var(--border-main)] flex flex-wrap items-center justify-between gap-3"><div><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(t)("admin.dashboard.recentOrders"))}</h3><p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.dashboard.updateInline"))}</p></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/transaksi",
        class: "nb-btn-white px-3.5 py-1.5 text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("admin.dashboard.viewAll"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("admin.dashboard.viewAll")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="nb-table-scroll w-full overflow-x-auto text-xs" tabindex="0" role="region"${ssrRenderAttr("aria-label", unref(t)("admin.dashboard.recentTableAria"))}><table class="w-full min-w-[640px] text-left border-collapse"><thead class="bg-[var(--bg-muted)] border-b-[3px] border-[var(--border-main)] font-mono text-[11px] uppercase"><tr><th class="p-3.5 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.dashboard.colInvoice"))}</th><th class="p-3.5">${ssrInterpolate(unref(t)("admin.dashboard.colCustomer"))}</th><th class="p-3.5 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.dashboard.colTotal"))}</th><th class="p-3.5 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.dashboard.colStatus"))}</th><th class="p-3.5 whitespace-nowrap">${ssrInterpolate(unref(t)("admin.dashboard.colDate"))}</th></tr></thead><tbody class="divide-y-2 divide-[var(--border-main)]/20"><!--[-->`);
      ssrRenderList(unref(recentTransactions), (trx) => {
        _push(`<tr class="hover:bg-[var(--bg-muted)]/50 transition-colors"><td class="p-3.5 font-mono font-bold whitespace-nowrap">${ssrInterpolate(trx.invoice_number)}</td><td class="p-3.5"><div class="font-bold">${ssrInterpolate(trx.customer_name)}</div><div class="font-mono text-[10px] text-[var(--text-muted)]">${ssrInterpolate(trx.customer_phone)}</div></td><td class="p-3.5 font-mono font-bold whitespace-nowrap">${ssrInterpolate(unref(formatRupiah)(trx.grand_total))}</td><td class="p-3.5"><select${ssrRenderAttr("value", trx.status)}${ssrRenderAttr("aria-label", unref(t)("admin.dashboard.orderStatusAria"))} class="${ssrRenderClass([getStatusSelectClass(trx.status), "min-h-11 md:min-h-0 border-2 border-[var(--border-main)] font-mono text-[11px] font-bold uppercase px-2 py-1 cursor-pointer focus:outline-none"])}"><option value="pending" class="bg-[#FDE047] text-[#0F172A]">${ssrInterpolate(statusLabel("pending"))}</option><option value="processing" class="bg-[#7DD3FC] text-[#0F172A]">${ssrInterpolate(statusLabel("processing"))}</option><option value="shipped" class="bg-[#6C9CE6] text-[#0F172A]">${ssrInterpolate(statusLabel("shipped"))}</option><option value="completed" class="bg-[#86EFAC] text-[#0F172A]">${ssrInterpolate(statusLabel("completed"))}</option><option value="cancelled" class="bg-[#FDA4AF] text-[#0F172A]">${ssrInterpolate(statusLabel("cancelled"))}</option></select></td><td class="p-3.5 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap">${ssrInterpolate(unref(formatDate)(trx.created_at))}</td></tr>`);
      });
      _push(`<!--]-->`);
      if (unref(recentTransactions).length === 0) {
        _push(`<tr><td colspan="5" class="p-8 text-center font-mono text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.dashboard.noRecentOrders"))}</td></tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</tbody></table></div></div><div class="xl:col-span-4 nb-card overflow-hidden"><div class="p-4 sm:p-5 border-b-[3px] border-[var(--border-main)] flex flex-wrap items-center justify-between gap-3"><div><h3 class="font-display text-base uppercase">${ssrInterpolate(unref(t)("admin.dashboard.topMerch"))}</h3><p class="font-mono text-[11px] text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.dashboard.bestSelling"))}</p></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/product",
        class: "nb-btn-white px-3 py-1.5 text-xs"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("admin.dashboard.manage"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("admin.dashboard.manage")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="divide-y-2 divide-[var(--border-main)]/20 p-4 space-y-3"><!--[-->`);
      ssrRenderList(unref(topProducts), (p) => {
        _push(`<div class="pt-3 first:pt-0 flex flex-wrap items-center justify-between gap-3 text-xs"><div class="flex flex-1 items-center gap-3 min-w-0"><img${ssrRenderAttr("src", p.image_url)}${ssrRenderAttr("alt", p.name)} class="w-11 h-11 object-cover border-2 border-[var(--border-main)] bg-[var(--bg-muted)] flex-shrink-0"><div class="min-w-0"><p class="font-bold truncate">${ssrInterpolate(p.name)}</p><p class="font-mono text-[10px] text-[var(--text-muted)]"> CC-${ssrInterpolate(String(p.id).padStart(3, "0"))} \u2022 ${ssrInterpolate(unref(t)("common.soldCount", { count: p.sold_count || 0 }))}</p></div></div><span class="font-mono font-bold flex-shrink-0">${ssrInterpolate(unref(formatRupiah)(p.discount_price > 0 ? p.discount_price : p.price))}</span></div>`);
      });
      _push(`<!--]-->`);
      if (unref(topProducts).length === 0) {
        _push(`<div class="py-8 text-center font-mono text-xs text-[var(--text-muted)]">${ssrInterpolate(unref(t)("admin.dashboard.noProducts"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BgS0U7rY.mjs.map
