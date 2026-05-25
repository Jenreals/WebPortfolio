<script setup>
import SectionHeader from './SectionHeader.vue'

defineProps({
  profile: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section id="contact" class="relative px-4 py-24 sm:px-6">
    <div class="mx-auto max-w-7xl">
      <SectionHeader
        eyebrow="Contact"
        title="Let’s build practical software with a polished front end."
        copy="Reach out for Android development, Vue/Laravel web work, Firebase systems, POS applications, and product-focused engineering."
      />

      <div class="reveal grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div class="rounded-[1.8rem] border border-white/10 bg-[#31B574] p-7 text-zinc-950">
          <p class="font-mono text-xs uppercase tracking-[0.24em] opacity-70">Direct line</p>
          <a class="mt-4 block break-words text-3xl font-black tracking-tight" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
          <p class="mt-6 font-semibold">{{ profile.phone }}</p>
        </div>

        <div class="rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
          <div class="grid gap-4 sm:grid-cols-2">
            <a :href="`mailto:${profile.email}`" class="contact-link">
              <span>Email</span>
              <strong>{{ profile.email }}</strong>
            </a>
            <a href="#" class="contact-link">
              <span>GitHub</span>
              <strong>{{ profile.github }}</strong>
            </a>
            <a href="#" class="contact-link">
              <span>LinkedIn</span>
              <strong>{{ profile.linkedin }}</strong>
            </a>
            <div class="contact-link">
              <span>Location</span>
              <strong>{{ profile.location }}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
