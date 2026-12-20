<template>
  <div class="band-home">
    <section class="band-wrap pt-6 sm:pt-10 pb-12" aria-labelledby="band-title">
      <div
        class="flex flex-wrap justify-between gap-3 font-mono text-[10px] sm:text-xs font-bold uppercase border-b-2 border-[var(--border-main)] pb-3 mb-6"
      >
        <span>{{ t('band.topLeft') }}</span
        ><span>{{ t('band.topRight') }}</span>
      </div>
      <div class="grid lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 relative z-10 min-w-0">
          <span class="band-label bg-[#FACC15] -rotate-2 mb-5"
            >{{ t('band.label') }}</span
          >
          <h1
            id="band-title"
            class="font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.88] tracking-tighter uppercase"
          >
            CRAYON<br /><span class="text-[#6C9CE6]">CASE</span
            ><span class="text-[#FDA4AF]">.</span>
          </h1>
          <p class="font-mono font-bold text-sm sm:text-base mt-7 max-w-sm">
            {{ t('band.tagline') }}
          </p>
          <div class="flex flex-wrap gap-3 mt-6">
            <a href="#music" class="band-button bg-[#FACC15]">{{ t('band.playLoud') }}</a>
            <NuxtLink to="/shop" class="band-button band-surface"
              >{{ t('band.theMerchShop') }}</NuxtLink
            >
          </div>
        </div>
        <figure
          class="lg:col-span-6 border-2 border-[var(--border-main)] shadow-[6px_6px_0_var(--shadow-btn)] lg:-rotate-2 mt-3 lg:mt-0"
        >
          <img
            :src="band.heroImage"
            :alt="t('band.heroAlt', { name: band.name })"
            width="1200"
            height="900"
            fetchpriority="high"
            class="w-full aspect-[4/3] object-cover"
          />
          <figcaption
            class="band-surface p-3 border-t-2 border-[var(--border-main)] flex justify-between gap-3 font-mono text-[10px] font-bold"
          >
            <span>{{ t('band.figcaption') }}</span
            ><span>01—CC</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section
      id="story"
      class="band-wrap band-section grid md:grid-cols-2 gap-8 lg:gap-16 items-center"
      aria-labelledby="story-title"
    >
      <div>
        <p class="band-eyebrow">{{ t('band.storyEyebrow') }}</p>
        <h2 id="story-title" class="band-heading">{{ t('band.meet') }}<br />Crayon Case</h2>
        <p class="leading-relaxed text-sm sm:text-base max-w-lg my-6">
          {{ t('band.description') }}
        </p>
        <div class="flex flex-wrap gap-3">
          <a href="#music" class="band-button bg-[#FACC15]">{{ t('band.listenNow') }}</a>
          <a href="#tour" class="band-button band-surface">{{ t('band.viewTour') }}</a>
          <NuxtLink to="/shop" class="band-button bg-[#6C9CE6]"
            >{{ t('band.enterMerchShop') }}</NuxtLink
          >
        </div>
      </div>
      <figure
        class="relative border-2 border-[var(--border-main)] shadow-[6px_6px_0_var(--shadow-btn)]"
      >
        <img
          :src="band.profileImage"
          :alt="t('band.profileAlt')"
          loading="lazy"
          width="1200"
          height="900"
          class="w-full aspect-[4/3] object-cover grayscale"
        />
        <figcaption
          class="absolute bottom-4 left-4 band-label bg-[#FDA4AF] -rotate-2"
        >
          {{ t('band.moreThanSetlist') }}
        </figcaption>
      </figure>
    </section>

    <section
      id="music"
      class="band-stripe bg-[#6C9CE6]"
      aria-labelledby="music-title"
    >
      <div class="band-wrap py-10 sm:py-14">
        <div class="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <p class="band-eyebrow">{{ t('band.pressPlayEyebrow') }}</p>
            <h2 id="music-title" class="band-heading">{{ t('band.songsTitle') }}</h2>
          </div>
          <span class="font-mono text-xs font-bold"
            >{{ t('band.archiveNote') }}</span
          >
        </div>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <a
            v-for="(song, index) in videoSongs"
            :key="song.title"
            :href="song.youtubeUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="band-media-card group"
            :aria-label="t('band.videoAria', { title: song.title })"
          >
            <div class="relative overflow-hidden border-b-2 border-[#0F172A]">
              <img
                :src="
                  song.videoId
                    ? getYouTubeThumbnail(song.videoId)
                    : song.thumbnail
                "
                :alt="song.title"
                loading="lazy"
                width="600"
                height="600"
                class="w-full aspect-square object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                @error="fallbackVideoThumbnail($event, song)"
                @load="checkVideoThumbnail($event, song)"
              />
              <span
                class="absolute left-2 top-2 bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A] px-2 py-1 font-mono text-[10px] font-bold"
                >{{ t('band.youtubeBadge', { index: index + 1 }) }}</span
              >
              <span
                v-if="song.videoId"
                aria-hidden="true"
                class="absolute inset-0 flex items-center justify-center pointer-events-none"
                ><span
                  class="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-[#FACC15] text-[#0F172A] border-2 border-[#0F172A] shadow-[4px_4px_0_#0F172A] text-2xl"
                  >▶</span
                ></span
              >
            </div>
            <div class="p-3 sm:p-4">
              <p class="font-mono text-[9px] font-bold mb-2">{{ song.tag === "Official Lyric Video" ? t('band.lyricVideoTag') : t('band.videoTag') }}</p>
              <h3
                class="font-display text-xs sm:text-base uppercase group-hover:underline"
              >
                {{ song.title }} ↗
              </h3>
            </div>
          </a>
        </div>
        <p v-if="linkedVideoCount" class="font-mono text-[10px] mt-5">
          {{
            linkedVideoCount === 1
              ? t('band.linkedVideosOne', { count: linkedVideoCount })
              : t('band.linkedVideosMany', { count: linkedVideoCount })
          }}
        </p>
      </div>
    </section>

    <section class="band-wrap band-section" aria-labelledby="releases-title">
      <div class="flex flex-wrap justify-between items-end gap-4 mb-8">
        <div>
          <p class="band-eyebrow">{{ t('band.releasesEyebrow') }}</p>
          <h2 id="releases-title" class="band-heading">{{ t('band.latestReleases') }}</h2>
        </div>
        <p class="font-mono text-xs max-w-xs">
          {{ t('band.releasesNote1') }}<br />{{ t('band.releasesNote2') }}
        </p>
      </div>
      <div class="grid sm:grid-cols-3 gap-6 sm:gap-5 lg:gap-8">
        <article
          v-for="album in albums"
          :key="album.title"
          class="border-2 border-[var(--border-main)] band-surface shadow-[4px_4px_0_var(--shadow-btn)] min-w-0"
        >
          <img
            :src="album.coverImage"
            :alt="t('band.albumAlt', { title: album.title })"
            loading="lazy"
            width="600"
            height="600"
            class="w-full aspect-square object-cover border-b-2 border-[var(--border-main)]"
          />
          <div class="p-4 space-y-3">
            <p class="font-mono text-xs">{{ album.year }} / CRAYON CASE</p>
            <h3 class="font-display uppercase text-base">{{ album.title }}</h3>
            <a
              :href="album.spotifyUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="band-button bg-[#FACC15] w-full"
              :aria-label="t('band.spotifyAria', { title: album.title })"
              >{{ t('band.listenSpotify') }}</a
            >
          </div>
        </article>
      </div>
    </section>

    <section
      id="tour"
      class="band-stripe bg-[#FDA4AF]"
      aria-labelledby="tour-title"
    >
      <div
        class="band-wrap py-10 sm:py-14 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-14"
      >
        <div>
          <p class="band-eyebrow">{{ t('band.tourEyebrow') }}</p>
          <h2 id="tour-title" class="band-heading">{{ t('band.onTour') }}</h2>
          <p class="text-sm mt-4 max-w-xs">
            {{ t('band.tourNote1') }}<br />{{ t('band.tourNote2') }}
          </p>
          <span class="band-label bg-[#FACC15] mt-5">{{ t('band.upcomingDates') }}</span>
        </div>
        <table
          class="w-full text-left text-xs sm:text-sm border-y-2 border-[#0F172A]"
        >
          <caption class="sr-only">
            {{ t('band.tourCaption') }}
          </caption>
          <thead class="font-mono uppercase">
            <tr>
              <th scope="col" class="py-3 pr-3">{{ t('band.date') }}</th>
              <th scope="col" class="py-3 pr-3">{{ t('band.city') }}</th>
              <th scope="col" class="py-3">{{ t('band.venue') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="show in tours"
              :key="show.city"
              class="border-t-2 border-[#0F172A]"
            >
              <th scope="row" class="py-5 pr-3 font-display">
                {{ show.date }}
              </th>
              <td class="py-5 pr-3 font-bold">{{ show.city }}</td>
              <td class="py-5">{{ show.venue }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section
      id="shop"
      class="band-wrap band-section grid lg:grid-cols-[0.8fr_1.5fr] gap-8 lg:gap-12 items-center"
      aria-labelledby="shop-title"
    >
      <div>
        <p class="band-eyebrow">{{ t('band.shopEyebrow') }}</p>
        <h2 id="shop-title" class="band-heading">{{ t('band.shopTitle') }}<br />Crayon Case</h2>
        <p class="text-sm leading-relaxed my-6 max-w-sm">
          {{ t('band.shopDesc') }}
        </p>
        <NuxtLink to="/shop" class="band-button bg-[#6C9CE6]"
          >{{ t('band.exploreAllMerch') }}</NuxtLink
        >
      </div>
      <div>
        <p
          v-if="loading"
          role="status"
          class="border-2 border-[var(--border-main)] p-6 font-mono text-xs"
        >
          {{ t('band.loadingShelf') }}
        </p>
        <div
          v-else-if="merchError"
          role="alert"
          class="border-2 border-[var(--border-main)] p-6 space-y-4"
        >
          <p>{{ t('band.unableMerch') }}</p>
          <button class="band-button band-surface" @click="loadMerch">
            {{ t('band.tryAgain') }}
          </button>
        </div>
        <div
          v-else-if="products.length"
          class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4"
        >
          <NuxtLink
            v-for="product in products"
            :key="product.id"
            :to="`/products/${product.id}`"
            class="band-surface border-2 border-[var(--border-main)] shadow-[3px_3px_0_var(--shadow-btn)] group min-w-0"
          >
            <img
              :src="product.image_url || '/images/merch/blackshirt-front.jpg'"
              :alt="product.name"
              loading="lazy"
              width="400"
              height="500"
              class="w-full aspect-[4/5] object-cover border-b-2 border-[var(--border-main)]"
            />
            <div class="p-3">
              <span class="font-mono text-[9px] font-bold">{{ t('band.officialMerch') }}</span>
              <h3
                class="text-xs font-bold mt-2 group-hover:underline break-words"
              >
                {{ product.name }}
              </h3>
              <p class="font-mono font-bold text-xs mt-3">
                {{
                  formatRupiah(
                    product.discount_price > 0
                      ? product.discount_price
                      : product.price,
                  )
                }}
                ↗
              </p>
            </div>
          </NuxtLink>
        </div>
        <p
          v-else
          class="font-mono text-sm border-2 border-[var(--border-main)] p-6"
        >
          {{ t('band.merchComing') }}
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { band, songs, albums, tours } from "~/data/band";
import type { ProductItem } from "~/components/ProductCard.vue";
import { getYouTubeVideoId, getYouTubeThumbnail } from "~/utils/youtube";

const videoSongs = songs.map((song) => ({
  ...song,
  videoId: getYouTubeVideoId(song.youtubeUrl),
}));
const linkedVideoCount = videoSongs.filter((song) => song.videoId).length;
type VideoSong = (typeof videoSongs)[number];
const fallbackVideoThumbnail = (event: Event, song: VideoSong) => {
  const image = event.target as HTMLImageElement;
  if (!song.videoId) return;
  const maxres = getYouTubeThumbnail(song.videoId);
  const hq = getYouTubeThumbnail(song.videoId, "hqdefault");
  if (image.src === maxres) image.src = hq;
  else if (image.src === hq) image.src = song.thumbnail;
};
const checkVideoThumbnail = (event: Event, song: VideoSong) => {
  const image = event.target as HTMLImageElement;
  // YouTube sometimes returns a 120px placeholder with HTTP 200 for missing maxres.
  if (
    song.videoId &&
    image.src === getYouTubeThumbnail(song.videoId) &&
    image.naturalWidth <= 120
  ) {
    fallbackVideoThumbnail(event, song);
  }
};

const { t } = useLocale();
useHead(() => ({
  title: t("band.pageTitle"),
  meta: [{ name: "description", content: t("band.description") }],
}));
const api = useApi();
const { formatRupiah } = useFormat();
const products = ref<ProductItem[]>([]);
const loading = ref(true);
const merchError = ref(false);
const loadMerch = async () => {
  loading.value = true;
  merchError.value = false;
  try {
    const res = await api.get<{ data: ProductItem[] }>(
      "/products?sort=popular&limit=3",
    );
    products.value = res.data.slice(0, 3);
  } catch {
    merchError.value = true;
  } finally {
    loading.value = false;
  }
};
onMounted(loadMerch);
</script>

<style scoped>
.band-home {
  background: #f5f3ec;
  color: var(--text-main);
}
:global(html.dark .band-home),
:global([data-theme="dark"] .band-home) {
  background: var(--bg-canvas);
}
.band-wrap {
  max-width: 1440px;
  margin-inline: auto;
  padding-inline: clamp(1rem, 3vw, 2.5rem);
}
.band-section {
  padding-block: clamp(3rem, 6vw, 6rem);
}
.band-home section[id] {
  scroll-margin-top: 220px;
}
.band-surface {
  background: var(--bg-surface);
  color: var(--text-main);
}
.band-heading {
  font-family: "Archivo Black", system-ui, sans-serif;
  font-size: clamp(1.75rem, 3.6vw, 3.5rem);
  line-height: 1.05;
  text-transform: uppercase;
  letter-spacing: -0.04em;
}
.band-eyebrow {
  font-family: monospace;
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 1rem;
}
.band-label {
  display: inline-block;
  border: 2px solid #0f172a;
  color: #0f172a;
  padding: 0.5rem 0.75rem;
  font: 700 10px monospace;
}
.band-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  border: 2px solid var(--border-main);
  box-shadow: 3px 3px 0 var(--shadow-btn);
  padding: 0.75rem 1rem;
  color: #0f172a;
  font: 700 11px monospace;
  text-align: center;
}
.band-button.band-surface {
  color: var(--text-main);
}
.band-button:hover {
  transform: translate(-1px, -1px);
}
.band-button:focus-visible,
.band-media-card:focus-visible {
  outline: 3px solid var(--text-main);
  outline-offset: 5px;
}
.band-stripe {
  border-block: 2px solid var(--border-main);
  color: #0f172a;
}
.band-media-card {
  min-width: 0;
  background: #f5f3ec;
  color: #0f172a;
  border: 2px solid #0f172a;
  box-shadow: 4px 4px 0 #0f172a;
}
</style>
