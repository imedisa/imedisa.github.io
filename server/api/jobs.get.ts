export default defineEventHandler(async (event) => {
  const jobs = await queryCollection(event, 'jobs').all()

  return jobs
    .map((item: any) => ({
      slug: String(item.stem || item.title || 'job').split('/').filter(Boolean).pop() || 'job',
      title: item.title || '',
      company: item.company || '',
      period: item.period || '',
      description: item.description || '',
      order: Number(item.order) || 0,
    }))
    .sort((a, b) => a.order - b.order)
})
