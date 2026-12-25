export default defineEventHandler(async (event) => {
  const projects = await queryCollection(event, 'projects').all()

  return projects.map((item: any) => ({
    stem: item.stem || item.path || item.title || '',
    title: item.title || 'Untitled project',
    kicker: item.kicker || 'Selected work',
    summary: item.summary || '',
    cover: item.cover || '',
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
  }))
})
