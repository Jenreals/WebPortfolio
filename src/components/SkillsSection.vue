<script setup>
import SectionHeader from './SectionHeader.vue'

defineProps({
  skills: {
    type: Array,
    required: true,
  },
  additional: {
    type: Array,
    required: true,
  },
})

function setSpotlight(event) {
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', `${event.clientX - bounds.left}px`)
  event.currentTarget.style.setProperty('--y', `${event.clientY - bounds.top}px`)
}

function handleLogoError(event) {
  event.currentTarget.classList.add('is-hidden')
  event.currentTarget.nextElementSibling?.classList.remove('is-hidden')
}
</script>

<template>
  <section id="skills" class="relative px-4 py-24 sm:px-6">
    <div class="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Skills"
        title="Experience labels over vague percentage meters."
        copy="Technologies are presented by real working exposure, making the stack easier to scan and more honest than arbitrary visual meters."
      />

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(skill, index) in skills"
          :key="skill.name"
          class="tech-card spotlight-card reveal group"
          :style="{ '--delay': `${index * 45}ms`, '--tone': skill.tone }"
          @pointermove="setSpotlight"
        >
          <div class="relative flex h-full min-h-48 flex-col justify-between rounded-[1.45rem] border border-white/10 bg-white/[0.045] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition duration-500 group-hover:-translate-y-1 group-hover:border-[#31B574]/50">
            <div class="flex items-start justify-between gap-4">
              <div class="logo-shell" :class="{ 'logo-shell-contrast': skill.needsContrast }">
                <img :src="skill.icon" :alt="`${skill.name} logo`" class="size-7" loading="lazy" @error="handleLogoError" />
                <span class="logo-fallback is-hidden">{{ skill.name.slice(0, 2) }}</span>
              </div>
              <span class="rounded-full border border-white/10 bg-zinc-950/50 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-zinc-400">
                {{ skill.experience }}
              </span>
            </div>

            <div class="mt-8">
              <h3 class="text-xl font-black text-white">{{ skill.name }}</h3>
              <p class="mt-3 text-sm leading-6 text-zinc-400">
                {{ skill.experience === 'Learning / Recent' ? 'Actively building and expanding with current portfolio work.' : 'Applied through production, academic, freelance, or shipped project work.' }}
              </p>
            </div>
          </div>
        </article>
      </div>

      <div class="reveal mt-5 rounded-[1.8rem] border border-white/10 bg-zinc-950/60 p-6 backdrop-blur-xl">
        <p class="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">Additional strengths</p>
        <div class="mt-5 flex flex-wrap gap-3">
          <span v-for="skill in additional" :key="skill" class="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-300 transition duration-300 hover:-translate-y-1 hover:border-[#31B574]/40 hover:bg-[#31B574]/10">
            {{ skill }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
