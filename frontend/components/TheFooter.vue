<template>
  <footer
    class="mt-16 border-t-[3px] bg-[#0F172A] text-[#F1F5F9]" style="border-color: var(--border-main);"
  >
    <!-- Pre-Footer Newsletter Band -->
    <div
      class="bg-[#6C9CE6] text-[#0F172A] border-b-[3px] py-8"
      style="border-color: var(--border-main);"
    >
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
      >
        <div class="md:col-span-5 min-w-0">
          <span class="nb-sticker bg-[#6C9CE6] text-[#0F172A] mb-2"
            >CRAYON CASE DISPATCH</span
          >
          <h4 class="font-display text-xl sm:text-2xl uppercase tracking-tight">
            NEVER MISS A CRAYON CASE DROP
          </h4>
          <p class="text-xs font-bold mt-1">
            Get notified about Crayon Case live dates, physical releases, and
            official merch restocks.
          </p>
        </div>

        <div class="md:col-span-7 min-w-0">
          <form
            @submit.prevent="handleSubscribe"
            class="flex flex-col sm:flex-row gap-3"
          >
            <input
              v-model="newsletterEmail"
              type="email"
              placeholder="Enter your email for tour & drop alerts..."
              required
              class="nb-input flex-1"
            />
            <button
              type="submit"
              class="nb-btn-yellow px-6 py-3 text-xs whitespace-nowrap"
            >
              JOIN THE LIST →
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Main Footer Columns -->
    <div
      class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 text-xs [&>div]:min-w-0"
    >
      <!-- Brand Info -->
      <div class="col-span-2 md:col-span-1 space-y-3">
        <div
          class="inline-block bg-[#6C9CE6] text-[#0F172A] border-2 border-white px-2.5 py-1 font-display text-lg uppercase"
        >
          CRAYON//CASE
        </div>
        <p class="text-neutral-300 leading-relaxed font-medium">
          Crayon Case Merch Division — Indonesia. Official indie / alternative
          apparel, physical releases, and art collectibles.
        </p>
        <div
          class="font-mono text-[11px] bg-[#141C27] border-2 border-[#7DD3FC] p-3 text-[#7DD3FC]"
        >
          <a href="mailto:hello@crayoncase.id">hello@crayoncase.id</a>
        </div>
      </div>

      <!-- Shop -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4"
        >
          Merch Catalog
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li><NuxtLink to="/shop" class="hover:text-[#6C9CE6] transition-colors">Merch Shop</NuxtLink></li>
          <li>
            <NuxtLink
              to="/products"
              class="hover:text-[#6C9CE6] transition-colors"
              >All Official Merch</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?sort=latest"
              class="hover:text-[#6C9CE6] transition-colors"
              >Latest Drops</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/products?sort=popular"
              class="hover:text-[#6C9CE6] transition-colors"
              >Fan Favorites</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/wishlist"
              class="hover:text-[#6C9CE6] transition-colors"
              >Saved Wishlist</NuxtLink
            >
          </li>
        </ul>
      </div>

      <!-- Account -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#6C9CE6] mb-4"
        >
          Fan Account
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li>
            <NuxtLink
              to="/profile"
              class="hover:text-[#6C9CE6] transition-colors"
              >Crew Profile</NuxtLink
            >
          </li>
          <li>
            <NuxtLink to="/cart" class="hover:text-[#6C9CE6] transition-colors"
              >Shopping Bag</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/checkout"
              class="hover:text-[#6C9CE6] transition-colors"
              >Checkout</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/orders"
              class="hover:text-[#6C9CE6] transition-colors"
              >Order Manifest</NuxtLink
            >
          </li>
        </ul>
      </div>

      <!-- Portal & Info -->
      <div>
        <h4
          class="font-display text-xs uppercase tracking-wider text-[#7DD3FC] mb-4"
        >
          Crayon Case
        </h4>
        <ul class="space-y-2.5 text-neutral-300 font-medium">
          <li><NuxtLink to="/" class="hover:text-[#7DD3FC]">Band Home</NuxtLink></li>
          <li><NuxtLink to="/#music" class="hover:text-[#7DD3FC]">Music &amp; Releases</NuxtLink></li>
          <li><NuxtLink to="/#tour" class="hover:text-[#7DD3FC]">Tour</NuxtLink></li>
          <li>
            <NuxtLink to="/login" class="hover:text-[#7DD3FC] transition-colors"
              >Sign In</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/register"
              class="hover:text-[#7DD3FC] transition-colors"
              >Join Fan Club</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/admin"
              class="text-[#6C9CE6] hover:underline font-bold"
              >Crayon Case Admin Portal →</NuxtLink
            >
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t-2 py-5" style="border-color: #333;">
      <div
        class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono"
      >
        <p class="text-neutral-400">
          © 2026 <strong class="text-[#6C9CE6]">CRAYON CASE</strong>.
          ALL RIGHTS RESERVED.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-2">
          <span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold"
            >APPAREL</span
          >
          <span class="bg-[#6C9CE6] text-[#0F172A] px-2 py-0.5 font-bold"
            >PHYSICAL</span
          >
          <span class="bg-[#7DD3FC] text-[#0F172A] px-2 py-0.5 font-bold"
            >ART</span
          >
          <span class="bg-[#FDA4AF] text-[#0F172A] px-2 py-0.5 font-bold"
            >MUSIC</span
          >
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useToast } from "~/composables/useToast";

const { showToast } = useToast();
const newsletterEmail = ref("");

const handleSubscribe = () => {
  if (newsletterEmail.value) {
    showToast("Subscribed to Crayon Case // Official Drop Alerts!", "success");
    newsletterEmail.value = "";
  }
};
</script>
