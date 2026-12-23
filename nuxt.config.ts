// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'PacketVision — Android & iOS Apps, Enterprise Web & Custom Software',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'theme-color', content: '#1d4ed8' },
        {
          name: 'description',
          content: 'PacketVision is a senior-led software engineering studio building native Android & iOS mobile apps, enterprise web platforms, custom CRM & billing systems, and Meta, WhatsApp, and Gmail integrations.'
        },
        {
          name: 'keywords',
          content: 'PacketVision, mobile app development, Android iOS app agency, enterprise web development, custom CRM software, automated billing software, WhatsApp Business API integration, Meta CAPI integration, Gmail Workspace automation, Nuxt Vue React studio'
        },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:site_name', content: 'PacketVision Solutions' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:title', content: 'PacketVision — Android & iOS Apps, Enterprise Web & Custom Software' },
        {
          property: 'og:description',
          content: 'High-performance mobile apps, enterprise web platforms, custom CRM/ERP software, and official Meta, WhatsApp, and Gmail integrations.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: '/images/studio-collaboration.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'PacketVision — Engineering Studio' },
        { name: 'twitter:description', content: 'Android & iOS apps, SaaS platforms, custom CRM & billing software, and WhatsApp/Meta/Gmail automations.' },
        { name: 'twitter:image', content: '/images/studio-collaboration.jpg' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/logo.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'PacketVision Solutions',
            url: 'https://packetvision.solutions',
            logo: 'https://packetvision.solutions/logo.png',
            email: 'hello@packetvision.solutions',
            description: 'Senior software engineering studio specializing in Android & iOS apps, enterprise web platforms, custom CRM & billing systems, and Meta, WhatsApp, and Gmail automation.',
            sameAs: [
              'https://www.linkedin.com/in/premanath',
              'https://www.linkedin.com/in/nanthakumars016'
            ]
          })
        }
      ]
    }
  }
})
