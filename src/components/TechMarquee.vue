<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
  },
})

function handleLogoError(event) {
  event.currentTarget.classList.add('is-hidden')
  event.currentTarget.nextElementSibling?.classList.remove('is-hidden')
}
</script>

<template>
  <section class="relative w-full py-10" aria-label="Technology marquee">
    <div class="marquee-band w-full overflow-hidden border-y border-white/10 bg-white/[0.035] py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
      <div class="marquee-track">
        <div v-for="cycle in 2" :key="cycle" class="marquee-row" aria-hidden="true">
          <div v-for="item in items" :key="`${cycle}-${item.name}`" class="marquee-chip">
            <span class="marquee-logo" :class="{ 'logo-shell-contrast': item.needsContrast }">
              <img :src="item.icon" :alt="`${item.name} logo`" class="size-7" loading="lazy" @error="handleLogoError" />
              <span class="logo-fallback is-hidden">{{ item.name.slice(0, 2) }}</span>
            </span>
            <span>{{ item.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
