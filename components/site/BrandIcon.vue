<script setup lang="ts">
export type BrandKey =
  | 'whatsapp'
  | 'meta'
  | 'facebook'
  | 'instagram'
  | 'gmail'
  | 'google'
  | 'android'
  | 'apple'
  | 'aws'
  | 'razorpay'
  | 'stripe'
  | 'slack'
  | 'github'
  | 'hubspot'

defineProps<{
  name: BrandKey
  sizeClass?: string
}>()
</script>

<template>
  <span :class="['inline-flex items-center justify-center shrink-0', sizeClass || 'size-7']" aria-hidden="true">
    <!-- WhatsApp -->
    <svg v-if="name === 'whatsapp'" viewBox="0 0 32 32" class="w-full h-full">
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M16 7.5a8.45 8.45 0 0 0-7.27 12.76L7.6 24.4l4.27-1.11A8.45 8.45 0 1 0 16 7.5Zm4.93 11.9c-.21.59-1.22 1.13-1.68 1.2-.43.06-.98.09-1.58-.1-.36-.12-.83-.27-1.43-.53-2.51-1.08-4.15-3.61-4.27-3.78-.12-.17-1.02-1.36-1.02-2.6 0-1.23.65-1.84.88-2.09.23-.25.5-.31.67-.31h.48c.15 0 .36-.06.56.43.21.5.71 1.73.77 1.86.06.12.1.27.02.44-.08.17-.12.27-.25.42-.13.15-.26.33-.38.45-.12.12-.25.25-.11.49.15.25.65 1.07 1.4 1.74.96.86 1.78 1.12 2.02 1.25.25.12.39.1.54-.06.15-.17.63-.73.8-.98.17-.25.33-.21.56-.12.23.08 1.46.69 1.71.81.25.13.42.19.48.29.06.11.06.61-.15 1.2Z"
      />
    </svg>

    <!-- Meta -->
    <svg v-else-if="name === 'meta'" viewBox="0 0 32 32" class="w-full h-full">
      <defs>
        <linearGradient id="metaGrad" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stop-color="#0081FB" />
          <stop offset="50%" stop-color="#0064E0" />
          <stop offset="100%" stop-color="#00A6FB" />
        </linearGradient>
      </defs>
      <path
        fill="none"
        stroke="url(#metaGrad)"
        stroke-width="3.2"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M11.6 10.2c-3.5 0-6.6 3.9-6.6 8.3 0 2.9 1.5 4.7 3.8 4.7 2.4 0 4.3-2.1 7.2-6.8 2.9-4.7 4.8-6.2 7.2-6.2 3.4 0 5.8 3.2 5.8 7.5 0 3.3-1.8 5.5-4.4 5.5-2.3 0-4.2-1.8-7.1-6.5-2.9-4.6-4.1-6.5-5.9-6.5Z"
      />
    </svg>

    <!-- Facebook -->
    <svg v-else-if="name === 'facebook'" viewBox="0 0 32 32" class="w-full h-full">
      <circle cx="16" cy="16" r="15" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M21.2 20.4l.7-4.4h-4.2v-2.8c0-1.2.6-2.4 2.5-2.4h2V7s-1.8-.3-3.5-.3c-3.5 0-5.8 2.1-5.8 6v3.3H9v4.4h3.9V31a15.3 15.3 0 0 0 4.8 0V20.4h3.5Z"
      />
    </svg>

    <!-- Instagram -->
    <svg v-else-if="name === 'instagram'" viewBox="0 0 32 32" class="w-full h-full">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stop-color="#FDF497" />
          <stop offset="10%" stop-color="#FDF497" />
          <stop offset="45%" stop-color="#FD5949" />
          <stop offset="60%" stop-color="#D6249F" />
          <stop offset="90%" stop-color="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#igGrad)" />
      <rect x="7.5" y="7.5" width="17" height="17" rx="5" fill="none" stroke="#FFFFFF" stroke-width="2.1" />
      <circle cx="16" cy="16" r="4.1" fill="none" stroke="#FFFFFF" stroke-width="2.1" />
      <circle cx="21.4" cy="10.6" r="1.2" fill="#FFFFFF" />
    </svg>

    <!-- Gmail -->
    <svg v-else-if="name === 'gmail'" viewBox="0 0 32 32" class="w-full h-full">
      <path fill="#4285F4" d="M3 9.5V24a2 2 0 0 0 2 2h3.8V14.8L3 10.5Z" />
      <path fill="#34A853" d="M29 9.5V24a2 2 0 0 1-2 2h-3.8V14.8L29 10.5Z" />
      <path fill="#FBBC04" d="M23.2 14.8V8.4L29 10.5l-5.8 4.3Z" />
      <path fill="#EA4335" d="M8.8 14.8V8.4L16 13.8l7.2-5.4v6.4L16 20.2l-7.2-5.4Z" />
      <path fill="#C5221F" d="M3 10.5l5.8-2.1v6.4L3 10.5Z" />
      <path fill="#EA4335" d="M3 10.5c0-1.9 2.1-3 3.7-1.9L8.8 10V8.4L6.6 6.8C4.4 5.2 2 6.8 2 9.4v1.1h1Z" />
      <path fill="#FBBC04" d="M29 10.5c0-1.9-2.1-3-3.7-1.9L23.2 10V8.4l2.2-1.6c2.2-1.6 4.6 0 4.6 2.6v1.1h-1Z" />
    </svg>

    <!-- Google -->
    <svg v-else-if="name === 'google'" viewBox="0 0 32 32" class="w-full h-full">
      <path fill="#4285F4" d="M29.4 16.3c0-1-.1-2-.3-2.9H16v5.5h7.5a6.4 6.4 0 0 1-2.8 4.2v3.5h4.5c2.6-2.4 4.2-6 4.2-10.3Z" />
      <path fill="#34A853" d="M16 30c3.8 0 7-1.3 9.3-3.4l-4.5-3.5c-1.3.9-2.9 1.4-4.8 1.4-3.7 0-6.8-2.5-7.9-5.8H3.4v3.6A14 14 0 0 0 16 30Z" />
      <path fill="#FBBC05" d="M8.1 18.7a8.4 8.4 0 0 1 0-5.4V9.7H3.4a14 14 0 0 0 0 12.6l4.7-3.6Z" />
      <path fill="#EA4335" d="M16 7.5c2.1 0 3.9.7 5.4 2.1l4-4C23 3.4 19.8 2 16 2A14 14 0 0 0 3.4 9.7l4.7 3.6C9.2 10 12.3 7.5 16 7.5Z" />
    </svg>

    <!-- Android -->
    <svg v-else-if="name === 'android'" viewBox="0 0 32 32" class="w-full h-full">
      <path
        fill="#3DDC84"
        d="M22.8 11.4l2-3.4a.6.6 0 0 0-.2-.8.6.6 0 0 0-.8.2l-2 3.5A12.3 12.3 0 0 0 16 9.6c-2.1 0-4.1.5-5.8 1.3l-2-3.5a.6.6 0 0 0-.8-.2.6.6 0 0 0-.2.8l2 3.4A11.4 11.4 0 0 0 4 20.6h24a11.4 11.4 0 0 0-5.2-9.2Zm-11.6 5.4a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm9.6 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z"
      />
      <rect x="6" y="21.8" width="20" height="3.2" rx="1.6" fill="#3DDC84" opacity="0.85" />
    </svg>

    <!-- Apple iOS -->
    <svg v-else-if="name === 'apple'" viewBox="0 0 32 32" class="w-full h-full fill-foreground">
      <path d="M21.2 17c0-3.1 2.5-4.6 2.6-4.7-1.4-2.1-3.7-2.4-4.5-2.4-1.9-.2-3.7 1.1-4.7 1.1-1 0-2.5-1.1-4.1-1.1-2.1 0-4 1.2-5.1 3.1-2.2 3.8-.6 9.4 1.6 12.5 1.1 1.5 2.3 3.2 4 3.1 1.6-.1 2.2-1 4.1-1s2.5 1 4.1 1c1.7 0 2.8-1.5 3.9-3.1 1.2-1.8 1.7-3.5 1.7-3.6-.1-.1-3.6-1.4-3.6-4.9Zm-3.1-9c.9-1.1 1.5-2.5 1.3-4-1.3.1-2.8.8-3.7 1.9-.8.9-1.5 2.4-1.3 3.9 1.4.1 2.8-.7 3.7-1.8Z" />
    </svg>

    <!-- AWS -->
    <svg v-else-if="name === 'aws'" viewBox="0 0 32 32" class="w-full h-full">
      <text x="16" y="16" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="10.5" class="fill-foreground">AWS</text>
      <path fill="none" stroke="#FF9900" stroke-width="2.4" stroke-linecap="round" d="M5.5 21.5c6.5 4.2 14.5 4.2 21 0" />
      <path fill="none" stroke="#FF9900" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M23.5 19.6l3.2 1.8-1.4 3.3" />
    </svg>

    <!-- Razorpay -->
    <svg v-else-if="name === 'razorpay'" viewBox="0 0 32 32" class="w-full h-full">
      <rect x="2" y="2" width="28" height="28" rx="7" fill="#072654" />
      <path fill="#3395FF" d="M18.6 7.5L13 24.5h3.9l5.6-17h-3.9Z" />
      <path fill="#FFFFFF" d="M12.5 14.2L9.5 24.5h3.6l3-10.3h-3.6Z" />
    </svg>

    <!-- Stripe -->
    <svg v-else-if="name === 'stripe'" viewBox="0 0 32 32" class="w-full h-full">
      <rect x="2" y="2" width="28" height="28" rx="7" fill="#635BFF" />
      <path
        fill="#FFFFFF"
        d="M15.1 13.1c0-.9.7-1.2 1.9-1.2 1.7 0 3.8.5 5.4 1.4V8.8c-1.8-.7-3.6-1-5.4-1-4.4 0-7.4 2.3-7.4 6.2 0 6 8.3 5 8.3 7.6 0 1-.9 1.4-2.1 1.4-1.8 0-4.2-.8-6-1.8v4.5c2 .9 4 1.3 6 1.3 4.5 0 7.7-2.2 7.7-6.2 0-6.5-8.4-5.3-8.4-7.7Z"
      />
    </svg>

    <!-- Slack -->
    <svg v-else-if="name === 'slack'" viewBox="0 0 32 32" class="w-full h-full">
      <path fill="#E01E5A" d="M8.5 19.2a2.4 2.4 0 1 1-2.4-2.4h2.4v2.4Zm1.2 0a2.4 2.4 0 1 1 4.8 0v6a2.4 2.4 0 1 1-4.8 0v-6Z" />
      <path fill="#36C5F0" d="M12.8 8.5a2.4 2.4 0 1 1 2.4-2.4v2.4h-2.4Zm0 1.2a2.4 2.4 0 1 1 0 4.8h-6a2.4 2.4 0 1 1 0-4.8h6Z" />
      <path fill="#2EB67D" d="M23.5 12.8a2.4 2.4 0 1 1 2.4 2.4h-2.4v-2.4Zm-1.2 0a2.4 2.4 0 1 1-4.8 0v-6a2.4 2.4 0 1 1 4.8 0v6Z" />
      <path fill="#ECB22E" d="M19.2 23.5a2.4 2.4 0 1 1-2.4 2.4v-2.4h2.4Zm0-1.2a2.4 2.4 0 1 1 0-4.8h6a2.4 2.4 0 1 1 0 4.8h-6Z" />
    </svg>

    <!-- GitHub -->
    <svg v-else-if="name === 'github'" viewBox="0 0 32 32" class="w-full h-full fill-foreground">
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M16 3a13 13 0 0 0-4.1 25.3c.7.1.9-.3.9-.6v-2.4c-3.7.8-4.5-1.6-4.5-1.6-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3.1 1.4 3.8 1.1.1-.8.5-1.4.8-1.7-3-.3-6.1-1.5-6.1-6.6 0-1.5.5-2.6 1.4-3.6-.1-.3-.6-1.7.1-3.5 0 0 1.1-.4 3.6 1.4a12.5 12.5 0 0 1 6.6 0c2.5-1.8 3.6-1.4 3.6-1.4.7 1.8.2 3.2.1 3.5.9 1 1.4 2.1 1.4 3.6 0 5.1-3.1 6.3-6.1 6.6.5.4.9 1.2.9 2.4v3.5c0 .3.2.8.9.6A13 13 0 0 0 16 3Z"
      />
    </svg>

    <!-- HubSpot -->
    <svg v-else-if="name === 'hubspot'" viewBox="0 0 32 32" class="w-full h-full">
      <path
        fill="#FF7A59"
        d="M22.2 12.5V9.1a2.3 2.3 0 0 0 1.3-2.1 2.3 2.3 0 0 0-4.6 0c0 .9.5 1.7 1.3 2.1v3.4a5.5 5.5 0 0 0-2.6 1.2l-6.9-5.4a2.6 2.6 0 1 0-1.4 1.8l6.7 5.2a5.5 5.5 0 0 0 .1 5.9l-2 2a2.2 2.2 0 0 0-.7-.1 2.3 2.3 0 1 0 2.3 2.3c0-.3-.1-.5-.1-.7l2-2a5.5 5.5 0 1 0 4.5-10.2Zm-1.1 8.3a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
      />
    </svg>
  </span>
</template>
