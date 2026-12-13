export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: false },
  experimental: {
    appManifest: false,
  },
  modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt"],
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      title: "CRAYON CASE // OFFICIAL MERCH STORE",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "CRAYON CASE // OFFICIAL MERCH ARCHIVE — Indie and alternative music, limited physical releases, graphic tees, accessories and collectibles.",
        },
        { name: "theme-color", content: "#6C9CE6" },
      ],
      script: [
        {
          // Apply the saved theme before first paint to avoid a flash.
          innerHTML: `(function(){try{var t=localStorage.getItem('crayon-case-theme');var d=t!=='light';document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){document.documentElement.classList.add('dark');}})();`,
        },
      ],
      link: [
        { rel: "icon", type: "image/jpeg", href: "/crayon-icon.jpg?v=1" },
        { rel: "apple-touch-icon", href: "/crayon-icon.jpg?v=1" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap",
        },
      ],
    },
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "/api",
    },
  },
  vite: {
    server: {
      allowedHosts: true,
      hmr: {
        clientPort: 443,
      },
    },
  },
  routeRules: {
    "/api/**": {
      proxy: "http://localhost:8080/api/**",
    },
    "/uploads/**": {
      proxy: "http://localhost:8080/uploads/**",
    },
  },
});
