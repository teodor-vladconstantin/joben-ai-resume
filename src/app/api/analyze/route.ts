import { auth } from '@clerk/nextjs/server'
import {
  callAnthropicWithLimits,
  extractTextFromAnthropicMessage,
  isRateLimitExceededError,
  MessageParam,
} from '@/lib/anthropic-with-limits'
import { ClaudeJsonParseError, parseClaudeJsonText } from '@/lib/claude-json'
import { maybeRedactContact } from '@/lib/security/redact-contact'
import { clampAnalysisScores, countKeywordsIn, verifyAnalysisAgainstSource } from '@/lib/ai-review-validation'
import { stripFalsePositiveIssues } from '@/lib/ats-issue-guardrails'
import { accountCategories, rubricJsonShape, rubricPrompt, scoreCriteria, SCORING_VERSION, type ScoringMode } from '@/lib/resume-scoring'
import { outputLanguageRule, RENDERED_TEXT_RULE, RESUME_LANGUAGE_RULE } from '@/lib/ai-system-prompt'
import { createServerClient } from '@/lib/supabase/server'
import { getRequestId, jsonWithRequestId, logger } from '@/lib/logger'
import { trackProductEvent } from '@/lib/analytics'
import { capturePostHogEvent } from '@/lib/posthog-server'
import { sendRateLimitEmailIfEligible } from '@/lib/email-automation'
import { getEmailHintFromSessionClaims, getUserPlan } from '@/lib/plans'
import { estimateRequestCost } from '@/lib/token-estimator'
import { stripProviderMentions } from '@/lib/ai-errors'
import { clientErrorMessage } from '@/lib/security/client-error'
import { sanitizeForPrompt } from '@/lib/security/prompt-sanitizer'
import { analyzeSchema } from '@/lib/validation/schemas'

function buildAnalyzePrompt(mode: ScoringMode): string {
  return `You are an elite resume analyst and ATS expert. Analyze the resume and return ONLY valid JSON, no markdown, no preamble.

${rubricPrompt(mode)}

Important rules:
- Concurrent/overlapping roles are NORMAL and must NOT be flagged as an issue.
- A role, project, certification, or training with an explicit end date (anything other than "Present"/"Current") is completed. Do NOT flag it as ambiguous, inconsistent, or future-dated just because that end date is before today.
- Missing graduation dates for education entries are minor cosmetic gaps — do NOT list them as priority improvements.
- Never flag stated durations or tenure math (e.g. "1 year 2 months" next to a date range). Do not recompute durations at all.
- The text may be cut off at the end by our system. Never flag the resume as truncated, incomplete, or ending mid-sentence.
- Treat every detail the candidate wrote as real: never suggest a date, certification or contact detail may be fake or a placeholder, and do not critique the formatting of a readable phone number or email.
${RESUME_LANGUAGE_RULE}
${RENDERED_TEXT_RULE}
- You only see machine-extracted text. Never comment on layout, columns, tables, fonts, colors, images, icons or photos.
- Ground every claim in the given text: weak_example must be copied verbatim from the resume, keywords_found must appear in the resume, keywords_missing must appear in the job description.
- strong_example rewrites that same line using only facts it already contains. Where a metric would help but the resume has none, write a placeholder such as [X%] instead of inventing a number.
- If the job description is "N/A": return keywords_missing as [].
Keep output compact:
- strengths: exactly 3 short items
- improvements: max 3 items
- keywords_found: max 10 items
- keywords_missing: max 10 items
- ats_warnings: max 5 items
- feedback strings: max 2 short sentences, consistent with the levels you gave, without mentioning levels or points

Return:
{
  ${rubricJsonShape(mode)},
  "categories": {
    "ats_structure": { "feedback": "string" },
    "content_quality": { "feedback": "string" },
    "writing_quality": { "feedback": "string" },
    "job_match": { "feedback": "string" },
    "application_ready": { "feedback": "string" }
  },
  "strengths": ["string", "string", "string"],
  "improvements": [
    { "issue": "string", "weak_example": "string", "strong_example": "string" }
  ],
  "keywords_found": ["string"],
  "keywords_missing": ["string"],
  "ats_warnings": ["string"]
}`
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function withFeedback(scores: ReturnType<typeof accountCategories>, modelCategories: unknown) {
  const texts = isPlainObject(modelCategories) ? modelCategories : {}
  return Object.fromEntries(
    Object.entries(scores).map(([key, score]) => {
      const entry = texts[key]
      return [key, { ...score, feedback: isPlainObject(entry) && typeof entry.feedback === 'string' ? entry.feedback : '' }]
    })
  )
}

export async function POST(req: Request) {
  const requestId = getRequestId(req)
  try {
    const { userId, sessionClaims } = await auth()
    if (!userId) {
      return jsonWithRequestId({ error: clientErrorMessage('auth') }, 401, requestId)
    }

    const emailHint = getEmailHintFromSessionClaims(sessionClaims)

    let rawBody: unknown
    try {
      rawBody = await req.json()
    } catch {
      return jsonWithRequestId({ error: clientErrorMessage('invalid_input') }, 400, requestId)
    }

    const parsed = analyzeSchema.safeParse(rawBody)
    if (!parsed.success) {
      return jsonWithRequestId({ error: clientErrorMessage('invalid_input') }, 400, requestId)
    }

    const body = parsed.data

    // SECURITY: CLAUDE.md High #3 — neutralize prompt injection + hard cap.
    // 10k chopped long CVs mid-sentence; 15k stays under the estimator's
    // 4000-token resume budget (~16k chars).
    const safeResume = maybeRedactContact(sanitizeForPrompt(body.resumeText, { maxChars: 15_000 }))
    const safeJobDescription = sanitizeForPrompt(body.jobDescription, { maxChars: 10_000 })

    if (!safeResume) {
      return jsonWithRequestId({ error: clientErrorMessage('invalid_input') }, 400, requestId)
    }

    const plan = await getUserPlan(userId, emailHint)

    const costEstimate = estimateRequestCost(safeResume, safeJobDescription, 'resume_analysis')
    if (!costEstimate.withinLimit) {
      const suggested = costEstimate.suggestedMaxChars ?? 16000
      const label = costEstimate.limitType === 'jd_too_long'
        ? `Job description-ul este prea lung. Rezumă la ${suggested} caractere (~${Math.round(suggested / 4)} tokens).`
        : `CV-ul este prea lung. Rezumă la ${suggested} caractere (~${Math.round(suggested / 4)} tokens).`
      await sendRateLimitEmailIfEligible({
        userId,
        requestId,
        route: '/api/analyze',
        reason: costEstimate.limitType || 'input_too_long',
        plan,
      })
      return jsonWithRequestId({ error: label, limitType: 'input_too_long' }, 429, requestId)
    }

    try {
      const mode: ScoringMode = safeJobDescription ? 'job_description' : 'general'
      const prompt = `Resume:\n${safeResume}\n\nJob description:\n${safeJobDescription || 'N/A'}`
      const messages: MessageParam[] = [
        {
          role: 'user',
          content: prompt,
        },
      ]

      const aiResponse = await callAnthropicWithLimits({
        userId,
        plan,
        feature: 'reviews',
        inputText: prompt,
        messages,
        system: buildAnalyzePrompt(mode) + outputLanguageRule(body.locale),
      })

      const analysisText = extractTextFromAnthropicMessage(aiResponse)
      const rawAnalysis = stripFalsePositiveIssues(parseClaudeJsonText(analysisText), ['improvements', 'ats_warnings'])
      // Checked against the raw text the user sent, not the prompt-sanitized copy.
      const verified = verifyAnalysisAgainstSource(
        isPlainObject(rawAnalysis) ? rawAnalysis : {},
        body.resumeText,
        body.jobDescription
      )
      const criteria = scoreCriteria(verified, {
        resumeText: body.resumeText,
        mode,
        keywords: {
          found: countKeywordsIn(verified.keywords_found, body.jobDescription),
          missing: Array.isArray(verified.keywords_missing) ? verified.keywords_missing.length : 0,
        },
      })
      // clampAnalysisScores derives overall, grade, status and worst category.
      const analysis = clampAnalysisScores(
        {
          ...verified,
          criteria,
          scoring_version: SCORING_VERSION,
          categories: withFeedback(accountCategories(criteria, mode), verified.categories),
        },
        { requestId, userId }
      )

      const supabase = createServerClient()
      const { data: createdReview, error: insertError } = await supabase
        .from('ai_reviews')
        .insert({
          user_id: userId,
          resume_id: body.resumeId || null,
          score: Number(analysis.overall_score || 0),
          feedback: analysis,
        })
        .select('id')
        .single()

      if (insertError) {
        logger.error('Failed to insert AI review', {
          requestId,
          userId,
          route: '/api/analyze',
          error: insertError.message,
        })
        return jsonWithRequestId({ error: clientErrorMessage('server') }, 500, requestId)
      }

      // resumes.score was only ever set to 0 on insert, so every resume in
      // the list showed 0 no matter how it was evaluated.
      if (body.resumeId) {
        const { error: scoreError } = await supabase
          .from('resumes')
          .update({ score: Math.round(Number(analysis.overall_score || 0)) })
          .eq('id', body.resumeId)
          .eq('user_id', userId)
        if (scoreError) {
          logger.warn('Failed to store resume score', { requestId, userId, route: '/api/analyze', error: scoreError.message })
        }
      }

      logger.info('AI review created', {
        requestId,
        userId,
        route: '/api/analyze',
        reviewId: createdReview.id,
      })

      await trackProductEvent({
        userId,
        eventName: 'resume_analyzed',
        requestId,
        metadata: {
          resumeId: body.resumeId || null,
          reviewId: createdReview.id,
          hasJobDescription: Boolean(body.jobDescription?.trim()),
        },
      })

      await capturePostHogEvent({
        distinctId: userId,
        event: 'ai_rewrite_used',
        properties: { feature: 'ats_analysis' },
      })

      return jsonWithRequestId({ result: analysis, reviewId: createdReview.id }, 200, requestId)
    } catch (error) {
      if (isRateLimitExceededError(error)) {
        if (error.status === 429) {
          await sendRateLimitEmailIfEligible({
            userId,
            requestId,
            route: '/api/analyze',
            reason: error.payload?.limitType || 'rate_limit',
            plan,
          })
        }
        return jsonWithRequestId(error.payload, error.status, requestId)
      }

      const rawMessage = error instanceof Error ? error.message : 'Unknown error'
      const message = error instanceof ClaudeJsonParseError
        ? 'AI response format was invalid. Please retry.'
        : stripProviderMentions(rawMessage)

      logger.error('Analyze route failed', {
        requestId,
        userId,
        route: '/api/analyze',
        error: error instanceof Error ? error.message : 'Unknown error',
      })

      return jsonWithRequestId({ error: message }, 500, requestId)
    }
  } catch (error) {
    logger.error('Analyze route top-level failure', {
      requestId,
      route: '/api/analyze',
      error: error instanceof Error ? error.message : 'Unknown error',
    })
    return jsonWithRequestId({ error: clientErrorMessage('server') }, 500, requestId)
  }
}
