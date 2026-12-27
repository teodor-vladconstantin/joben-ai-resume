import { describe, expect, it, vi } from 'vitest'
import { clampAnalysisScores, normalizeAtsScanScores } from '@/lib/ai-review-validation'
import { ATS_CHECK_SYSTEM_PROMPT } from '@/lib/ats-scan-prompt'
import { ClaudeJsonParseError } from '@/lib/claude-json'
import { accountCategories, rubricFor, rubricPrompt, scanCategories, scoreCriteria, type ScoringMode } from '@/lib/resume-scoring'

vi.mock('@/lib/logger', () => ({ logger: { warn: vi.fn(), info: vi.fn(), error: vi.fn() } }))

const RESUME = `Ana Pop
ana@example.com | 0722 123 456 | linkedin.com/in/anapop
Experiență
Contabil, Firma SRL, 2020 - 2024
Redus timpul de închidere cu 30%
Educație
ASE București
Competențe
Excel, SAP`

function answer(mode: ScoringMode, levelOf: (key: string, index: number) => number, evidence = '') {
  const keys = Object.entries(rubricFor(mode)).filter(([, c]) => c.anchors).map(([key]) => key)
  return {
    criteria: Object.fromEntries(keys.map((key, i) => [key, { level: levelOf(key, i), evidence }])),
    sections_present: ['experience', 'education', 'skills'],
  }
}

const context = { requestId: 'r', userId: 'u' }

describe('resume scoring rubric', () => {
  it('keeps the category maximums each page shows', () => {
    const general = scoreCriteria(answer('general', () => 4), { resumeText: RESUME, mode: 'general' })
    expect(scanCategories(general)).toEqual({
      ats_formatting: { score: 25, max: 25 },
      structure: { score: 25, max: 25 },
      keyword_impact: { score: 25, max: 25 },
      clarity: { score: 25, max: 25 },
    })
    for (const mode of ['general', 'job_description'] as const) {
      const scored = scoreCriteria(answer(mode, () => 4), { resumeText: RESUME, mode, keywords: { found: 5, missing: 0 } })
      const maxes = Object.fromEntries(Object.entries(accountCategories(scored, mode)).map(([key, c]) => [key, c.max]))
      expect(maxes).toEqual({ ats_structure: 20, content_quality: 40, writing_quality: 10, job_match: 25, application_ready: 5 })
    }
  })

  it('gives the same total on the free scan and in the account for the same levels', () => {
    for (let shift = 0; shift < 5; shift++) {
      const scored = scoreCriteria(answer('general', (_, i) => (i + shift) % 5), { resumeText: RESUME, mode: 'general' })
      const scan = normalizeAtsScanScores({ overall_score: 0, categories: scanCategories(scored) })
      const account = clampAnalysisScores({ categories: accountCategories(scored, 'general') }, context)
      expect(scan.overall_score).toBe(account.overall_score)
    }
  })

  it('does not accept measured achievements when there is no number behind them', () => {
    const noNumbers = 'Experience\nAccountant, Firm Ltd, 2020 - 2024\nImproved the closing process'
    const score = (evidence: string) =>
      scoreCriteria(answer('general', () => 4, evidence), { resumeText: noNumbers, mode: 'general' }).achievements.level
    expect(score('Accountant, Firm Ltd, 2020 - 2024')).toBe(2)
    expect(score('cut closing from 9 to 4 days')).toBe(4)
  })

  it('scores job keywords from the verified lists', () => {
    const scored = scoreCriteria(answer('job_description', () => 2), {
      resumeText: RESUME, mode: 'job_description', keywords: { found: 3, missing: 1 },
    })
    expect(scored.jd_keywords).toMatchObject({ level: 3, points: 8, max: 10 })
    const none = scoreCriteria(answer('job_description', () => 2), { resumeText: RESUME, mode: 'job_description' })
    expect(none.jd_keywords.level).toBe(2)
  })

  it('clamps levels and refuses to invent a missing one', () => {
    expect(scoreCriteria(answer('general', () => 9), { resumeText: RESUME, mode: 'general' }).writing.level).toBe(4)
    expect(() => scoreCriteria({ criteria: {} }, { resumeText: RESUME, mode: 'general' })).toThrow(ClaudeJsonParseError)
  })

  it('counts projects as experience and sections reported in other languages', () => {
    const scored = scoreCriteria(
      { ...answer('general', () => 2), sections_present: ['education', 'skills'] },
      { resumeText: 'Projekte: Webshop. Projects', mode: 'general' }
    )
    expect(scored.sections.level).toBe(4)
  })

  it('puts the anchors in the prompts and no longer asks the model for totals', () => {
    expect(ATS_CHECK_SYSTEM_PROMPT).toContain(rubricPrompt('general'))
    expect(ATS_CHECK_SYSTEM_PROMPT).not.toContain('overall_score')
    expect(rubricPrompt('job_description')).toContain('jd_requirements')
    expect(rubricPrompt('general')).not.toContain('jd_requirements')
  })
})
