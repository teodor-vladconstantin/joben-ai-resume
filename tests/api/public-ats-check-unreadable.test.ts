import { beforeEach, describe, expect, it, vi } from 'vitest'

const { extractPdfMock, captureMock } = vi.hoisted(() => ({ extractPdfMock: vi.fn(), captureMock: vi.fn() }))

vi.mock('@anthropic-ai/sdk', () => ({ default: class {} }))
vi.mock('@/lib/posthog-ai', () => ({ posthogAi: undefined, flushPostHogAi: vi.fn(), POSTHOG_AI_PRIVATE: {} }))
vi.mock('@sentry/nextjs', async (original) => ({
  ...(await original<typeof import('@sentry/nextjs')>()),
  instrumentAnthropicAiClient: (client: unknown) => client,
  logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn() },
}))
vi.mock('@/lib/ratelimit', () => ({ getRedisClient: () => ({}) }))
vi.mock('@/lib/security/route-rate-limit', () => ({
  checkRouteRateLimit: vi.fn(),
  resolveRateLimitIdentity: () => 'ip:hash',
}))
vi.mock('@/lib/security/file-signature', () => ({ hasExpectedSignature: () => true }))
vi.mock('@/lib/pdf-text-extract', () => ({
  extractTextFromPdf: extractPdfMock,
  PdfTextExtractError: class extends Error {},
}))
vi.mock('@/lib/posthog-server', () => ({
  capturePostHogEvent: captureMock,
  toBrowserDistinctId: (v: unknown) => (typeof v === 'string' && v ? v : null),
  toBrowserSessionId: () => null,
}))

import { POST } from '@/app/api/public/ats-check/route'

function request() {
  const form = new FormData()
  form.append('file', new File(['%PDF-1.4'], 'private-name.pdf', { type: 'application/pdf' }))
  return new Request('http://localhost/api/public/ats-check', { method: 'POST', body: form })
}

describe('POST /api/public/ats-check with an unreadable file', () => {
  beforeEach(() => captureMock.mockReset())

  it.each([
    ['extraction_failed', () => extractPdfMock.mockRejectedValue(new Error('bad pdf'))],
    ['too_little_text', () => extractPdfMock.mockResolvedValue('almost nothing')],
  ])('answers 422 and counts the failure without the file name: %s', async (reason, arrange) => {
    arrange()
    const res = await POST(request())
    expect(res.status).toBe(422)
    expect(captureMock).toHaveBeenCalledExactlyOnceWith({
      distinctId: 'anon:hash',
      event: 'anonymous_ats_check_failed',
      properties: { reason, extension: '.pdf' },
    })
  })
})
