<script setup lang="ts">
let revealObserver: IntersectionObserver | null = null

onMounted(async () => {
  await nextTick()

  const elements = [...document.querySelectorAll<HTMLElement>('.reveal')]
  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'))
    return
  }

  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible')
      else entry.target.classList.remove('is-visible')
    })
  }, { threshold: 0.14, rootMargin: '0px 0px -6%' })

  elements.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 80}ms`)
    revealObserver?.observe(element)
  })
})

onBeforeUnmount(() => revealObserver?.disconnect())
</script>

<template>
  <div>
    <a class="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
