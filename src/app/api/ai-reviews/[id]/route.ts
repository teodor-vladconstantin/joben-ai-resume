import { auth } from '@clerk/nextjs/server'
import { createServerClient } from '@/lib/supabase/server'
import { apiError, apiSuccess } from '@/lib/api-response'
import { getRequestId, logger } from '@/lib/logger'
import { clientErrorMessage } from '@/lib/security/client-error'
import { uuidLike } from '@/lib/validation/schemas'

function isMissingRelation(error: unknown): boolean {
  const err = error as { code?: string; message?: string }
  return err?.code === '42P01' || err?.code === 'PGRST205' || (err?.message || '').includes('relation')
}

function scoringVersion(feedback: unknown): number {
  const version = (feedback as { scoring_version?: unknown } | null)?.scoring_version
  return typeof version === 'number' ? version : 1
}

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const requestId = getRequestId(req)
  try {
    const { userId } = await auth()
    if (!userId) {
      return apiError(clientErrorMessage('auth'), 401, requestId)
    }

    const { id } = await params
    const parsedId = uuidLike.safeParse(id)
    if (!parsedId.success) {
      return apiError(clientErrorMessage('invalid_input'), 400, requestId)
    }

    const supabase = createServerClient()
    const { data, error } = await supabase
      .from('ai_reviews')
      .select('id, score, created_at, resume_id, feedback, resumes(title)')
      .eq('id', parsedId.data)
      .eq('user_id', userId)
      .single()

    if (error) {
      if (isMissingRelation(error)) {
        return apiError(clientErrorMessage('server', 'AI reviews table is missing in Supabase.'), 500, requestId)
      }
      logger.error('ai-reviews [id] GET failed', { requestId, userId, reviewId: parsedId.data, error: error.message })
      return apiError(clientErrorMessage('not_found'), 404, requestId)
    }

    let comparison: {
      previousScore: number | null
      previousReviewId: string | null
      delta: number | null
    } | null = null

    if (data.resume_id) {
      const { data: previous } = await supabase
        .from('ai_reviews')
        .select('id, score, created_at, feedback')
        .eq('user_id', userId)
        .eq('resume_id', data.resume_id)
        .lt('created_at', data.created_at)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      if (previous && scoringVersion(previous.feedback) !== scoringVersion(data.feedback)) {
        // Different rubric versions are not comparable: "-12 since last time"
        // after a rubric change would blame the resume. Show no comparison.
        comparison = null
      } else if (previous) {
        const currentScore = Number(data.score || 0)
        const previousScore = Number(previous.score || 0)
        comparison = {
          previousScore,
          previousReviewId: previous.id,
          delta: currentScore - previousScore,
        }
      } else {
        comparison = {
          previousScore: null,
          previousReviewId: null,
          delta: null,
        }
      }
    }

    return apiSuccess({ review: data, comparison }, 200, requestId)
  } catch (error) {
    logger.error('ai-reviews [id] GET top-level failure', {
      requestId,
      error: error instanceof Error ? error.message : 'Unknown error',
    })
    return apiError(clientErrorMessage('server'), 500, requestId)
  }
}
