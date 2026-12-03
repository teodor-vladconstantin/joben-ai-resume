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

const analysis = {
  overall_score: 70,
  grade: 'Good',
  categories: {},
  strengths: ['a', 'b', 'c'],
  improvements: [],
  keywords_found: [],
  keywords_missing: [],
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
})
