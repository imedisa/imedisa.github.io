<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="shell site-footer__top">
      <a class="brand brand--footer" href="#home">
        <span class="brand__mark">M</span>
        <span class="brand__text">Medisa Hamzeh<small>Product Designer</small></span>
      </a>
      <p>Clear systems. Thoughtful interfaces.<br>Products people can trust.</p>
      <div class="site-footer__links">
        <a href="#work">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
    <ul class="shell footer__social" aria-label="Social media links">
      <li><a href="https://t.me/imedisart" target="_blank" rel="noreferrer" aria-label="Telegram"><AppIcon name="telegram" /></a></li>
      <li><a href="https://github.com/imedisa" target="_blank" rel="noreferrer" aria-label="GitHub"><AppIcon name="github" /></a></li>
      <li><a href="https://www.linkedin.com/in/medisahamzeh" target="_blank" rel="noreferrer" aria-label="LinkedIn"><AppIcon name="linkedin" /></a></li>
      <li><a href="https://www.instagram.com/imedisart/" target="_blank" rel="noreferrer" aria-label="Instagram"><AppIcon name="instagram" /></a></li>
    </ul>
    <div class="shell site-footer__bottom">
      <span>© {{ year }} Medisa Hamzeh</span>
      <span>Designed with intent</span>
    </div>
  </footer>
</template>
