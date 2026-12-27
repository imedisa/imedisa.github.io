export interface JobEntry {
  slug: string
  title: string
  company: string
  period: string
  description?: string
  order?: number
}

export interface ProjectEntry {
  slug: string
  title: string
  kicker?: string
  summary?: string
  cover?: string
  link?: string
  publishedAt?: string
  tags?: string[]
  role?: string
  timeline?: string
  challenge?: string
  approach?: string
  outcome?: string
  accent?: string
  order?: number
}

export function normalizeAsset(value?: string): string {
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value
  return `/${value.replace(/^\.?\//, '')}`
}

export function safeUrl(value?: string): string {
  if (!value) return ''
  if (value.startsWith('/')) return value
  try {
    const url = new URL(value)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : ''
  } catch {
    return ''
  }
}

export function isPdfLink(value?: string): boolean {
  const url = safeUrl(value)
  return /\.pdf([?#].*)?$/i.test(url)
}

export function formatDate(value?: string): string {
  const date = new Date(value || '')
  if (Number.isNaN(date.getTime())) return 'Undated'
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date)
}

export function initials(title = ''): string {
  return title.trim().charAt(0).toUpperCase() || 'M'
}

export function hasDetails(entry: ProjectEntry): boolean {
  return [entry.challenge, entry.approach, entry.outcome].some((value) => String(value || '').trim())
}

export function padIndex(index: number): string {
  return String(index + 1).padStart(2, '0')
}
