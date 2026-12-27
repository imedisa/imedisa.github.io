<script setup lang="ts">
const header = ref<HTMLElement | null>(null)
const activeSection = ref('')

let sectionObserver: IntersectionObserver | null = null

function updateHeader() {
  header.value?.classList.toggle('is-scrolled', window.scrollY > 24)
}

function toggleTheme() {
  const root = document.documentElement
  const isDark = root.classList.toggle('dark-theme')
  try {
    localStorage.setItem('medisa-theme', isDark ? 'dark' : 'light')
  } catch {}
}

onMounted(async () => {
  updateHeader()
  window.addEventListener('scroll', updateHeader, { passive: true })

  await nextTick()

  if ('IntersectionObserver' in window) {
    sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        activeSection.value = (entry.target as HTMLElement).id
      })
    }, { rootMargin: '-35% 0px -55%', threshold: 0 })
    document.querySelectorAll('main section[id]').forEach((section) => sectionObserver?.observe(section))
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateHeader)
  sectionObserver?.disconnect()
})
</script>

<template>
  <header ref="header" class="site-header" id="site-header">
    <nav class="nav shell" aria-label="Primary navigation">
      <a class="brand" href="#home" aria-label="Medisa Hamzeh, home">
        <span class="brand__mark" aria-hidden="true">MH</span>
        <span class="brand__text">Medisa Hamzeh<small>Product Designer</small></span>
      </a>

      <div class="nav__links" id="nav-links">
        <a href="#work" :class="{ 'is-active': activeSection === 'work' }" aria-label="Projects">
          <AppIcon name="briefcase-alt-2" /><span class="nav__label">Projects</span>
        </a>
        <a href="#experience" :class="{ 'is-active': activeSection === 'experience' }" aria-label="Experience">
          <AppIcon name="award" /><span class="nav__label">Experience</span>
        </a>
        <a href="#about" :class="{ 'is-active': activeSection === 'about' }" aria-label="About">
          <AppIcon name="user" /><span class="nav__label">About</span>
        </a>
        <a class="nav__contact" href="#contact" :class="{ 'is-active': activeSection === 'contact' }" aria-label="Contact">
          <AppIcon name="message-square-dots" /><span class="nav__label">Contact</span>
        </a>
      </div>

      <button class="theme-toggle" type="button" aria-label="Switch color theme" title="Switch color theme" @click="toggleTheme">
        <span class="theme-toggle__icon" aria-hidden="true">◐</span>
      </button>
    </nav>
  </header>
</template>
