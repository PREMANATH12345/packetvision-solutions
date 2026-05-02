// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  app: {
    head: {
      title: 'PacketVision — Android & iOS Apps and Enterprise Web Platforms',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'PacketVision is a premier engineering studio specializing in high-performance Android & iOS applications, enterprise web platforms, and custom software like CRM, Billing, and Attendance systems.' },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:title', content: 'PacketVision — Android & iOS Apps and Enterprise Web Platforms' },
        { property: 'og:description', content: 'We build high-performance mobile apps and enterprise software that scale.' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' }
      ]
    }
  }
})
