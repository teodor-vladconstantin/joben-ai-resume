import { beforeEach, describe, expect, it, vi } from 'vitest'

const callAnthropicMock = vi.fn()
const insertMock = vi.fn()

vi.mock('@clerk/nextjs/server', () => ({ auth: vi.fn().mockResolvedValue({ userId: 'user_1', sessionClaims: {} }) }))
vi.mock('@/lib/plans', () => ({ getUserPlan: vi.fn().mockResolvedValue('pro'), getEmailHintFromSessionClaims: () => undefined }))
vi.mock('@/lib/email-automation', () => ({ sendRateLimitEmailIfEligible: vi.fn() }))
vi.mock('@/lib/analytics', () => ({ trackProductEvent: vi.fn() }))
vi.mock('@/lib/posthog-server', () => ({ capturePostHogEvent: vi.fn() }))
vi.mock('@/lib/anthropic-with-limits', () => ({
  callAnthropicWithLimits: callAnthropicMock,
  extractTextFromAnthropicMessage: (message: { text: string }) => message.text,
  isRateLimitExceededError: () => false,
}))
vi.mock('@/lib/supabase/server', () => ({
  createServerClient: () => ({
    from: () => ({
      insert: (row: unknown) => {
        insertMock(row)
        return { select: () => ({ single: async () => ({ data: { id: 'review_1' }, error: null }) }) }
      },
    }),
  }),
}))

const level = { evidence: '', level: 2 }
const COMMON_KEYS = ['headings', 'dates', 'role_entries', 'achievements', 'bullets', 'writing']
const criteriaFor = (keys: string[]) => Object.fromEntries([...COMMON_KEYS, ...keys].map((key) => [key, level]))

const analysis = {
  criteria: criteriaFor(['target_role', 'role_focus', 'skills_list']),
  sections_present: [],
  categories: { ats_structure: { feedback: 'Clear headings.' } },
  strengths: ['a', 'b', 'c'],
  improvements: [],
  keywords_found: [] as string[],
  keywords_missing: [] as string[],
  ats_warnings: [],
}

async function analyze(body: Record<string, unknown>) {
  const { POST } = await import('@/app/api/analyze/route')
  const response = await POST(new Request('http://localhost/api/analyze', { method: 'POST', body: JSON.stringify(body) }))
  return { status: response.status, body: (await response.json()) as { reviewId?: string; error?: string } }
}

describe('/api/analyze', () => {
  beforeEach(() => {
    vi.resetModules()
    callAnthropicMock.mockReset()
    insertMock.mockReset()
    callAnthropicMock.mockResolvedValue({ text: JSON.stringify(analysis) })
  })

  it('analyzes an uploaded PDF that has no saved resume (resumeId null)', async () => {
    const { status, body } = await analyze({ resumeText: 'Ana Pop, Software Engineer', jobDescription: '', resumeId: null, locale: 'ro' })
    expect(status).toBe(200)
    expect(body.reviewId).toBe('review_1')
    expect(insertMock).toHaveBeenCalledWith(expect.objectContaining({ resume_id: null }))
  })

  it('analyzes an uploaded PDF when resumeId is left out', async () => {
    const { status } = await analyze({ resumeText: 'Ana Pop, Software Engineer', jobDescription: '', locale: 'en' })
    expect(status).toBe(200)
  })

  it('still rejects a malformed resumeId', async () => {
    const { status } = await analyze({ resumeText: 'Ana Pop, Software Engineer', resumeId: 'bad id!' })
    expect(status).toBe(400)
    expect(callAnthropicMock).not.toHaveBeenCalled()
  })

  it('computes the score in code and stores the rubric version', async () => {
    await analyze({ resumeText: 'Ana Pop, Software Engineer', jobDescription: '', locale: 'en' })
    const row = insertMock.mock.calls[0][0] as { score: number; feedback: { overall_score: number; scoring_version: number; categories: Record<string, { score: number; max: number; feedback: string }> } }
    const total = Object.values(row.feedback.categories).reduce((sum, category) => sum + category.score, 0)
    expect(row.score).toBe(total)
    expect(row.feedback.overall_score).toBe(total)
    expect(row.feedback.scoring_version).toBe(2)
    expect(row.feedback.categories.ats_structure).toMatchObject({ max: 20, feedback: 'Clear headings.' })
  })

  it('rates job match from the job description when there is one', async () => {
    callAnthropicMock.mockResolvedValue({
      text: JSON.stringify({ ...analysis, criteria: criteriaFor(['jd_requirements']), keywords_found: ['Excel'], keywords_missing: ['SAP'] }),
    })
    const { status } = await analyze({ resumeText: 'Ana Pop, Accountant, Excel', jobDescription: 'Excel and SAP', locale: 'en' })
    expect(status).toBe(200)
    const row = insertMock.mock.calls[0][0] as { feedback: { criteria: Record<string, { level: number }> } }
    expect(row.feedback.criteria.jd_keywords.level).toBe(2)
  })

  it('asks for a retry instead of storing a score when the model skips a criterion', async () => {
    callAnthropicMock.mockResolvedValue({ text: JSON.stringify({ ...analysis, criteria: {} }) })
    const { status } = await analyze({ resumeText: 'Ana Pop, Software Engineer', jobDescription: '', locale: 'en' })
    expect(status).toBe(500)
    expect(insertMock).not.toHaveBeenCalled()
  })
})
