<script setup lang="ts">
useHead({
  script: [
    {
      key: 'theme-init',
      tagPriority: 'critical',
      innerHTML: `(function(){try{var t=localStorage.getItem('medisa-theme');if(t!=='light'){document.documentElement.classList.add('dark-theme')}}catch(e){document.documentElement.classList.add('dark-theme')}document.documentElement.classList.add('js')})()`,
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
