import { _ as __nuxt_component_0 } from './nuxt-link-DV2LXsCM.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrRenderList } from 'vue/server-renderer';
import { d as useLocale, u as useHead, e as useApi } from './server.mjs';
import { u as useFormat } from './useFormat-DezZ3Ixy.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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

const band = {
  name: "CRAYON CASE",
  tagline: "Official Band Archive & Merch Store",
  description: "Crayon Case is an independent music group based in Surabaya, East Java, Indonesia, specializing in noise pop with shoegaze influences. Formed in 2023, the group consists of two members who perform under the stage names Aiden and fein.",
  heroImage: "/images/band/band-placeholder.png",
  profileImage: "/images/band/band-placeholder-2.png"
};
const songs = [
  {
    title: "Crayon Case - Surabaya",
    thumbnail: "/images/band/session-placeholder.svg",
    tag: "Official Music Video",
    youtubeUrl: "https://youtu.be/DoVxviHgpeU"
  },
  {
    title: "Crayon Case - Gravits",
    thumbnail: "/images/band/session-placeholder.svg",
    tag: "Official Music Video",
    youtubeUrl: "https://youtu.be/hzYppoAb_CQ"
  },
  {
    title: "Crayon Case - Because",
    thumbnail: "/images/band/session-placeholder.svg",
    tag: "Official Music Video",
    youtubeUrl: "https://youtu.be/IMfVJ54bYTU"
  },
  {
    title: "Crayon Case - Surabaya",
    thumbnail: "/images/band/session-placeholder.svg",
    tag: "Official Lyric Video",
    youtubeUrl: "https://youtu.be/LTM0Deof6ws"
  }
];
const albums = [
  {
    title: "Crayon Case \u2014 TV",
    year: "2026",
    coverImage: "/images/band/singleTV.jpg",
    spotifyUrl: "https://open.spotify.com/album/7Iohan6pDj5A718IDgnhw6?si=tM3QHqTiTwu4AfCwrBCA7w"
  },
  {
    title: "Crayon Case - Surabaya",
    year: "2025",
    coverImage: "/images/band/singleSurabaya.jpg",
    spotifyUrl: "https://open.spotify.com/album/5fgez4GkSpklmXKWsz63Sn?si=tU69-bdkT6ee9x9dd5TSSg"
  },
  {
    title: "Crayon Case - Because",
    year: "2024",
    coverImage: "/images/band/singleBecause.jpg",
    spotifyUrl: "https://open.spotify.com/album/3vNpQbTHSQEfAldiWrAJsK?si=z4l8Co8xTzCvt-6wfeWUKA"
  }
];
const tours = [
  { date: "12-12-2026", city: "Jakarta", venue: "Indonesia Arena" },
  { date: "24-12-2026", city: "Bandung", venue: "The House Convention Hall" },
  {
    date: "10-01-2027",
    city: "Surabaya",
    venue: "Grand City Convention & Exhibition"
  }
];
const getYouTubeVideoId = (value) => {
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol)) return null;
    const host = url.hostname.toLowerCase();
    const parts = url.pathname.split("/").filter(Boolean);
    let id = null;
    if (host === "youtu.be" || host === "www.youtu.be") {
      id = parts[0] || null;
    } else if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(host)) {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else if (["shorts", "embed"].includes(parts[0] || "")) id = parts[1] || null;
    }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
};
const getYouTubeThumbnail = (videoId, quality = "maxresdefault") => `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const videoSongs = songs.map((song) => ({
      ...song,
      videoId: getYouTubeVideoId(song.youtubeUrl)
    }));
    const linkedVideoCount = videoSongs.filter((song) => song.videoId).length;
    const { t } = useLocale();
    useHead(() => ({
      title: t("band.pageTitle"),
      meta: [{ name: "description", content: t("band.description") }]
    }));
    useApi();
    const { formatRupiah } = useFormat();
    const products = ref([]);
    const loading = ref(true);
    const merchError = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "band-home" }, _attrs))} data-v-98ad333d><section class="band-wrap pt-6 sm:pt-10 pb-12" aria-labelledby="band-title" data-v-98ad333d><div class="flex flex-wrap justify-between gap-3 font-mono text-[10px] sm:text-xs font-bold uppercase border-b-2 border-[var(--border-main)] pb-3 mb-6" data-v-98ad333d><span data-v-98ad333d>${ssrInterpolate(unref(t)("band.topLeft"))}</span><span data-v-98ad333d>${ssrInterpolate(unref(t)("band.topRight"))}</span></div><div class="grid lg:grid-cols-12 gap-6 items-center" data-v-98ad333d><div class="lg:col-span-6 relative z-10 min-w-0" data-v-98ad333d><span class="band-label bg-[#FACC15] -rotate-2 mb-5" data-v-98ad333d>${ssrInterpolate(unref(t)("band.label"))}</span><h1 id="band-title" class="font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.88] tracking-tighter uppercase" data-v-98ad333d> CRAYON<br data-v-98ad333d><span class="text-[#6C9CE6]" data-v-98ad333d>CASE</span><span class="text-[#FDA4AF]" data-v-98ad333d>.</span></h1><p class="font-mono font-bold text-sm sm:text-base mt-7 max-w-sm" data-v-98ad333d>${ssrInterpolate(unref(t)("band.tagline"))}</p><div class="flex flex-wrap gap-3 mt-6" data-v-98ad333d><a href="#music" class="band-button bg-[#FACC15]" data-v-98ad333d>${ssrInterpolate(unref(t)("band.playLoud"))}</a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "band-button band-surface"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("band.theMerchShop"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("band.theMerchShop")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><figure class="lg:col-span-6 border-2 border-[var(--border-main)] shadow-[6px_6px_0_var(--shadow-btn)] lg:-rotate-2 mt-3 lg:mt-0" data-v-98ad333d><img${ssrRenderAttr("src", unref(band).heroImage)}${ssrRenderAttr("alt", unref(t)("band.heroAlt", { name: unref(band).name }))} width="1200" height="900" fetchpriority="high" class="w-full aspect-[4/3] object-cover" data-v-98ad333d><figcaption class="band-surface p-3 border-t-2 border-[var(--border-main)] flex justify-between gap-3 font-mono text-[10px] font-bold" data-v-98ad333d><span data-v-98ad333d>${ssrInterpolate(unref(t)("band.figcaption"))}</span><span data-v-98ad333d>01\u2014CC</span></figcaption></figure></div></section><section id="story" class="band-wrap band-section grid md:grid-cols-2 gap-8 lg:gap-16 items-center" aria-labelledby="story-title" data-v-98ad333d><div data-v-98ad333d><p class="band-eyebrow" data-v-98ad333d>${ssrInterpolate(unref(t)("band.storyEyebrow"))}</p><h2 id="story-title" class="band-heading" data-v-98ad333d>${ssrInterpolate(unref(t)("band.meet"))}<br data-v-98ad333d>Crayon Case</h2><p class="leading-relaxed text-sm sm:text-base max-w-lg my-6" data-v-98ad333d>${ssrInterpolate(unref(t)("band.description"))}</p><div class="flex flex-wrap gap-3" data-v-98ad333d><a href="#music" class="band-button bg-[#FACC15]" data-v-98ad333d>${ssrInterpolate(unref(t)("band.listenNow"))}</a><a href="#tour" class="band-button band-surface" data-v-98ad333d>${ssrInterpolate(unref(t)("band.viewTour"))}</a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "band-button bg-[#6C9CE6]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("band.enterMerchShop"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("band.enterMerchShop")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><figure class="relative border-2 border-[var(--border-main)] shadow-[6px_6px_0_var(--shadow-btn)]" data-v-98ad333d><img${ssrRenderAttr("src", unref(band).profileImage)}${ssrRenderAttr("alt", unref(t)("band.profileAlt"))} loading="lazy" width="1200" height="900" class="w-full aspect-[4/3] object-cover grayscale" data-v-98ad333d><figcaption class="absolute bottom-4 left-4 band-label bg-[#FDA4AF] -rotate-2" data-v-98ad333d>${ssrInterpolate(unref(t)("band.moreThanSetlist"))}</figcaption></figure></section><section id="music" class="band-stripe bg-[#6C9CE6]" aria-labelledby="music-title" data-v-98ad333d><div class="band-wrap py-10 sm:py-14" data-v-98ad333d><div class="flex flex-wrap items-end justify-between gap-4 mb-7" data-v-98ad333d><div data-v-98ad333d><p class="band-eyebrow" data-v-98ad333d>${ssrInterpolate(unref(t)("band.pressPlayEyebrow"))}</p><h2 id="music-title" class="band-heading" data-v-98ad333d>${ssrInterpolate(unref(t)("band.songsTitle"))}</h2></div><span class="font-mono text-xs font-bold" data-v-98ad333d>${ssrInterpolate(unref(t)("band.archiveNote"))}</span></div><div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6" data-v-98ad333d><!--[-->`);
      ssrRenderList(unref(videoSongs), (song, index2) => {
        _push(`<a${ssrRenderAttr("href", song.youtubeUrl)} target="_blank" rel="noopener noreferrer" class="band-media-card group"${ssrRenderAttr("aria-label", unref(t)("band.videoAria", { title: song.title }))} data-v-98ad333d><div class="relative overflow-hidden border-b-2 border-[#0F172A]" data-v-98ad333d><img${ssrRenderAttr(
          "src",
          song.videoId ? unref(getYouTubeThumbnail)(song.videoId) : song.thumbnail
        )}${ssrRenderAttr("alt", song.title)} loading="lazy" width="600" height="600" class="w-full aspect-square object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" data-v-98ad333d><span class="absolute left-2 top-2 bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A] px-2 py-1 font-mono text-[10px] font-bold" data-v-98ad333d>${ssrInterpolate(unref(t)("band.youtubeBadge", { index: index2 + 1 }))}</span>`);
        if (song.videoId) {
          _push(`<span aria-hidden="true" class="absolute inset-0 flex items-center justify-center pointer-events-none" data-v-98ad333d><span class="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A] shadow-[4px_4px_0_#0F172A] text-2xl" data-v-98ad333d>\u25B6</span></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="p-3 sm:p-4" data-v-98ad333d><p class="font-mono text-[9px] font-bold mb-2" data-v-98ad333d>${ssrInterpolate(song.tag === "Official Lyric Video" ? unref(t)("band.lyricVideoTag") : unref(t)("band.videoTag"))}</p><h3 class="font-display text-xs sm:text-base uppercase group-hover:underline" data-v-98ad333d>${ssrInterpolate(song.title)} \u2197 </h3></div></a>`);
      });
      _push(`<!--]--></div>`);
      if (unref(linkedVideoCount)) {
        _push(`<p class="font-mono text-[10px] mt-5" data-v-98ad333d>${ssrInterpolate(unref(linkedVideoCount) === 1 ? unref(t)("band.linkedVideosOne", { count: unref(linkedVideoCount) }) : unref(t)("band.linkedVideosMany", { count: unref(linkedVideoCount) }))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section><section class="band-wrap band-section" aria-labelledby="releases-title" data-v-98ad333d><div class="flex flex-wrap justify-between items-end gap-4 mb-8" data-v-98ad333d><div data-v-98ad333d><p class="band-eyebrow" data-v-98ad333d>${ssrInterpolate(unref(t)("band.releasesEyebrow"))}</p><h2 id="releases-title" class="band-heading" data-v-98ad333d>${ssrInterpolate(unref(t)("band.latestReleases"))}</h2></div><p class="font-mono text-xs max-w-xs" data-v-98ad333d>${ssrInterpolate(unref(t)("band.releasesNote1"))}<br data-v-98ad333d>${ssrInterpolate(unref(t)("band.releasesNote2"))}</p></div><div class="grid sm:grid-cols-3 gap-6 sm:gap-5 lg:gap-8" data-v-98ad333d><!--[-->`);
      ssrRenderList(unref(albums), (album) => {
        _push(`<article class="border-2 border-[var(--border-main)] band-surface shadow-[4px_4px_0_var(--shadow-btn)] min-w-0" data-v-98ad333d><img${ssrRenderAttr("src", album.coverImage)}${ssrRenderAttr("alt", unref(t)("band.albumAlt", { title: album.title }))} loading="lazy" width="600" height="600" class="w-full aspect-square object-cover border-b-2 border-[var(--border-main)]" data-v-98ad333d><div class="p-4 space-y-3" data-v-98ad333d><p class="font-mono text-xs" data-v-98ad333d>${ssrInterpolate(album.year)} / CRAYON CASE</p><h3 class="font-display uppercase text-base" data-v-98ad333d>${ssrInterpolate(album.title)}</h3><a${ssrRenderAttr("href", album.spotifyUrl)} target="_blank" rel="noopener noreferrer" class="band-button bg-[#FACC15] w-full"${ssrRenderAttr("aria-label", unref(t)("band.spotifyAria", { title: album.title }))} data-v-98ad333d>${ssrInterpolate(unref(t)("band.listenSpotify"))}</a></div></article>`);
      });
      _push(`<!--]--></div></section><section id="tour" class="band-stripe bg-[#FDA4AF]" aria-labelledby="tour-title" data-v-98ad333d><div class="band-wrap py-10 sm:py-14 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-14" data-v-98ad333d><div data-v-98ad333d><p class="band-eyebrow" data-v-98ad333d>${ssrInterpolate(unref(t)("band.tourEyebrow"))}</p><h2 id="tour-title" class="band-heading" data-v-98ad333d>${ssrInterpolate(unref(t)("band.onTour"))}</h2><p class="text-sm mt-4 max-w-xs" data-v-98ad333d>${ssrInterpolate(unref(t)("band.tourNote1"))}<br data-v-98ad333d>${ssrInterpolate(unref(t)("band.tourNote2"))}</p><span class="band-label bg-[#FACC15] mt-5" data-v-98ad333d>${ssrInterpolate(unref(t)("band.upcomingDates"))}</span></div><table class="w-full text-left text-xs sm:text-sm border-y-2 border-[#0F172A]" data-v-98ad333d><caption class="sr-only" data-v-98ad333d>${ssrInterpolate(unref(t)("band.tourCaption"))}</caption><thead class="font-mono uppercase" data-v-98ad333d><tr data-v-98ad333d><th scope="col" class="py-3 pr-3" data-v-98ad333d>${ssrInterpolate(unref(t)("band.date"))}</th><th scope="col" class="py-3 pr-3" data-v-98ad333d>${ssrInterpolate(unref(t)("band.city"))}</th><th scope="col" class="py-3" data-v-98ad333d>${ssrInterpolate(unref(t)("band.venue"))}</th></tr></thead><tbody data-v-98ad333d><!--[-->`);
      ssrRenderList(unref(tours), (show) => {
        _push(`<tr class="border-t-2 border-[#0F172A]" data-v-98ad333d><th scope="row" class="py-5 pr-3 font-display" data-v-98ad333d>${ssrInterpolate(show.date)}</th><td class="py-5 pr-3 font-bold" data-v-98ad333d>${ssrInterpolate(show.city)}</td><td class="py-5" data-v-98ad333d>${ssrInterpolate(show.venue)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></section><section id="shop" class="band-wrap band-section grid lg:grid-cols-[0.8fr_1.5fr] gap-8 lg:gap-12 items-center" aria-labelledby="shop-title" data-v-98ad333d><div data-v-98ad333d><p class="band-eyebrow" data-v-98ad333d>${ssrInterpolate(unref(t)("band.shopEyebrow"))}</p><h2 id="shop-title" class="band-heading" data-v-98ad333d>${ssrInterpolate(unref(t)("band.shopTitle"))}<br data-v-98ad333d>Crayon Case</h2><p class="text-sm leading-relaxed my-6 max-w-sm" data-v-98ad333d>${ssrInterpolate(unref(t)("band.shopDesc"))}</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "band-button bg-[#6C9CE6]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("band.exploreAllMerch"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("band.exploreAllMerch")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div data-v-98ad333d>`);
      if (unref(loading)) {
        _push(`<p role="status" class="border-2 border-[var(--border-main)] p-6 font-mono text-xs" data-v-98ad333d>${ssrInterpolate(unref(t)("band.loadingShelf"))}</p>`);
      } else if (unref(merchError)) {
        _push(`<div role="alert" class="border-2 border-[var(--border-main)] p-6 space-y-4" data-v-98ad333d><p data-v-98ad333d>${ssrInterpolate(unref(t)("band.unableMerch"))}</p><button class="band-button band-surface" data-v-98ad333d>${ssrInterpolate(unref(t)("band.tryAgain"))}</button></div>`);
      } else if (unref(products).length) {
        _push(`<div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4" data-v-98ad333d><!--[-->`);
        ssrRenderList(unref(products), (product) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: product.id,
            to: `/products/${product.id}`,
            class: "band-surface border-2 border-[var(--border-main)] shadow-[3px_3px_0_var(--shadow-btn)] group min-w-0"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", product.image_url || "/images/merch/blackshirt-front.jpg")}${ssrRenderAttr("alt", product.name)} loading="lazy" width="400" height="500" class="w-full aspect-[4/5] object-cover border-b-2 border-[var(--border-main)]" data-v-98ad333d${_scopeId}><div class="p-3" data-v-98ad333d${_scopeId}><span class="font-mono text-[9px] font-bold" data-v-98ad333d${_scopeId}>${ssrInterpolate(unref(t)("band.officialMerch"))}</span><h3 class="text-xs font-bold mt-2 group-hover:underline break-words" data-v-98ad333d${_scopeId}>${ssrInterpolate(product.name)}</h3><p class="font-mono font-bold text-xs mt-3" data-v-98ad333d${_scopeId}>${ssrInterpolate(unref(formatRupiah)(
                  product.discount_price > 0 ? product.discount_price : product.price
                ))} \u2197 </p></div>`);
              } else {
                return [
                  createVNode("img", {
                    src: product.image_url || "/images/merch/blackshirt-front.jpg",
                    alt: product.name,
                    loading: "lazy",
                    width: "400",
                    height: "500",
                    class: "w-full aspect-[4/5] object-cover border-b-2 border-[var(--border-main)]"
                  }, null, 8, ["src", "alt"]),
                  createVNode("div", { class: "p-3" }, [
                    createVNode("span", { class: "font-mono text-[9px] font-bold" }, toDisplayString(unref(t)("band.officialMerch")), 1),
                    createVNode("h3", { class: "text-xs font-bold mt-2 group-hover:underline break-words" }, toDisplayString(product.name), 1),
                    createVNode("p", { class: "font-mono font-bold text-xs mt-3" }, toDisplayString(unref(formatRupiah)(
                      product.discount_price > 0 ? product.discount_price : product.price
                    )) + " \u2197 ", 1)
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<p class="font-mono text-sm border-2 border-[var(--border-main)] p-6" data-v-98ad333d>${ssrInterpolate(unref(t)("band.merchComing"))}</p>`);
      }
      _push(`</div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-98ad333d"]]);

export { index as default };
//# sourceMappingURL=index-B7NzEOqR.mjs.map
