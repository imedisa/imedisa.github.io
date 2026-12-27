<script setup lang="ts">
const socialLinks = [
  { href: 'https://www.linkedin.com/in/medisahamzeh', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://github.com/imedisa', label: 'GitHub', icon: 'github' },
  { href: 'https://www.instagram.com/imedisart/', label: 'Instagram', icon: 'instagram' },
  { href: 'https://t.me/imedisart', label: 'Telegram', icon: 'telegram' },
]
</script>

<template>
  <section class="hero shell" id="home">
    <div class="hero__copy reveal">
      <p class="eyebrow"><span></span> Product design · Fintech · Tehran</p>
      <h1>I turn complex flows into <em>clear, confident</em> products.</h1>
      <p class="hero__lede">I’m Medisa, a product designer with hands-on fintech experience and a 3+ year front-end foundation. I design scalable interfaces and bridge the gap from user flow to implementation.</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#work">Explore projects <AppIcon name="book-open" /></a>
        <a class="button button--text" href="/assets/pdf/Medisa_Hamzeh_Resume-public.pdf" download>Download résumé <AppIcon name="download" /></a>
      </div>
      <ul class="hero__facts" aria-label="Career highlights">
        <li><strong>2025—Now</strong><span>Product design in fintech</span></li>
        <li><strong>3+ years</strong><span>Front-end foundation</span></li>
        <li><strong>EN · DE</strong><span>C1 English · B2 German</span></li>
      </ul>
    </div>

    <div class="hero__visual reveal">
      <div class="image_features">
        <img
          src="/assets/img/photo_6_2024-07-23_14-21-56.jpg"
          alt="Purple pixel-art design workspace"
          class="home__img"
          width="380"
          height="221"
          fetchpriority="high"
          decoding="async"
        >
      </div>
      <p class="hero__visual-note">Designing clear and trustworthy digital products.</p>
    </div>

    <div class="home__social" aria-label="Social media links">
      <a
        v-for="social in socialLinks"
        :key="social.label"
        :href="social.href"
        target="_blank"
        rel="noreferrer"
        class="home__social-link"
        :aria-label="social.label"
      >
        <AppIcon :name="social.icon" />
      </a>
    </div>
  </section>
</template>
