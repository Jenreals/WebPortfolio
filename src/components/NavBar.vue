<script setup>
defineProps({
  sections: {
    type: Array,
    required: true,
  },
  activeSection: {
    type: String,
    default: 'home',
  },
  theme: {
    type: String,
    default: 'dark',
  },
})

defineEmits(['toggle-theme'])
</script>

<template>
  <header class="fixed left-0 right-0 top-0 z-40 px-4 pt-4 sm:px-6">
    <nav
      class="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-zinc-950/70 px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.10),0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl"
      aria-label="Primary navigation"
    >
      <a href="#home" class="group flex items-center gap-3 rounded-full py-1 pl-1 pr-3 text-sm font-semibold text-zinc-100">
        <span class="grid size-9 place-items-center rounded-full bg-[#31B574] text-sm font-black text-zinc-950 transition-transform duration-300 group-hover:rotate-6">
          JK
        </span>
        <span class="hidden sm:inline">Jenry Canaco</span>
      </a>

      <div class="hidden items-center gap-1 md:flex">
        <a
          v-for="section in sections"
          :key="section.id"
          :href="`#${section.id}`"
          class="rounded-full px-4 py-2 text-sm text-zinc-400 transition duration-300 hover:bg-white/5 hover:text-white"
          :class="{ 'bg-white/10 text-white': activeSection === section.id }"
        >
          {{ section.label }}
        </a>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="theme-toggle grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-zinc-100 transition duration-300 hover:border-[#31B574]/50 hover:bg-[#31B574]/10 active:scale-[0.96]"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="$emit('toggle-theme')"
        >
          <svg v-if="theme === 'light'" class="size-5 theme-bulb" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 18h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path d="M10 21h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path d="M8.25 14.7c-1.35-1.02-2.25-2.62-2.25-4.45A6 6 0 0 1 12 4.25a6 6 0 0 1 6 6c0 1.83-.9 3.43-2.25 4.45-.63.48-1.02 1.02-1.17 1.8H9.42c-.15-.78-.54-1.32-1.17-1.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
            <path d="M12 1.9v-1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path d="M19.1 3.9l.7-.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path d="M4.2 3.2l.7.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <svg v-else class="size-5 theme-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 14.2A7.8 7.8 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
          </svg>
        </button>

        <a
          href="mailto:jenrykimcanaco.official@gmail.com"
          class="magnetic-button rounded-full bg-white px-4 py-2 text-sm font-bold text-zinc-950 transition duration-300 hover:bg-[#31B574] active:scale-[0.98]"
        >
          Contact
        </a>
      </div>
    </nav>
  </header>
</template>
