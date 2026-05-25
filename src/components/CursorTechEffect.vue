<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const isActive = ref(false)
const lens = ref(null)
const dots = [ref(null), ref(null), ref(null)]

let frameId = 0
let pointerX = 0
let pointerY = 0
let lensX = 0
let lensY = 0
const trail = [
  { x: 0, y: 0 },
  { x: 0, y: 0 },
  { x: 0, y: 0 },
]

function render() {
  lensX += (pointerX - lensX) * 0.18
  lensY += (pointerY - lensY) * 0.18

  if (lens.value) {
    lens.value.style.transform = `translate3d(${lensX - 30}px, ${lensY - 30}px, 0)`
  }

  trail.forEach((dot, index) => {
    const target = index === 0 ? { x: lensX, y: lensY } : trail[index - 1]
    dot.x += (target.x - dot.x) * (0.16 - index * 0.03)
    dot.y += (target.y - dot.y) * (0.16 - index * 0.03)
    const node = dots[index].value
    if (node) node.style.transform = `translate3d(${dot.x - 5}px, ${dot.y - 5}px, 0)`
  })

  frameId = window.requestAnimationFrame(render)
}

function handlePointerMove(event) {
  pointerX = event.clientX
  pointerY = event.clientY
  isActive.value = true
}

function handlePointerLeave() {
  isActive.value = false
}

onMounted(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const finePointer = window.matchMedia('(pointer: fine)').matches
  if (prefersReducedMotion || !finePointer) return

  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerleave', handlePointerLeave)
  frameId = window.requestAnimationFrame(render)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointerleave', handlePointerLeave)
  window.cancelAnimationFrame(frameId)
})
</script>

<template>
  <div class="cursor-tech" :class="{ 'is-active': isActive }" aria-hidden="true">
    <div ref="lens" class="cursor-tech-lens">
      <span></span>
    </div>
    <i v-for="(_, index) in dots" :key="index" :ref="(node) => (dots[index].value = node)" class="cursor-tech-dot"></i>
  </div>
</template>
