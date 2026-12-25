import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { GUIDES } from '@/data/guides'
import { SEO_JOBS, coverLetterPath } from '@/data/seo-jobs'

// Read as text: importing next.config runs the env validation.
const config = readFileSync('next.config.ts', 'utf8')

describe('cover letter entry points', () => {
  it.each([
    ['ro', '/ro/scrisoare-intentie'],
    ['en', '/en/cover-letter'],
  ] as const)('the %s section root leads to a guide that links every model', (locale, root) => {
    const slug = config.match(new RegExp(`source: '${root}', destination: '[^']*/([^'/]+)'`))?.[1]
    const guide = GUIDES.find((g) => g.content[locale].slug === slug)
    const links = guide?.content[locale].sections.flatMap((s) => s.links ?? []).map((l) => l.href)
    expect(links).toEqual(SEO_JOBS.map((job) => coverLetterPath(locale, job)))
  })
})
