<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { BotMessageSquare, X, Send, User, Bot, Loader2 } from 'lucide-vue-next'

const isOpen = ref(false)
const isTyping = ref(false)
const chatContainer = ref<HTMLElement | null>(null)

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

const messages = ref<Message[]>([
  {
    id: 1,
    text: "Hello! I'm the PacketVision assistant. How can I help you today?",
    sender: 'bot',
    timestamp: new Date()
  }
])

const defaultQuestions = [
  { text: "What services do you offer?", answer: "We specialize in Native Android & iOS Apps, Enterprise Web Platforms (Vue/Nuxt/React), and Custom Software like CRMs and Billing systems." },
  { text: "How can I start a project?", answer: "You can start by clicking the 'Start a Project' button or messaging us here! We'll set up a free consultation to discuss your needs." },
  { text: "Where are you located?", answer: "We are based in Silicon Valley, CA, but we serve clients globally with our remote-first engineering team." },
  { text: "Do you offer UI/UX design?", answer: "Yes! Every project we build includes high-end UI/UX design to ensure your users have a premium experience." }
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

const handleQuestionClick = async (question: { text: string, answer: string }) => {
  // Add user message
  messages.value.push({
    id: Date.now(),
    text: question.text,
    sender: 'user',
    timestamp: new Date()
  })
  
  scrollToBottom()
  
  // Simulate bot typing
  isTyping.value = true
  
  // Random delay between 1-2 seconds
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))
  
  isTyping.value = false
  
  // Add bot response
  messages.value.push({
    id: Date.now() + 1,
    text: question.answer,
    sender: 'bot',
    timestamp: new Date()
  })
  
  scrollToBottom()
}
</script>

<template>
  <div class="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4">
    
    <!-- Chat Window -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform scale-95 opacity-0 translate-y-8"
      enter-to-class="transform scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform scale-100 opacity-100 translate-y-0"
      leave-to-class="transform scale-95 opacity-0 translate-y-8"
    >
      <div v-if="isOpen" class="w-[380px] max-w-[calc(100vw-3rem)] h-[550px] max-h-[calc(100vh-8rem)] bg-background border border-border rounded-3xl shadow-elegant overflow-hidden flex flex-col">
        
        <!-- Header -->
        <div class="bg-primary p-6 text-primary-foreground relative overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
          <div class="flex items-center justify-between relative z-10">
            <div class="flex items-center gap-3">
              <div class="size-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Bot class="size-6 text-white" />
              </div>
              <div>
                <h3 class="font-bold">PacketVision Bot</h3>
                <div class="flex items-center gap-1.5 text-xs text-white/80">
                  <span class="size-2 rounded-full bg-brand-green animate-pulse"></span>
                  Online
                </div>
              </div>
            </div>
            <button @click="toggleChat" class="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X class="size-5" />
            </button>
          </div>
        </div>

        <!-- Messages -->
        <div ref="chatContainer" class="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          <div 
            v-for="msg in messages" 
            :key="msg.id"
            :class="['flex gap-3', msg.sender === 'user' ? 'flex-row-reverse' : '']"
          >
            <div :class="['size-8 rounded-full flex items-center justify-center shrink-0', msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground']">
              <component :is="msg.sender === 'user' ? User : Bot" class="size-4" />
            </div>
            <div :class="['max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed', msg.sender === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none shadow-brand' : 'bg-secondary text-foreground rounded-tl-none']">
              {{ msg.text }}
            </div>
          </div>

          <!-- Typing Indicator -->
          <div v-if="isTyping" class="flex gap-3">
            <div class="size-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
              <Bot class="size-4" />
            </div>
            <div class="bg-secondary p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
              <span class="size-1.5 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span class="size-1.5 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span class="size-1.5 bg-muted-foreground/40 rounded-full animate-bounce"></span>
            </div>
          </div>
        </div>

        <!-- Suggested Questions -->
        <div class="p-4 border-t border-border bg-surface/50">
          <p class="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-3 px-2">Suggestions</p>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="q in defaultQuestions" 
              :key="q.text"
              @click="handleQuestionClick(q)"
              class="text-xs py-2 px-3 bg-background border border-border rounded-full hover:border-primary hover:text-primary transition-all duration-300"
            >
              {{ q.text }}
            </button>
          </div>
        </div>

        <!-- Footer Input (Read-only for now) -->
        <div class="p-4 bg-background border-t border-border flex items-center gap-2">
           <input 
             type="text" 
             placeholder="Click a suggestion above..." 
             disabled
             class="flex-1 bg-secondary/50 rounded-xl px-4 py-2 text-sm focus:outline-none opacity-50 cursor-not-allowed"
           />
           <div class="p-2 rounded-xl bg-primary/10 text-primary opacity-50">
             <Send class="size-5" />
           </div>
        </div>
      </div>
    </transition>

    <!-- Trigger Button -->
    <button 
      @click="toggleChat"
      :class="[
        'size-16 rounded-full flex items-center justify-center shadow-elegant transition-all duration-500 hover:scale-110 active:scale-95 group relative',
        isOpen ? 'bg-background border border-border text-foreground' : 'bg-primary text-primary-foreground shadow-brand'
      ]"
      aria-label="Chat with us"
    >
      <!-- Pulse Animation when closed -->
      <span v-if="!isOpen" class="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></span>
      
      <transition mode="out-in">
        <X v-if="isOpen" key="close" class="size-7" />
        <BotMessageSquare v-else key="chat" class="size-7 group-hover:rotate-12 transition-transform" />
      </transition>
    </button>

  </div>
</template>

<style scoped>
/* Hide scrollbar for Chrome, Safari and Opera */
.overflow-y-auto::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.overflow-y-auto {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}
</style>
