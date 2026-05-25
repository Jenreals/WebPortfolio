<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AboutSection from './components/AboutSection.vue'
import BackgroundField from './components/BackgroundField.vue'
import ContactSection from './components/ContactSection.vue'
import CursorTechEffect from './components/CursorTechEffect.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import HeroSection from './components/HeroSection.vue'
import NavBar from './components/NavBar.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import TechMarquee from './components/TechMarquee.vue'
import {
  additionalSkills,
  education,
  experience,
  featuredProjects,
  focusAreas,
  otherProjects,
  profile,
  skillExperience,
  technologyMarquee,
} from './data/portfolio'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

const activeSection = ref('home')
const isLoading = ref(true)
const theme = ref('dark')
let revealObserver
let sectionObserver
let loadingTimer

function applyTheme(nextTheme) {
  theme.value = nextTheme
  document.documentElement.dataset.theme = nextTheme
  document.documentElement.style.colorScheme = nextTheme
  window.localStorage.setItem('portfolio-theme', nextTheme)
}

function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
}

onMounted(() => {
  const savedTheme = window.localStorage.getItem('portfolio-theme')
  applyTheme(savedTheme === 'light' ? 'light' : 'dark')

  loadingTimer = window.setTimeout(() => {
    isLoading.value = false
  }, 650)

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.16 },
  )

  document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node))

  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      })
    },
    { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
  )

  sections.forEach((section) => {
    const node = document.getElementById(section.id)
    if (node) sectionObserver.observe(node)
  })
})

onBeforeUnmount(() => {
  window.clearTimeout(loadingTimer)
  revealObserver?.disconnect()
  sectionObserver?.disconnect()
})
</script>

<template>
  <Transition name="loader">
    <div v-if="isLoading" class="fixed inset-0 z-50 grid place-items-center bg-[#090b0a]">
      <div class="w-[min(320px,80vw)]">
        <div class="mb-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
          <span>Loading portfolio</span>
          <span>Vue 3</span>
        </div>
        <div class="h-2 overflow-hidden rounded-full bg-white/10">
          <div class="loader-bar h-full rounded-full bg-[#31B574]"></div>
        </div>
      </div>
    </div>
  </Transition>

  <BackgroundField />
  <CursorTechEffect />
  <NavBar :sections="sections" :active-section="activeSection" :theme="theme" @toggle-theme="toggleTheme" />

  <main>
    <HeroSection :profile="profile" :focus-areas="focusAreas" />
    <AboutSection :profile="profile" :focus-areas="focusAreas" :education="education" />
    <SkillsSection :skills="skillExperience" :additional="additionalSkills" />
    <TechMarquee :items="technologyMarquee" />
    <ProjectsSection :featured="featuredProjects" :other="otherProjects" />
    <ExperienceSection :items="experience" />
    <ContactSection :profile="profile" />
  </main>
</template>
