<script setup>
import SectionHeader from './SectionHeader.vue'

defineProps({
  items: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section id="experience" class="relative px-4 py-24 sm:px-6">
    <div class="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Experience"
        title="A timeline of ownership, production systems, and independent builds."
        copy="Professional and freelance experience from Android, POS, AI-assisted apps, and production maintenance."
      />

      <div class="relative ml-3 border-l border-white/10 pl-7 md:ml-6 md:pl-10">
        <article v-for="(item, index) in items" :key="item.role" class="timeline-item reveal relative pb-12" :style="{ '--delay': `${index * 120}ms` }">
          <span class="absolute -left-[2.18rem] top-1 grid size-5 place-items-center rounded-full border border-[#31B574]/50 bg-zinc-950 md:-left-[3.18rem]">
            <span class="size-2 rounded-full bg-[#31B574]"></span>
          </span>
          <div class="rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p class="font-mono text-xs uppercase tracking-[0.24em] text-[#31B574]">{{ item.period }}</p>
                <h3 class="mt-3 text-2xl font-black text-white">{{ item.role }}</h3>
                <p class="mt-1 text-zinc-400">{{ item.company }}</p>
              </div>
            </div>
            <ul class="mt-6 grid gap-3 text-zinc-300">
              <li v-for="point in item.points" :key="point" class="flex gap-3">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-[#31B574]"></span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
