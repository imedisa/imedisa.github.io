<script setup lang="ts">
definePageMeta({ layout: false })

useSeoMeta({
  title: 'Message sent — Medisa Hamzeh',
  description: 'Thank you for reaching out to Medisa Hamzeh.',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <main class="thanks-page">
    <div class="thanks-card">
      <span class="thanks-card__mark" aria-hidden="true">✓</span>
      <p class="eyebrow"><span></span> Message sent</p>
      <h1>Thank you for reaching out.</h1>
      <p>Your message is on its way to Medisa’s inbox. She’ll get back to you as soon as possible.</p>
      <a class="button button--primary" href="/">Back to portfolio <AppIcon name="home-alt-2" /></a>
    </div>
  </main>
</template>
