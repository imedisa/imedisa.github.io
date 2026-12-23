<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number; statusMessage?: string } }>()

useSeoMeta({
  title: `${props.error.statusCode} — Medisa Hamzeh`,
  robots: 'noindex, nofollow',
})

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <main class="thanks-page">
    <div class="thanks-card">
      <p class="eyebrow"><span></span> Error {{ props.error.statusCode }}</p>
      <h1>This page took a different flow.</h1>
      <p>The page you are looking for does not exist or has moved.</p>
      <button class="button button--primary" type="button" @click="goHome">
        Back to portfolio <AppIcon name="home-alt-2" />
      </button>
    </div>
  </main>
</template>
