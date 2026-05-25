<script setup>
import SectionHeader from './SectionHeader.vue'

defineProps({
  featured: {
    type: Array,
    required: true,
  },
  other: {
    type: Array,
    required: true,
  },
})

function setTilt(event) {
  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width - 0.5
  const y = (event.clientY - bounds.top) / bounds.height - 0.5
  card.style.setProperty('--rx', `${y * -5}deg`)
  card.style.setProperty('--ry', `${x * 6}deg`)
}

function resetTilt(event) {
  event.currentTarget.style.setProperty('--rx', '0deg')
  event.currentTarget.style.setProperty('--ry', '0deg')
}
</script>

<template>
  <section id="projects" class="relative px-4 py-24 sm:px-6">
    <div class="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Featured projects"
        title="Mobile products with real-time, local-first, and POS workflows."
        copy="The featured layout highlights RescuePH, Pera Expense Tracker, and Cloudchaser POS from the resume."
      />

      <div class="grid gap-5 lg:grid-cols-6">
        <article
          v-for="(project, index) in featured"
          :key="project.name"
          class="project-card reveal group lg:col-span-2"
          :class="{ 'lg:col-span-4': index === 0 }"
          :style="{ '--delay': `${index * 110}ms` }"
          @pointermove="setTilt"
          @pointerleave="resetTilt"
        >
          <div class="relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/70 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_30px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div class="absolute inset-0 bg-gradient-to-br opacity-100" :class="project.accent"></div>
            <div class="relative flex h-full flex-col">
              <div class="mb-8 flex items-start justify-between gap-4">
                <div>
                  <p class="font-mono text-xs uppercase tracking-[0.24em] text-[#31B574]">{{ project.type }}</p>
                  <h3 class="mt-3 text-3xl font-black text-white">{{ project.name }}</h3>
                </div>
                <span class="grid size-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/10 text-xl text-white transition duration-300 group-hover:rotate-45">↗</span>
              </div>

              <p class="leading-8 text-zinc-300">{{ project.description }}</p>

              <div class="mt-7 flex flex-wrap gap-2">
                <span v-for="tech in project.stack" :key="tech" class="rounded-full border border-white/10 bg-zinc-950/50 px-3 py-2 font-mono text-xs text-zinc-300">
                  {{ tech }}
                </span>
              </div>

              <ul class="mt-7 grid gap-3 text-sm text-zinc-300 sm:grid-cols-2">
                <li v-for="feature in project.features" :key="feature" class="flex gap-3">
                  <span class="mt-2 size-1.5 shrink-0 rounded-full bg-[#31B574]"></span>
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>

      <div class="mt-5 grid gap-5 md:grid-cols-3">
        <article v-for="(project, index) in other" :key="project.name" class="reveal rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl" :style="{ '--delay': `${index * 80}ms` }">
          <h3 class="text-xl font-black text-white">{{ project.name }}</h3>
          <p class="mt-3 leading-7 text-zinc-400">{{ project.description }}</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <span v-for="tech in project.stack" :key="tech" class="rounded-full bg-zinc-950/70 px-3 py-1.5 font-mono text-xs text-zinc-400 ring-1 ring-white/10">
              {{ tech }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
