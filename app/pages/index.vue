<script setup lang="ts">
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl.replace(/\/$/, '')
const pageUrl = `${siteUrl}/`

const { data } = await useFetch<any[]>('/api/projects')
const { data: jobsData } = await useFetch<JobEntry[]>('/api/jobs')

const jobs = computed<JobEntry[]>(() => jobsData.value || [])

const projects = computed<ProjectEntry[]>(() => {
  const entries = (data.value || []).map((item) => {
    const slug = String(item.stem || item.title || '')
      .split('/')
      .filter(Boolean)
      .pop() || 'project'

    return {
      slug,
      title: item.title || 'Untitled project',
      kicker: item.kicker || 'Selected work',
      summary: item.summary || '',
      cover: normalizeAsset(item.cover),
      link: item.link || '',
      publishedAt: item.publishedAt || '',
      tags: Array.isArray(item.tags) ? item.tags : [],
      role: item.role || '',
      timeline: item.timeline || '',
      challenge: item.challenge || '',
      approach: item.approach || '',
      outcome: item.outcome || '',
      accent: item.accent || '#5d5af2',
      order: Number(item.order) || 0,
    }
  })

  return entries.sort((a, b) => {
    const orderDiff = (a.order || 0) - (b.order || 0)
    if (orderDiff !== 0) return orderDiff
    return new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime()
  })
})

const caseProjects = computed(() => projects.value.filter(hasDetails))

const structuredData = computed(() => {
  const personId = `${siteUrl}/#person`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Medisa Hamzeh',
        jobTitle: 'Product Designer',
        description: 'Product designer focused on clear fintech experiences, scalable design systems, and thoughtful design-to-code collaboration.',
        url: pageUrl,
        image: `${siteUrl}/assets/img/me2.jpg`,
        email: 'mailto:medisayep@gmail.com',
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Shariaty University' },
        knowsLanguage: ['English', 'German'],
        knowsAbout: ['Product Design', 'Fintech', 'Design Systems', 'Prototyping', 'Front-end Development'],
        sameAs: [
          'https://www.linkedin.com/in/medisahamzeh',
          'https://github.com/imedisa',
          'https://www.instagram.com/imedisart/',
          'https://t.me/imedisart',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Medisa Hamzeh — Product Designer',
        url: pageUrl,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#profile`,
        url: pageUrl,
        name: 'Medisa Hamzeh — Product Designer',
        mainEntity: { '@id': personId },
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
      {
        '@type': 'ItemList',
        name: 'Selected projects',
        itemListElement: projects.value.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.title,
            description: project.summary,
            datePublished: project.publishedAt,
            keywords: (project.tags || []).join(', '),
            url: safeUrl(project.link) || `${pageUrl}#case-${project.slug}`,
            creator: { '@id': personId },
          },
        })),
      },
    ],
  }
})

useSeoMeta({
  title: 'Medisa Hamzeh — Product Designer',
  description: 'Medisa Hamzeh is a product designer focused on clear fintech experiences, scalable design systems, and thoughtful design-to-code collaboration.',
  robots: 'index, follow',
  ogTitle: 'Medisa Hamzeh — Product Designer',
  ogDescription: 'Product design, visual systems, and selected case studies by Medisa Hamzeh.',
  ogType: 'website',
  ogUrl: pageUrl,
  ogSiteName: 'Medisa Hamzeh — Product Designer',
  ogImage: `${siteUrl}/assets/img/me2.jpg`,
  ogImageAlt: 'Medisa Hamzeh — Product Designer',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Medisa Hamzeh — Product Designer',
  twitterDescription: 'Product design, visual systems, and selected case studies by Medisa Hamzeh.',
  twitterImage: `${siteUrl}/assets/img/me2.jpg`,
})

useHead({
  link: [{ rel: 'canonical', href: pageUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(structuredData.value).replace(/</g, '\\u003c'),
    },
  ],
})

function openCaseStudy(slug: string, updateHash = true) {
  const dialog = document.getElementById(`case-${slug}`) as HTMLDialogElement | null
  if (!dialog) return
  if (updateHash) history.replaceState(null, '', `#case-${slug}`)
  if (!dialog.open) dialog.showModal()
}

function openCaseStudyFromHash() {
  if (!window.location.hash.startsWith('#case-')) return
  const slug = decodeURIComponent(window.location.hash.slice(6))
  const entry = projects.value.find((item) => item.slug === slug && hasDetails(item))
  if (entry) openCaseStudy(entry.slug, false)
}

onMounted(() => {
  if (window.location.hash === '#case-studies') {
    history.replaceState(null, '', '#work')
    document.getElementById('work')?.scrollIntoView()
  }
  openCaseStudyFromHash()
  window.addEventListener('hashchange', openCaseStudyFromHash)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', openCaseStudyFromHash)
})
</script>

<template>
  <div>
    <HeroSection />
    <MarqueeStrip />
    <ProjectsSection :projects="projects" @open-case="openCaseStudy" />
    <ExperienceSection :jobs="jobs" />
    <AboutSection />
    <ContactSection />

    <CaseStudyDialog
      v-for="project in caseProjects"
      :key="project.slug"
      :project="project"
    />
  </div>
</template>
