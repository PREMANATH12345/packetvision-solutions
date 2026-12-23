<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { BotMessageSquare, X, Send, User, Bot, ArrowRight } from 'lucide-vue-next'

const isOpen = ref(false)
const isTyping = ref(false)
const userInput = ref('')
const chatContainer = ref<HTMLElement | null>(null)

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  actionLink?: string
  actionLabel?: string
}

const messages = ref<Message[]>([
  {
    id: 1,
    text: "Hi there! I'm the PacketVision studio assistant. Ask about timelines, pricing, mobile apps, or custom software.",
    sender: 'bot',
  }
])

const defaultQuestions = [
  { text: "What services do you offer?", answer: "We build Native Android & iOS Apps, Enterprise Web Platforms (Vue/Nuxt/React), Cloud & AI infrastructure, and Custom CRM/Billing systems.", link: "/services", linkLabel: "Explore Services" },
  { text: "How fast can we launch?", answer: "We ship weekly staging links every Friday. MVPs typically launch in 4–8 weeks, while full enterprise systems take 8–16 weeks.", link: "/process", linkLabel: "See Our Process" },
  { text: "Do I own the source code?", answer: "100% yes. Upon completion, full IP and GitHub repositories transfer directly to your company with zero vendor lock-in.", link: "/faq", linkLabel: "Read FAQ" },
]

const toggleChat = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    scrollToBottom()
  }
}

const scrollToBottom = async () => {
  await nextTick()
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

const replyWithDelay = async (answer: string, link?: string, linkLabel?: string) => {
  isTyping.value = true
  await new Promise(resolve => setTimeout(resolve, 650))
  isTyping.value = false
  messages.value.push({
    id: Date.now() + 1,
    text: answer,
    sender: 'bot',
    actionLink: link,
    actionLabel: linkLabel,
  })
  scrollToBottom()
}

const handleQuestionClick = async (question: { text: string, answer: string, link?: string, linkLabel?: string }) => {
  messages.value.push({
    id: Date.now(),
    text: question.text,
    sender: 'user',
  })
  scrollToBottom()
  await replyWithDelay(question.answer, question.link, question.linkLabel)
}

const handleSend = async () => {
  const text = userInput.value.trim()
  if (!text || isTyping.value) return
  userInput.value = ''

  messages.value.push({
    id: Date.now(),
    text,
    sender: 'user',
  })
  scrollToBottom()

  const lower = text.toLowerCase()
  if (lower.includes('price') || lower.includes('cost') || lower.includes('quote') || lower.includes('budget')) {
    await replyWithDelay("Web platforms start from ₹5,000, mobile apps from ₹10,000, and custom enterprise software is scoped cleanly to your requirements. Want a fast tailored quote?", "/contact", "Get a Free Quote")
  } else if (lower.includes('app') || lower.includes('android') || lower.includes('ios') || lower.includes('mobile')) {
    await replyWithDelay("We specialize in high-performance React Native, Flutter, Swift, and Kotlin apps—including full Google Play & App Store publishing.", "/services/mobile", "View Mobile Packages")
  } else if (lower.includes('crm') || lower.includes('erp') || lower.includes('billing') || lower.includes('custom')) {
    await replyWithDelay("We engineer bespoke CRM, automated billing, attendance, and ERP platforms built around your exact business workflow.", "/services/custom", "Explore Custom Software")
  } else {
    await replyWithDelay("Great question! Our senior architects can walk through your exact goals in a free 20-minute discovery call.", "/contact", "Book Discovery Call")
  }
}
</script>

<template>
  <div class="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4">
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform scale-95 opacity-0 translate-y-6"
      enter-to-class="transform scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform scale-100 opacity-100 translate-y-0"
      leave-to-class="transform scale-95 opacity-0 translate-y-6"
    >
      <div v-if="isOpen" class="w-[370px] max-w-[calc(100vw-2.5rem)] h-[520px] max-h-[calc(100vh-7rem)] bg-background border border-border rounded-3xl shadow-elegant overflow-hidden flex flex-col">
        <!-- Header -->
        <div class="bg-primary p-5 text-primary-foreground relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent pointer-events-none"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="flex items-center gap-3">
              <div class="size-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Bot class="size-5 text-white" />
              </div>
              <div>
                <h3 class="font-display font-bold text-sm">PacketVision Assistant</h3>
                <div class="flex items-center gap-1.5 text-[11px] text-white/85">
                  <span class="size-2 rounded-full bg-brand-green animate-pulse"></span>
                  Engineers Online
                </div>
              </div>
            </div>
            <button @click="toggleChat" aria-label="Close chat" class="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X class="size-4" />
            </button>
          </div>
        </div>

        <!-- Messages -->
        <div ref="chatContainer" class="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth">
          <div
            v-for="msg in messages"
            :key="msg.id"
            :class="['flex gap-2.5', msg.sender === 'user' ? 'flex-row-reverse' : '']"
          >
            <div :class="['size-7 rounded-full flex items-center justify-center shrink-0 mt-1', msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground']">
              <component :is="msg.sender === 'user' ? User : Bot" class="size-3.5" />
            </div>
            <div class="max-w-[82%] space-y-2">
              <div :class="['p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed', msg.sender === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-secondary text-foreground rounded-tl-none']">
                {{ msg.text }}
              </div>
              <NuxtLink
                v-if="msg.actionLink"
                :to="msg.actionLink"
                @click="isOpen = false"
                class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pl-1"
              >
                {{ msg.actionLabel }}
                <ArrowRight class="size-3" />
              </NuxtLink>
            </div>
          </div>

          <div v-if="isTyping" class="flex gap-2.5">
            <div class="size-7 rounded-full bg-secondary flex items-center justify-center shrink-0">
              <Bot class="size-3.5" />
            </div>
            <div class="bg-secondary px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1">
              <span class="size-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span class="size-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span class="size-1.5 bg-muted-foreground/50 rounded-full animate-bounce"></span>
            </div>
          </div>
        </div>

        <!-- Suggested Questions -->
        <div class="px-4 py-3 border-t border-border bg-surface/60">
          <p class="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2">Quick topics</p>
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="q in defaultQuestions"
              :key="q.text"
              @click="handleQuestionClick(q)"
              class="text-[11px] py-1.5 px-2.5 bg-background border border-border rounded-full hover:border-primary hover:text-primary transition-all duration-200"
            >
              {{ q.text }}
            </button>
          </div>
        </div>

        <!-- Interactive Input -->
        <form @submit.prevent="handleSend" class="p-3 bg-background border-t border-border flex items-center gap-2">
          <input
            v-model="userInput"
            type="text"
            placeholder="Ask about apps, pricing, timelines..."
            class="flex-1 bg-secondary/60 border border-border rounded-xl px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <button
            type="submit"
            aria-label="Send message"
            class="p-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Send class="size-4" />
          </button>
        </form>
      </div>
    </transition>

    <button
      @click="toggleChat"
      :class="[
        'size-14 rounded-full flex items-center justify-center shadow-elegant transition-all duration-300 hover:scale-105 active:scale-95 group relative',
        isOpen ? 'bg-background border border-border text-foreground' : 'bg-primary text-primary-foreground shadow-brand'
      ]"
      aria-label="Chat with us"
    >
      <span v-if="!isOpen" class="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></span>
      <X v-if="isOpen" class="size-6" />
      <BotMessageSquare v-else class="size-6 group-hover:rotate-6 transition-transform" />
    </button>
  </div>
</template>

<style scoped>
.overflow-y-auto::-webkit-scrollbar {
  display: none;
}
.overflow-y-auto {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
