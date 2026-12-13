import { _ as __nuxt_component_0 } from './nuxt-link-BP3Ohwlv.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrRenderList } from 'vue/server-renderer';
import { u as useHead } from './v3-CKQ9g-I0.mjs';
import { c as useApi } from './server.mjs';
import { u as useFormat } from './useFormat-Dh4jVfWy.mjs';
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
  description: "Crayon Case brings together independent music, visual art, and the things we keep. A space for loud guitars, quiet moments, and a community that makes every show feel like home.",
  heroImage: "/images/band/band-placeholder.svg",
  profileImage: "/images/band/band-placeholder.svg"
};
const songs = [
  {
    title: "Live from the rehearsal room",
    thumbnail: "/images/band/session-placeholder.svg",
    tag: "LIVE SESSION",
    youtubeUrl: "https://youtu.be/DoVxviHgpeU"
  },
  {
    title: "Sounds after hours",
    thumbnail: "/images/band/session-placeholder.svg",
    tag: "STUDIO SESSION",
    youtubeUrl: "https://youtu.be/hzYppoAb_CQ"
  },
  {
    title: "A song for the way home",
    thumbnail: "/images/band/session-placeholder.svg",
    tag: "ACOUSTIC SESSION",
    youtubeUrl: "https://youtu.be/IMfVJ54bYTU"
  },
  {
    title: "On stage, together",
    thumbnail: "/images/band/session-placeholder.svg",
    tag: "LIVE ARCHIVE",
    youtubeUrl: "https://youtu.be/LTM0Deof6ws"
  }
];
const albums = [
  {
    title: "Crayon Case \u2014 Vol. 01",
    year: "TBA",
    coverImage: "/images/band/release-placeholder.svg",
    spotifyUrl: "https://open.spotify.com/album/7Iohan6pDj5A718IDgnhw6?si=tM3QHqTiTwu4AfCwrBCA7w"
  },
  {
    title: "Rehearsal Tapes",
    year: "TBA",
    coverImage: "/images/band/release-placeholder.svg",
    spotifyUrl: "https://open.spotify.com/album/5fgez4GkSpklmXKWsz63Sn?si=tU69-bdkT6ee9x9dd5TSSg"
  },
  {
    title: "After Hours EP",
    year: "TBA",
    coverImage: "/images/band/release-placeholder.svg",
    spotifyUrl: "https://open.spotify.com/album/3vNpQbTHSQEfAldiWrAJsK?si=z4l8Co8xTzCvt-6wfeWUKA"
  }
];
const tours = [
  { date: "TBA", city: "Jakarta", venue: "Venue to be announced" },
  { date: "TBA", city: "Bandung", venue: "Venue to be announced" },
  { date: "TBA", city: "Yogyakarta", venue: "Venue to be announced" }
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
    const videoSongs = songs.map((song) => ({ ...song, videoId: getYouTubeVideoId(song.youtubeUrl) }));
    const linkedVideoCount = videoSongs.filter((song) => song.videoId).length;
    useHead({ title: "Crayon Case \u2014 Official Band Archive & Merch Store", meta: [{ name: "description", content: band.description }] });
    useApi();
    const { formatRupiah } = useFormat();
    const products = ref([]);
    const loading = ref(true);
    const merchError = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "band-home" }, _attrs))} data-v-a0b3c0e1><section class="band-wrap pt-6 sm:pt-10 pb-12" aria-labelledby="band-title" data-v-a0b3c0e1><div class="flex flex-wrap justify-between gap-3 font-mono text-[10px] sm:text-xs font-bold uppercase border-b-2 border-[var(--border-main)] pb-3 mb-6" data-v-a0b3c0e1><span data-v-a0b3c0e1>Independent music / art / community</span><span data-v-a0b3c0e1>Turn it up. Stay a while. \u2198</span></div><div class="grid lg:grid-cols-12 gap-6 items-center" data-v-a0b3c0e1><div class="lg:col-span-6 relative z-10 min-w-0" data-v-a0b3c0e1><span class="band-label bg-[#FACC15] -rotate-2 mb-5" data-v-a0b3c0e1>SOUND OUTSIDE THE LINES</span><h1 id="band-title" class="font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.88] tracking-tighter uppercase" data-v-a0b3c0e1>CRAYON<br data-v-a0b3c0e1><span class="text-[#6C9CE6]" data-v-a0b3c0e1>CASE</span><span class="text-[#FDA4AF]" data-v-a0b3c0e1>.</span></h1><p class="font-mono font-bold text-sm sm:text-base mt-7 max-w-sm" data-v-a0b3c0e1>${ssrInterpolate(unref(band).tagline)}</p><div class="flex flex-wrap gap-3 mt-6" data-v-a0b3c0e1><a href="#music" class="band-button bg-[#FACC15]" data-v-a0b3c0e1>PLAY IT LOUD \u2198</a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "band-button band-surface"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`THE MERCH SHOP \u2192`);
          } else {
            return [
              createTextVNode("THE MERCH SHOP \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><figure class="lg:col-span-6 border-2 border-[var(--border-main)] shadow-[6px_6px_0_var(--shadow-btn)] lg:-rotate-2 mt-3 lg:mt-0" data-v-a0b3c0e1><img${ssrRenderAttr("src", unref(band).heroImage)}${ssrRenderAttr("alt", `${unref(band).name} \u2014 band photo placeholder`)} width="1200" height="900" fetchpriority="high" class="w-full aspect-[4/3] object-cover" data-v-a0b3c0e1><figcaption class="band-surface p-3 border-t-2 border-[var(--border-main)] flex justify-between gap-3 font-mono text-[10px] font-bold" data-v-a0b3c0e1><span data-v-a0b3c0e1>FOTO BAND / THE PEOPLE BEHIND THE NOISE</span><span data-v-a0b3c0e1>01\u2014CC</span></figcaption></figure></div></section><section id="story" class="band-wrap band-section grid md:grid-cols-2 gap-8 lg:gap-16 items-center" aria-labelledby="story-title" data-v-a0b3c0e1><div data-v-a0b3c0e1><p class="band-eyebrow" data-v-a0b3c0e1>01 / OUR STORY</p><h2 id="story-title" class="band-heading" data-v-a0b3c0e1>Meet<br data-v-a0b3c0e1>Crayon Case</h2><p class="leading-relaxed text-sm sm:text-base max-w-lg my-6" data-v-a0b3c0e1>${ssrInterpolate(unref(band).description)}</p><div class="flex flex-wrap gap-3" data-v-a0b3c0e1><a href="#music" class="band-button bg-[#FACC15]" data-v-a0b3c0e1>LISTEN NOW</a><a href="#tour" class="band-button band-surface" data-v-a0b3c0e1>VIEW TOUR</a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "band-button bg-[#6C9CE6]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`ENTER MERCH SHOP \u2192`);
          } else {
            return [
              createTextVNode("ENTER MERCH SHOP \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><figure class="relative border-2 border-[var(--border-main)] shadow-[6px_6px_0_var(--shadow-btn)]" data-v-a0b3c0e1><img${ssrRenderAttr("src", unref(band).profileImage)} alt="Crayon Case members \u2014 photo placeholder" loading="lazy" width="1200" height="900" class="w-full aspect-[4/3] object-cover grayscale" data-v-a0b3c0e1><figcaption class="absolute bottom-4 left-4 band-label bg-[#FDA4AF] -rotate-2" data-v-a0b3c0e1>MORE THAN A SETLIST.</figcaption></figure></section><section id="music" class="band-stripe bg-[#6C9CE6]" aria-labelledby="music-title" data-v-a0b3c0e1><div class="band-wrap py-10 sm:py-14" data-v-a0b3c0e1><div class="flex flex-wrap items-end justify-between gap-4 mb-7" data-v-a0b3c0e1><div data-v-a0b3c0e1><p class="band-eyebrow" data-v-a0b3c0e1>02 / PRESS PLAY</p><h2 id="music-title" class="band-heading" data-v-a0b3c0e1>Songs &amp; sessions</h2></div><span class="font-mono text-xs font-bold" data-v-a0b3c0e1>FROM THE CRAYON CASE ARCHIVE \u2197</span></div><div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6" data-v-a0b3c0e1><!--[-->`);
      ssrRenderList(unref(videoSongs), (song, index2) => {
        _push(`<a${ssrRenderAttr("href", song.youtubeUrl)} target="_blank" rel="noopener noreferrer" class="band-media-card group"${ssrRenderAttr("aria-label", `${song.title} on YouTube (opens in a new tab)`)} data-v-a0b3c0e1><div class="relative overflow-hidden border-b-2 border-[#0F172A]" data-v-a0b3c0e1><img${ssrRenderAttr("src", song.videoId ? unref(getYouTubeThumbnail)(song.videoId) : song.thumbnail)}${ssrRenderAttr("alt", song.title)} loading="lazy" width="600" height="600" class="w-full aspect-square object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" data-v-a0b3c0e1><span class="absolute left-2 top-2 bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A] px-2 py-1 font-mono text-[10px] font-bold" data-v-a0b3c0e1>0${ssrInterpolate(index2 + 1)} / \u25B6 YOUTUBE</span>`);
        if (song.videoId) {
          _push(`<span aria-hidden="true" class="absolute inset-0 flex items-center justify-center pointer-events-none" data-v-a0b3c0e1><span class="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A] shadow-[4px_4px_0_#0F172A] text-2xl" data-v-a0b3c0e1>\u25B6</span></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="p-3 sm:p-4" data-v-a0b3c0e1><p class="font-mono text-[9px] font-bold mb-2" data-v-a0b3c0e1>${ssrInterpolate(song.tag)}</p><h3 class="font-display text-xs sm:text-base uppercase group-hover:underline" data-v-a0b3c0e1>${ssrInterpolate(song.title)} \u2197</h3></div></a>`);
      });
      _push(`<!--]--></div>`);
      if (unref(linkedVideoCount)) {
        _push(`<p class="font-mono text-[10px] mt-5" data-v-a0b3c0e1>${ssrInterpolate(unref(linkedVideoCount))} VIDEO${ssrInterpolate(unref(linkedVideoCount) === 1 ? "" : "S")} CONNECTED \xB7 Watch songs &amp; sessions on YouTube \u2197</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section><section class="band-wrap band-section" aria-labelledby="releases-title" data-v-a0b3c0e1><div class="flex flex-wrap justify-between items-end gap-4 mb-8" data-v-a0b3c0e1><div data-v-a0b3c0e1><p class="band-eyebrow" data-v-a0b3c0e1>03 / THE RECORD SHELF</p><h2 id="releases-title" class="band-heading" data-v-a0b3c0e1>Latest releases</h2></div><p class="font-mono text-xs max-w-xs" data-v-a0b3c0e1>A place for our next chapter.<br data-v-a0b3c0e1>Sample releases \u2014 details to be announced.</p></div><div class="grid sm:grid-cols-3 gap-6 sm:gap-5 lg:gap-8" data-v-a0b3c0e1><!--[-->`);
      ssrRenderList(unref(albums), (album) => {
        _push(`<article class="border-2 border-[var(--border-main)] band-surface shadow-[4px_4px_0_var(--shadow-btn)] min-w-0" data-v-a0b3c0e1><img${ssrRenderAttr("src", album.coverImage)}${ssrRenderAttr("alt", `${album.title} \u2014 sample artwork`)} loading="lazy" width="600" height="600" class="w-full aspect-square object-cover border-b-2 border-[var(--border-main)]" data-v-a0b3c0e1><div class="p-4 space-y-3" data-v-a0b3c0e1><p class="font-mono text-xs" data-v-a0b3c0e1>${ssrInterpolate(album.year)} / CRAYON CASE</p><h3 class="font-display uppercase text-base" data-v-a0b3c0e1>${ssrInterpolate(album.title)}</h3><a${ssrRenderAttr("href", album.spotifyUrl)} target="_blank" rel="noopener noreferrer" class="band-button bg-[#FACC15] w-full"${ssrRenderAttr("aria-label", `Listen to ${album.title} on Spotify (opens in a new tab)`)} data-v-a0b3c0e1>LISTEN ON SPOTIFY \u2197</a></div></article>`);
      });
      _push(`<!--]--></div></section><section id="tour" class="band-stripe bg-[#FDA4AF]" aria-labelledby="tour-title" data-v-a0b3c0e1><div class="band-wrap py-10 sm:py-14 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-14" data-v-a0b3c0e1><div data-v-a0b3c0e1><p class="band-eyebrow" data-v-a0b3c0e1>04 / SEE YOU IN THE CROWD</p><h2 id="tour-title" class="band-heading" data-v-a0b3c0e1>On tour</h2><p class="text-sm mt-4 max-w-xs" data-v-a0b3c0e1>New rooms. Familiar faces. Loud nights.<br data-v-a0b3c0e1>Dates and venues to be announced.</p><span class="band-label bg-[#FACC15] mt-5" data-v-a0b3c0e1>NO CONFIRMED SHOWS YET</span></div><table class="w-full text-left text-xs sm:text-sm border-y-2 border-[#0F172A]" data-v-a0b3c0e1><caption class="sr-only" data-v-a0b3c0e1>Provisional tour schedule \u2014 dates and venues are not confirmed</caption><thead class="font-mono uppercase" data-v-a0b3c0e1><tr data-v-a0b3c0e1><th scope="col" class="py-3 pr-3" data-v-a0b3c0e1>Tanggal</th><th scope="col" class="py-3 pr-3" data-v-a0b3c0e1>Kota</th><th scope="col" class="py-3" data-v-a0b3c0e1>Venue</th></tr></thead><tbody data-v-a0b3c0e1><!--[-->`);
      ssrRenderList(unref(tours), (show) => {
        _push(`<tr class="border-t-2 border-[#0F172A]" data-v-a0b3c0e1><th scope="row" class="py-5 pr-3 font-display" data-v-a0b3c0e1>${ssrInterpolate(show.date)}</th><td class="py-5 pr-3 font-bold" data-v-a0b3c0e1>${ssrInterpolate(show.city)}</td><td class="py-5" data-v-a0b3c0e1>${ssrInterpolate(show.venue)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></section><section id="shop" class="band-wrap band-section grid lg:grid-cols-[0.8fr_1.5fr] gap-8 lg:gap-12 items-center" aria-labelledby="shop-title" data-v-a0b3c0e1><div data-v-a0b3c0e1><p class="band-eyebrow" data-v-a0b3c0e1>05 / TAKE THE MUSIC WITH YOU</p><h2 id="shop-title" class="band-heading" data-v-a0b3c0e1>Shop<br data-v-a0b3c0e1>Crayon Case</h2><p class="text-sm leading-relaxed my-6 max-w-sm" data-v-a0b3c0e1>Graphic apparel, cassette tapes, stickers &amp; collectibles. Physical pieces of the music, straight from the official merch store.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/shop",
        class: "band-button bg-[#6C9CE6]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`EXPLORE ALL MERCH \u2192`);
          } else {
            return [
              createTextVNode("EXPLORE ALL MERCH \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div data-v-a0b3c0e1>`);
      if (unref(loading)) {
        _push(`<p role="status" class="border-2 border-[var(--border-main)] p-6 font-mono text-xs" data-v-a0b3c0e1>LOADING THE MERCH SHELF\u2026</p>`);
      } else if (unref(merchError)) {
        _push(`<div role="alert" class="border-2 border-[var(--border-main)] p-6 space-y-4" data-v-a0b3c0e1><p data-v-a0b3c0e1>Unable to load the merch shelf.</p><button class="band-button band-surface" data-v-a0b3c0e1>TRY AGAIN</button></div>`);
      } else if (unref(products).length) {
        _push(`<div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4" data-v-a0b3c0e1><!--[-->`);
        ssrRenderList(unref(products), (product) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: product.id,
            to: `/products/${product.id}`,
            class: "band-surface border-2 border-[var(--border-main)] shadow-[3px_3px_0_var(--shadow-btn)] group min-w-0"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", product.image_url || "/images/merch/blackshirt-front.jpg")}${ssrRenderAttr("alt", product.name)} loading="lazy" width="400" height="500" class="w-full aspect-[4/5] object-cover border-b-2 border-[var(--border-main)]" data-v-a0b3c0e1${_scopeId}><div class="p-3" data-v-a0b3c0e1${_scopeId}><span class="font-mono text-[9px] font-bold" data-v-a0b3c0e1${_scopeId}>OFFICIAL MERCH</span><h3 class="text-xs font-bold mt-2 group-hover:underline break-words" data-v-a0b3c0e1${_scopeId}>${ssrInterpolate(product.name)}</h3><p class="font-mono font-bold text-xs mt-3" data-v-a0b3c0e1${_scopeId}>${ssrInterpolate(unref(formatRupiah)(product.discount_price > 0 ? product.discount_price : product.price))} \u2197</p></div>`);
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
                    createVNode("span", { class: "font-mono text-[9px] font-bold" }, "OFFICIAL MERCH"),
                    createVNode("h3", { class: "text-xs font-bold mt-2 group-hover:underline break-words" }, toDisplayString(product.name), 1),
                    createVNode("p", { class: "font-mono font-bold text-xs mt-3" }, toDisplayString(unref(formatRupiah)(product.discount_price > 0 ? product.discount_price : product.price)) + " \u2197", 1)
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<p class="font-mono text-sm border-2 border-[var(--border-main)] p-6" data-v-a0b3c0e1>New merch is on its way. Check back soon.</p>`);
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
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a0b3c0e1"]]);

export { index as default };
//# sourceMappingURL=index-DgCGVvsX.mjs.map
