<script setup>
import SectionHeader from './SectionHeader.vue'

defineProps({
  profile: {
    type: Object,
    required: true,
  },
  focusAreas: {
    type: Array,
    required: true,
  },
  education: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section id="about" class="relative px-4 py-24 sm:px-6">
    <div class="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="About me"
        title="End-to-end mobile engineering with a product-minded edge."
        :copy="profile.current"
      />

      <div class="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div class="reveal rounded-[1.8rem] border border-white/10 bg-white/[0.045] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-8">
          <p class="text-xl leading-9 text-zinc-200">{{ profile.passion }}</p>
          <div class="mt-8 grid gap-4 md:grid-cols-2">
            <div class="rounded-3xl border border-white/10 bg-zinc-950/50 p-5">
              <p class="font-mono text-xs uppercase tracking-[0.2em] text-[#31B574]">Education</p>
              <h3 class="mt-3 text-xl font-black text-white">{{ education.degree }}</h3>
              <p class="mt-2 text-zinc-400">{{ education.school }}</p>
              <p class="mt-3 font-mono text-sm text-zinc-500">{{ education.period }}</p>
            </div>
            <div class="rounded-3xl border border-white/10 bg-zinc-950/50 p-5">
              <p class="font-mono text-xs uppercase tracking-[0.2em] text-[#31B574]">Objective</p>
              <p class="mt-3 leading-7 text-zinc-300">{{ profile.objective }}</p>
            </div>
          </div>
        </div>

        <div class="reveal rounded-[1.8rem] border border-white/10 bg-zinc-950/60 p-6 backdrop-blur-xl" style="--delay: 120ms">
          <p class="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">Current technology focus</p>
          <div class="mt-5 flex flex-wrap gap-3">
            <span v-for="focus in focusAreas" :key="focus" class="focus-chip rounded-full border border-[#31B574]/20 bg-[#31B574]/10 px-4 py-2 text-sm text-emerald-100">
              {{ focus }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
