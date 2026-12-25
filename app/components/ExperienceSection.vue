<script setup lang="ts">
withDefaults(defineProps<{ jobs?: JobEntry[] }>(), { jobs: () => [] })
</script>

<template>
  <section class="section shell" id="experience">
    <div class="section-heading reveal">
      <div>
        <p class="eyebrow"><span></span> Experience</p>
        <h2>Design depth, backed by <em>technical range.</em></h2>
      </div>
      <p>I bring product, visual, and implementation thinking into one practical workflow.</p>
    </div>

    <div class="experience-layout">
      <ol class="timeline">
        <li v-for="job in jobs" :key="job.slug" class="timeline__item reveal">
          <time>{{ job.period }}</time>
          <div>
            <p class="timeline__meta">{{ job.company }}</p>
            <h3>{{ job.title }}</h3>
            <p>{{ job.description }}</p>
          </div>
        </li>
      </ol>

      <aside class="toolbox reveal" aria-label="Skills and tools">
        <p class="toolbox__label">MY TOOLBOX</p>
        <h3>Strategy to shipped UI.</h3>
        <div class="toolbox__group">
          <span><AppIcon name="sitemap" /> Product &amp; UX</span>
          <p>Figma · User flows · Wireframing · Prototyping · Design systems</p>
        </div>
        <div class="toolbox__group">
          <span><AppIcon name="palette" /> Visual craft</span>
          <p>Visual identity · Graphic design · Typography · Responsive &amp; accessible design</p>
        </div>
        <div class="toolbox__group">
          <span><AppIcon name="code-alt" /> Design engineering</span>
          <p>React · Next.js · Vue · Nuxt · TypeScript · Tailwind CSS · Git</p>
        </div>
      </aside>
    </div>
  </section>
</template>
