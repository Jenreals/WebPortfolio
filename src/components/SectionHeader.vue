<script setup>
defineProps({
  eyebrow: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  copy: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="reveal mb-10 max-w-3xl">
    <p class="mb-4 font-mono text-xs uppercase tracking-[0.28em] text-[#31B574]">{{ eyebrow }}</p>
    <h2 class="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">{{ title }}</h2>
    <p v-if="copy" class="mt-5 max-w-2xl text-base leading-8 text-zinc-400">{{ copy }}</p>
  </div>
</template>
