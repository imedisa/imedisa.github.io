<script setup lang="ts">
const props = defineProps<{ projects: ProjectEntry[] }>()
const emit = defineEmits<{ (event: 'open-case', slug: string): void }>()

const failedCovers = reactive<Record<string, boolean>>({})

function markCoverFailed(slug: string) {
  failedCovers[slug] = true
}

function coverUrl(entry: ProjectEntry) {
  return entry.cover && !failedCovers[entry.slug] ? entry.cover : ''
}
</script>

<template>
  <section class="section shell" id="work">
    <div class="section-heading reveal">
      <div>
        <p class="eyebrow"><span></span> Selected projects</p>
        <h2>Work shaped by <em>care and context.</em></h2>
      </div>
      <p>A growing collection of product, interface, and visual design work. New uploads appear here automatically.</p>
    </div>

    <div class="project-grid" id="work-grid" aria-live="polite">
      <p v-if="!props.projects.length" class="content-loading">New work is being prepared. Check back soon.</p>

      <article
        v-for="(entry, index) in props.projects"
        :key="entry.slug"
        class="project-card reveal"
      >
        <div class="project-card__media" :style="{ '--project-color': entry.accent || '#5d5af2' }">
          <img
            v-if="coverUrl(entry)"
            :src="coverUrl(entry)"
            :alt="`${entry.title} cover`"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
            @error="markCoverFailed(entry.slug)"
          >
          <div v-else class="project-card__fallback">
            <span>{{ initials(entry.title) }}</span>
          </div>
          <span class="project-card__number">{{ padIndex(index) }}</span>
        </div>

        <div class="project-card__content">
          <div class="project-card__meta">
            <span>{{ entry.kicker || 'Selected work' }}</span>
            <time :datetime="entry.publishedAt">{{ formatDate(entry.publishedAt) }}</time>
          </div>
          <h3>{{ entry.title }}</h3>
          <p>{{ entry.summary }}</p>
          <ul v-if="entry.tags?.length" class="tag-list">
            <li v-for="tag in entry.tags.filter(Boolean).slice(0, 5)" :key="tag">{{ tag }}</li>
          </ul>

          <div class="project-card__actions">
            <a
              v-if="safeUrl(entry.link)"
              class="project-card__link"
              :href="safeUrl(entry.link)"
              target="_blank"
              rel="noreferrer"
            >
              {{ isPdfLink(entry.link) ? 'View case study PDF' : 'View project' }} <AppIcon name="link-external" />
            </a>
            <button
              v-if="hasDetails(entry)"
              type="button"
              class="project-card__link"
              @click="emit('open-case', entry.slug)"
            >
              Read case study
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>
