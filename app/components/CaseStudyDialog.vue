<script setup lang="ts">
const props = defineProps<{ project: ProjectEntry }>()

const dialog = ref<HTMLDialogElement | null>(null)

const projectLink = computed(() => safeUrl(props.project.link))
const coverStyle = computed(() => {
  const cover = String(props.project.cover || '').replace(/["\\]/g, '')
  return {
    backgroundColor: props.project.accent || '#5d5af2',
    backgroundImage: cover
      ? `linear-gradient(rgba(23,23,20,.08), rgba(23,23,20,.18)), url("${cover}")`
      : '',
  }
})

function valueOr(value: string | undefined, fallback: string) {
  return value && value.trim() ? value : fallback
}

function close() {
  dialog.value?.close()
}

function onBackdropClick(event: MouseEvent) {
  const element = dialog.value
  if (!element) return
  const rect = element.getBoundingClientRect()
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom
  if (outside) element.close()
}

function onClose() {
  if (window.location.hash.startsWith('#case-')) {
    history.replaceState(null, '', '#work')
  }
}
</script>

<template>
  <dialog
    :id="`case-${props.project.slug}`"
    ref="dialog"
    class="case-dialog"
    :aria-labelledby="`case-title-${props.project.slug}`"
    @click="onBackdropClick"
    @close="onClose"
  >
    <button class="case-dialog__close" type="button" aria-label="Close case study" @click="close">×</button>
    <div class="case-dialog__cover" :style="coverStyle" />
    <div class="case-dialog__body">
      <p class="case-dialog__kicker">{{ valueOr(props.project.kicker, 'Case study') }}</p>
      <h2 :id="`case-title-${props.project.slug}`">{{ valueOr(props.project.title, 'Untitled case study') }}</h2>
      <p class="case-dialog__summary">{{ valueOr(props.project.summary, 'Details will be published soon.') }}</p>
      <div class="case-dialog__facts">
        <div><span>Role</span><strong>{{ valueOr(props.project.role, 'To be added') }}</strong></div>
        <div><span>Timeline</span><strong>{{ valueOr(props.project.timeline, formatDate(props.project.publishedAt)) }}</strong></div>
      </div>
      <div class="case-dialog__section">
        <span>01</span>
        <div><h3>The challenge</h3><p>{{ valueOr(props.project.challenge, 'To be added') }}</p></div>
      </div>
      <div class="case-dialog__section">
        <span>02</span>
        <div><h3>The approach</h3><p>{{ valueOr(props.project.approach, 'To be added') }}</p></div>
      </div>
      <div class="case-dialog__section">
        <span>03</span>
        <div><h3>The outcome</h3><p>{{ valueOr(props.project.outcome, 'To be added') }}</p></div>
      </div>
      <a
        v-if="projectLink"
        class="button button--primary case-dialog__link"
        :href="projectLink"
        target="_blank"
        rel="noreferrer"
      >
        {{ isPdfLink(projectLink) ? 'View case study PDF' : 'View project' }} <AppIcon name="link-external" />
      </a>
    </div>
  </dialog>
</template>
