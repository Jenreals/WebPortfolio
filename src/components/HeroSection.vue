<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  profile: {
    type: Object,
    required: true,
  },
  focusAreas: {
    type: Array,
    required: true,
  },
})

const introWords = computed(() => ['Kotlin', 'Jetpack Compose', 'Vue 3', 'Firebase', 'Laravel'])
const engineerHighlights = [
  { name: 'Android App Development', label: '3+ years' },
  { name: 'Kotlin + Java Production Work', label: 'Core stack' },
  { name: 'Jetpack Compose Interfaces', label: '2+ years' },
  { name: 'Firebase + SQLite Systems', label: 'Data layer' },
  { name: 'POS + Offline-first Architecture', label: 'Specialty' },
]
const pointer = ref({ x: 50, y: 50 })

function movePanel(event) {
  const bounds = event.currentTarget.getBoundingClientRect()
  pointer.value = {
    x: ((event.clientX - bounds.left) / bounds.width) * 100,
    y: ((event.clientY - bounds.top) / bounds.height) * 100,
  }
}
</script>

<template>
  <section id="home" class="relative min-h-[100dvh] overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:pt-40">
    <div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
      <div class="reveal">
        <div class="mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
          <span class="relative flex size-2.5">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-[#31B574] opacity-50"></span>
            <span class="relative inline-flex size-2.5 rounded-full bg-[#31B574]"></span>
          </span>
          <span class="font-mono text-xs uppercase tracking-[0.24em] text-zinc-300">Available for software engineering work</span>
        </div>

        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.38em] text-[#31B574]">{{ profile.location }}</p>
        <h1 class="max-w-5xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
          {{ profile.name }}
          <span class="block text-zinc-500">builds resilient mobile systems.</span>
        </h1>

        <p class="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">{{ profile.summary }}</p>

        <div class="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#projects" class="magnetic-button group inline-flex items-center justify-center rounded-full bg-[#31B574] px-6 py-3 font-bold text-zinc-950 transition duration-300 hover:bg-[#46c884] active:scale-[0.98]">
            View featured work
            <span class="ml-3 transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <a href="mailto:jenrykimcanaco.official@gmail.com" class="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur transition duration-300 hover:border-[#31B574]/60 hover:bg-[#31B574]/10 active:scale-[0.98]">
            Start a conversation
          </a>
        </div>

        <div class="mt-12 flex flex-wrap gap-3">
          <span
            v-for="word in introWords"
            :key="word"
            class="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-300"
          >
            {{ word }}
          </span>
        </div>
      </div>

      <div class="reveal relative lg:justify-self-end" style="--delay: 140ms">
        <div
          class="tilt-panel relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/60 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.10),0_40px_120px_rgba(0,0,0,0.32)] backdrop-blur-xl"
          :style="{ '--mx': `${pointer.x}%`, '--my': `${pointer.y}%` }"
          @pointermove="movePanel"
        >
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_var(--mx)_var(--my),rgba(49,181,116,0.24),transparent_34%)]"></div>
          <div class="relative rounded-[1.4rem] border border-white/10 bg-zinc-950/70 p-5">
            <div class="mb-6 flex items-center justify-between">
              <div>
                <p class="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">Engineer profile</p>
                <p class="mt-2 text-2xl font-black text-white">{{ profile.role }}</p>
              </div>
              <div class="grid size-14 place-items-center rounded-2xl bg-[#31B574] font-black text-zinc-950">JK</div>
            </div>

            <div class="space-y-3">
              <div v-for="(highlight, index) in engineerHighlights" :key="highlight.name" class="focus-row" :style="{ '--row': index }">
                <span>{{ highlight.name }}</span>
                <strong>{{ highlight.label }}</strong>
              </div>
            </div>

            <div class="mt-6 grid grid-cols-2 gap-3">
              <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p class="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">Experience</p>
                <p class="mt-2 text-xl font-black text-white">2022 - Present</p>
              </div>
              <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p class="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">Core craft</p>
                <p class="mt-2 text-xl font-black text-white">Offline-first apps</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
