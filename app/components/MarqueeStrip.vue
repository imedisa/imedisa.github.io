<script setup lang="ts">
const items = [
  'Product thinking',
  'User flows',
  'Design systems',
  'Interactive prototypes',
  'Visual identity',
  'Design to code',
]
</script>

<template>
  <section class="marquee" aria-label="Areas of expertise">
    <div class="marquee__track">
      <template v-for="item in items" :key="item">
        <span>{{ item }}</span><i aria-hidden="true">✦</i>
      </template>
      <template v-for="item in items" :key="`duplicate-${item}`">
        <span aria-hidden="true">{{ item }}</span><i aria-hidden="true">✦</i>
      </template>
    </div>
  </section>
</template>
