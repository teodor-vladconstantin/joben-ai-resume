"use client"

import { useEffect, useRef, useState } from 'react'
import { Upload, Loader2, AlertTriangle, CheckCircle2, RotateCcw, FileText } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useAuth } from '@clerk/nextjs'
import posthog from 'posthog-js'
import { Card } from '@/components/ui/Card'
import { Progress } from '@/components/ui/progress'
import { buttonVariants } from '@/components/ui/Button'
import { AppLink } from '@/components/ui/AppLink'
import { AuthAwareSignupLink } from '@/components/ui/AuthAwareSignupLink'
import { ResumeScoreHero } from '@/components/landing/ResumeScoreHero'
import { PlanCta } from '@/components/pricing/PlanCta'
import { useServerError } from '@/hooks/useServerError'
import { pushGtmEvent } from '@/lib/gtm-events'
import { Link } from '@/i18n/navigation'
import { takePendingScanFile } from '@/lib/pending-scan-file'

const legalLinkClass = 'text-foreground underline decoration-border underline-offset-2 hover:decoration-primary transition-colors duration-150 ease-out'

type AtsCategoryKey = 'ats_formatting' | 'structure' | 'keyword_impact' | 'clarity'
type GradeKey = 'Poor' | 'Fair' | 'Good' | 'Excellent'

type AtsCategory = { score: number; max: number }

type AtsIssue = { issue: string; explanation: string }

type AtsResult = {
  overall_score: number
  grade: GradeKey
  categories: Record<AtsCategoryKey, AtsCategory>
  issues: AtsIssue[]
}

const ALLOWED_EXTENSIONS = ['.pdf', '.docx']
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024

const CATEGORY_ORDER: AtsCategoryKey[] = ['ats_formatting', 'structure', 'keyword_impact', 'clarity']
const CATEGORY_TO_MESSAGE_KEY: Record<AtsCategoryKey, 'formatting' | 'structure' | 'keywords' | 'clarity'> = {
  ats_formatting: 'formatting',
  structure: 'structure',
  keyword_impact: 'keywords',
  clarity: 'clarity',
}

function getExtension(name: string): string {
  const idx = name.lastIndexOf('.')
  return idx >= 0 ? name.slice(idx).toLowerCase() : ''
}

// posthog.capture() is already a no-op until the visitor accepts analytics
// cookies (opt_out_capturing_by_default in instrumentation-client.ts). The
// distinct id is only handed to the server under the same condition.
function consentedDistinctId(): string | null {
  try {
    return posthog.__loaded && posthog.has_opted_in_capturing() ? posthog.get_distinct_id() : null
  } catch {
    return null
  }
}

// Fires for clicks on any link/button inside a CTA card, whatever component
// renders it (AuthAwareSignupLink, PlanCta).
function fromParam(): string | null {
  return new URLSearchParams(window.location.search).get('from')
}

function isCtaClick(event: React.MouseEvent): boolean {
  return event.target instanceof Element && Boolean(event.target.closest('a, button'))
}

function getWorstCategory(categories: Record<AtsCategoryKey, AtsCategory>): AtsCategoryKey {
  return CATEGORY_ORDER.reduce((worst, key) => {
    const ratio = categories[key].score / categories[key].max
    const worstRatio = categories[worst].score / categories[worst].max
    return ratio < worstRatio ? key : worst
  }, CATEGORY_ORDER[0])
}

const STEP_KEYS = ['upload', 'scan', 'result'] as const

function StepIndicator({ current }: { current: 1 | 2 | 3 }) {
  const t = useTranslations('AtsChecker')
  return (
    <div className="mb-6" aria-label={t('stepOf', { current, total: STEP_KEYS.length })}>
      <Progress value={(current / STEP_KEYS.length) * 100} aria-label={t('stepOf', { current, total: STEP_KEYS.length })} />
      <ol className="mt-3 grid grid-cols-3 text-xs">
        {STEP_KEYS.map((key, index) => (
          <li
            key={key}
            aria-current={index + 1 === current ? 'step' : undefined}
            className={index + 1 <= current ? 'font-semibold text-foreground' : 'text-muted-foreground'}
          >
            {index + 1}. {t(`steps.${key}`)}
          </li>
        ))}
      </ol>
    </div>
  )
}

// Step 2: status text cycles while the scan request is in flight.
function ScanningStep() {
  const t = useTranslations('AtsChecker')
  const messages = t.raw('scanningMessages') as string[]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => Math.min(i + 1, messages.length - 1)), 2200)
    return () => clearInterval(timer)
  }, [messages.length])

  return (
    <Card radius="lg" className="p-8">
      <StepIndicator current={2} />
      <div className="py-8 text-center" role="status" aria-live="polite">
        <Loader2 className="mx-auto h-10 w-10 animate-spin text-primary" />
        <h2 className="mt-5 text-lg font-bold text-foreground">{t('scanningTitle')}</h2>
        <p className="mt-2 min-h-5 text-sm text-foreground">{messages[index]}</p>
        <p className="mt-1 text-xs text-muted-foreground">{t('scanningHint')}</p>
      </div>
    </Card>
  )
}

export function FreeAtsCheckerClient() {
  const t = useTranslations('AtsChecker')
  const serverError = useServerError()
  const locale = useLocale()
  const tGrade = useTranslations('Grade')
  const tBilling = useTranslations('Billing')
  const { isLoaded, isSignedIn } = useAuth()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [email, setEmail] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isRateLimited, setIsRateLimited] = useState(false)
  const [isUnreadable, setIsUnreadable] = useState(false)
  const [result, setResult] = useState<AtsResult | null>(null)
  const [scanId, setScanId] = useState<string | null>(null)
  const [emailSentTo, setEmailSentTo] = useState<string | null>(null)
  const [postScanEmail, setPostScanEmail] = useState('')
  const [isSendingReport, setIsSendingReport] = useState(false)
  const [reportError, setReportError] = useState<string | null>(null)
  const freeCtaRef = useRef<HTMLDivElement | null>(null)

  // Funnel step 1, with the CTA that sent the visitor here (?from=hero, sticky, ...).
  // A file dropped on the homepage hero arrives through the pending-file slot.
  // Capture is a no-op before consent, so a visitor who accepts cookies after
  // landing gets the view sent right after $opt_in. At most once per view.
  useEffect(() => {
    let viewSent = false
    const sendView = () => {
      if (viewSent || !posthog.__loaded || !posthog.has_opted_in_capturing()) return
      viewSent = true
      posthog.capture('checker_viewed', { locale, from: fromParam() })
    }
    sendView()
    const off = posthog.on('eventCaptured', (event: { event?: string }) => {
      if (event?.event === '$opt_in') sendView()
    })
    const dropped = takePendingScanFile()
    if (dropped) handleFile(dropped)
    return off
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once on mount
  }, [])

  // One ats_result_viewed per rendered result. The score comes back on the
  // same URL, so without this a result view is indistinguishable from the
  // upload pageview.
  useEffect(() => {
    if (!result) return
    pushGtmEvent('ats_scan_completed', { score: result.overall_score, grade: result.grade })
    posthog.capture('ats_result_viewed', {
      scanId,
      score: result.overall_score,
      grade: result.grade,
      issuesCount: result.issues.length,
      worstCategory: getWorstCategory(result.categories),
    })
  }, [result, scanId])

  // Separates "saw the free signup CTA and did not click" from "never
  // scrolled that far": fires once when half the CTA card is on screen.
  useEffect(() => {
    const target = freeCtaRef.current
    if (!result || !target || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          posthog.capture('ats_result_scrolled_to_cta', { scanId, score: result.overall_score })
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [result, scanId])

  const categoryLabels = {
    ats_formatting: t('categoryLabels.formatting'),
    structure: t('categoryLabels.structure'),
    keyword_impact: t('categoryLabels.keywords'),
    clarity: t('categoryLabels.clarity'),
  } as const

  function handleFile(selected: File) {
    setError(null)
    setIsUnreadable(false)
    setIsRateLimited(false)

    const extension = getExtension(selected.name)
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      posthog.capture('ats_scan_failed', { status: 'client', reason: 'file_type', extension })
      setError(t('errors.fileType'))
      setFile(null)
      return
    }

    if (selected.size > MAX_UPLOAD_BYTES) {
      posthog.capture('ats_scan_failed', { status: 'client', reason: 'file_size', extension })
      setError(t('errors.fileSize'))
      setFile(null)
      return
    }

    posthog.capture('ats_file_selected', { extension, sizeKb: Math.round(selected.size / 1024) })
    posthog.capture('file_selected', { extension, locale, from: fromParam() })
    setFile(selected)
  }

  async function handleScan() {
    if (!file) return

    setIsScanning(true)
    setError(null)
    setIsRateLimited(false)

    const hasEmail = Boolean(email.trim())
    posthog.capture('ats_scan_started', { hasEmail })
    posthog.capture('scan_submitted', { hasEmail, locale, from: fromParam() })

    // Some Android pickers hand over a file the browser cannot stream (cloud
    // storage), which surfaces as a bare network error. Reading it first sends
    // bytes from memory, or names the problem so the visitor can act on it.
    let upload: Blob
    try {
      upload = new Blob([await file.arrayBuffer()], { type: file.type })
    } catch (error) {
      posthog.capture('ats_scan_failed', { status: 0, reason: 'file_read', detail: String(error) })
      setError(t('errors.fileRead'))
      setIsScanning(false)
      return
    }

    try {
      const formData = new FormData()
      formData.append('file', upload, file.name)
      formData.append('locale', locale)
      if (hasEmail) {
        formData.append('email', email.trim())
      }
      const distinctId = consentedDistinctId()
      if (distinctId) {
        formData.append('distinctId', distinctId)
        formData.append('sessionId', posthog.get_session_id())
      }

      const response = await fetch('/api/public/ats-check', {
        method: 'POST',
        body: formData,
      })

      const payload = (await response.json().catch(() => null)) as
        | { result?: AtsResult; scanId?: string | null; emailSent?: boolean; error?: string }
        | null

      if (!response.ok) {
        if (response.status === 429) {
          posthog.capture('ats_scan_rate_limited')
          setIsRateLimited(true)
        } else {
          const unreadable = response.status === 400 || response.status === 422
          posthog.capture('ats_scan_failed', {
            status: response.status,
            reason: response.status === 422 ? 'no_readable_text' : 'server',
          })
          setError(serverError(payload, t(unreadable ? 'errors.unreadable' : 'errors.generic')))
          if (response.status === 422) {
            // The same file can only fail again: drop it and offer a way forward.
            setFile(null)
            setIsUnreadable(true)
          }
        }
        setIsScanning(false)
        return
      }

      if (!payload?.result) {
        posthog.capture('ats_scan_failed', { status: response.status, reason: 'empty_result' })
        setError(t('errors.generic'))
        setIsScanning(false)
        return
      }

      if (hasEmail) {
        posthog.capture('ats_report_email_requested', {
          when: 'pre_scan',
          scanId: payload.scanId ?? null,
          sent: Boolean(payload.emailSent),
        })
        pushGtmEvent('generate_lead', { source: 'ats_report' })
      }

      setResult(payload.result)
      setScanId(payload.scanId ?? null)
      setEmailSentTo(payload.emailSent ? email.trim() : null)
    } catch (error) {
      posthog.capture('ats_scan_failed', { status: 0, reason: 'network', detail: String(error) })
      setError(t('errors.networkScan'))
    }

    setIsScanning(false)
  }

  async function handleSendReport() {
    if (!scanId || !postScanEmail.trim()) return

    posthog.capture('ats_report_email_requested', { when: 'post_scan', scanId })
    pushGtmEvent('generate_lead', { source: 'ats_report' })
    setIsSendingReport(true)
    setReportError(null)

    try {
      const response = await fetch('/api/public/ats-check/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scanId, email: postScanEmail.trim() }),
      })

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean; email?: string; error?: string }
        | null

      if (!response.ok || !payload?.success) {
        setReportError(serverError(payload, t('errors.emailGeneric'), response.status))
        setIsSendingReport(false)
        return
      }

      setEmailSentTo(payload.email || postScanEmail.trim())
    } catch {
      setReportError(t('errors.emailNetwork'))
    }

    setIsSendingReport(false)
  }

  function handleReset() {
    setFile(null)
    setResult(null)
    setError(null)
    setIsRateLimited(false)
    setEmail('')
    setScanId(null)
    setEmailSentTo(null)
    setPostScanEmail('')
    setReportError(null)
  }

  if (result) {
    const worstCategory = getWorstCategory(result.categories)
    const hasIssues = result.issues.length > 0
    // The score stays free; the full fix list unlocks once the report is emailed.
    const visibleIssues = emailSentTo || !scanId ? result.issues : result.issues.slice(0, 1)
    const hiddenIssuesCount = result.issues.length - visibleIssues.length
    const worstCategoryMessageKey = hasIssues ? CATEGORY_TO_MESSAGE_KEY[worstCategory] : null
    // `from`/`scan` are read by the sign-up page (src/lib/ats-attribution.ts).
    const signUpHref = `/sign-up?${new URLSearchParams(scanId ? { from: 'ats', scan: scanId } : { from: 'ats' }).toString()}`

    const scoreCategories = CATEGORY_ORDER.map((key) => ({
      label: categoryLabels[key],
      value: result.categories[key].score,
      max: result.categories[key].max,
    }))

    return (
      <div className="space-y-10">
        <StepIndicator current={3} />
        <Card elevated radius="lg" className="p-8 sm:p-10">
          <ResumeScoreHero
            score={result.overall_score}
            gradeLabel={tGrade(`labels.${result.grade}`)}
            gradeDescription={tGrade(`descriptions.${result.grade}`)}
            categories={scoreCategories}
          />
        </Card>

        {hasIssues && (
          <Card radius="lg" className="p-6">
            <h2 className="text-foreground font-bold mb-4">{t('whatToFix')}</h2>
            <ul className="space-y-4">
              {visibleIssues.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-foreground mt-0.5" />
                  <div>
                    <p className="text-foreground font-semibold text-sm">{item.issue}</p>
                    <p className="text-muted-foreground text-sm mt-0.5">{item.explanation}</p>
                  </div>
                </li>
              ))}
            </ul>
            {hiddenIssuesCount > 0 && (
              isLoaded && !isSignedIn ? (
                // A new account claims this scan, and the dashboard lists every fix.
                <div
                  className="mt-4"
                  onClickCapture={(event) => {
                    if (isCtaClick(event)) posthog.capture('ats_result_cta_clicked', { cta: 'unlock', scanId, score: result.overall_score })
                  }}
                >
                  <p className="text-sm font-semibold text-foreground">{t('moreFixesChoice', { count: hiddenIssuesCount })}</p>
                  <AuthAwareSignupLink signedOutHref={signUpHref} className={`mt-3 inline-flex ${buttonVariants('primary', 'md')}`}>
                    {t('unlockWithAccount')}
                  </AuthAwareSignupLink>
                </div>
              ) : (
                <p className="mt-4 text-sm font-semibold text-foreground">{t('moreFixesByEmail', { count: hiddenIssuesCount })}</p>
              )
            )}
          </Card>
        )}

        {scanId && (
          emailSentTo ? (
            <Card radius="lg" className="p-6 text-center">
              <p className="text-foreground font-semibold text-sm">{t('reportSentTo', { email: emailSentTo })}</p>
              <button
                onClick={() => setEmailSentTo(null)}
                className="mt-2 text-xs text-muted-foreground hover:text-foreground underline"
              >
                {t('sendDifferentEmail')}
              </button>
            </Card>
          ) : (
            <Card radius="lg" className="p-6">
              <h2 className="text-foreground font-bold mb-1">{t('getReportByEmail')}</h2>
              <p className="text-muted-foreground text-sm mb-4">{t('emailExplainer')}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={postScanEmail}
                  onChange={(e) => setPostScanEmail(e.target.value)}
                  placeholder={t('emailPlaceholder')}
                  className="flex-1 rounded-sm border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors duration-150 ease-out focus:border-primary focus:outline-none"
                />
                <button
                  onClick={() => void handleSendReport()}
                  disabled={!postScanEmail.trim() || isSendingReport}
                  className={`inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${buttonVariants('secondary', 'md')}`}
                >
                  {isSendingReport ? <Loader2 className="h-4 w-4 animate-spin" /> : t('emailMeThisReport')}
                </button>
              </div>
              {reportError && <p className="text-sm text-foreground border-l-2 border-foreground pl-2 mt-2">{reportError}</p>}
            </Card>
          )
        )}

        <Card
          ref={freeCtaRef}
          elevated
          radius="lg"
          className="p-6 text-center"
          onClickCapture={(event) => {
            if (isCtaClick(event)) posthog.capture('ats_result_cta_clicked', { cta: 'free', scanId, score: result.overall_score })
          }}
        >
          {worstCategoryMessageKey ? (
            <>
              <p className="text-foreground font-semibold">{t(`ctaByCategory.${worstCategoryMessageKey}.headline`)}</p>
              <p className="text-muted-foreground text-sm mt-1">{t('freeIncludes')}</p>
              <AuthAwareSignupLink signedOutHref={signUpHref} className={`mt-4 inline-flex ${buttonVariants('primary', 'md')}`}>
                {t(`ctaByCategory.${worstCategoryMessageKey}.cta`)}
              </AuthAwareSignupLink>
            </>
          ) : (
            <>
              <p className="text-foreground font-semibold">{t('strongScore')}</p>
              <p className="text-muted-foreground text-sm mt-1">{t('strongScoreSubtext')}</p>
              <AuthAwareSignupLink signedOutHref={signUpHref} className={`mt-4 inline-flex ${buttonVariants('primary', 'md')}`}>
                {t('createFreeAccount')}
              </AuthAwareSignupLink>
            </>
          )}
        </Card>

        <Card
          radius="lg"
          className="p-6 text-center"
          onClickCapture={(event) => {
            if (isCtaClick(event)) posthog.capture('ats_result_cta_clicked', { cta: 'pass', scanId, score: result.overall_score })
          }}
        >
          <p className="text-foreground font-semibold">{t('wantRewriting')}</p>
          <p className="mt-2">
            <span className="text-2xl text-foreground font-bold">{t('passPrice')}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{t('passPricePeriod')}</span>
          </p>
          <PlanCta plan="pass_14d" label={tBilling('buyPass')} className={`mt-4 inline-flex ${buttonVariants('secondary', 'md')}`} />
          <p className="mt-3 text-sm">
            <AppLink href="/pricing" className="text-muted-foreground underline underline-offset-4 hover:text-foreground">
              {t('seeAllPlans')}
            </AppLink>
          </p>
        </Card>

        <div className="text-center">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t('scanAnother')}
          </button>
        </div>
      </div>
    )
  }

  if (isRateLimited) {
    return (
      <Card
        radius="lg"
        className="p-8 text-center"
        onClickCapture={(event) => {
          if (isCtaClick(event)) posthog.capture('ats_result_cta_clicked', { cta: 'rate_limited', scanId: null })
        }}
      >
        <AlertTriangle className="mx-auto h-8 w-8 text-foreground mb-3" />
        <h2 className="text-foreground font-bold text-lg">{t('usedFreeScan')}</h2>
        <p className="text-muted-foreground text-sm mt-2 max-w-md mx-auto">
          {t('usedFreeScanBody1')} {t('usedFreeScanBody2')}
        </p>
        <AuthAwareSignupLink
          signedOutHref="/sign-up?from=ats_rate_limited"
          className={`mt-5 inline-flex ${buttonVariants('primary', 'md')}`}
        >
          {t('createFreeAccountShort')}
        </AuthAwareSignupLink>
      </Card>
    )
  }

  if (isScanning) return <ScanningStep />

  return (
    <Card radius="lg" className="p-8">
      <StepIndicator current={1} />
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
        onChange={(e) => {
          const selected = e.target.files?.[0]
          if (selected) handleFile(selected)
          e.currentTarget.value = ''
        }}
      />

      <div
        role="button"
        tabIndex={0}
        className={`border border-dashed p-10 text-center transition-colors duration-150 ease-out cursor-pointer ${
          isDragging ? 'border-primary bg-primary/10' : 'border-border hover:border-primary'
        }`}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={(e) => {
          e.preventDefault()
          setIsDragging(false)
        }}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragging(false)
          const dropped = e.dataTransfer.files?.[0]
          if (dropped) handleFile(dropped)
        }}
      >
        {file ? (
          <>
            <FileText className="mx-auto h-7 w-7 text-foreground mb-3" />
            <p className="text-foreground font-semibold">{file.name}</p>
            <p className="text-xs text-muted-foreground mt-1">{t('readyToScan')}</p>
          </>
        ) : (
          <>
            <Upload className="mx-auto h-7 w-7 text-muted-foreground mb-3" />
            <p className="text-foreground font-semibold">{t('dragAndDrop')}</p>
            <p className="text-xs text-muted-foreground mt-1">{t('fileHint')}</p>
          </>
        )}
      </div>

      {error && <p role="alert" className="text-sm font-medium text-foreground mt-4 text-center">{error}</p>}
      {isUnreadable && (
        <div className="mt-4 rounded-lg border border-border p-4 text-center">
          <p className="text-sm text-muted-foreground">{t('unreadableHelp.tip')}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <AuthAwareSignupLink ctaId="ats_unreadable_builder" className={buttonVariants('primary', 'md')}>
              {t('unreadableHelp.builder')}
            </AuthAwareSignupLink>
            <Link href={locale === 'ro' ? '/sabloane-cv' : '/cv-templates'} className={buttonVariants('outline', 'md')}>
              {t('unreadableHelp.templates')}
            </Link>
          </div>
        </div>
      )}

      <div className="mt-6">
        <label htmlFor="ats-check-email" className="block text-sm text-foreground font-medium mb-1.5">
          {t('getReportByEmail')} <span className="text-muted-foreground font-normal">{t('optional')}</span>
        </label>
        <input
          id="ats-check-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('emailPlaceholder')}
          className="w-full rounded-sm border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors duration-150 ease-out focus:border-primary focus:outline-none"
        />
        <p className="text-xs text-muted-foreground mt-1.5">{t('neverRequired')}</p>
      </div>

      <label className="mt-6 flex items-start gap-3 text-xs text-muted-foreground">
        <input
          type="checkbox"
          checked={acceptedTerms}
          onChange={(e) => {
            setAcceptedTerms(e.target.checked)
            if (e.target.checked) posthog.capture('terms_checked', { locale, from: fromParam() })
          }}
          className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-border bg-card accent-primary"
        />
        <span>
          {t.rich('consentLabel', {
            terms: (chunks) => (
              <Link href="/terms" target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
                {chunks}
              </Link>
            ),
            privacy: (chunks) => (
              <Link href="/privacy" target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
                {chunks}
              </Link>
            ),
          })}
        </span>
      </label>

      <button
        onClick={() => void handleScan()}
        disabled={!file || !acceptedTerms || isScanning}
        className={`mt-4 w-full inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${buttonVariants('primary', 'lg')}`}
      >
        {isScanning ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> {t('scanning')}
          </>
        ) : (
          <>
            <CheckCircle2 className="h-5 w-5" /> {t('scanButton')}
          </>
        )}
      </button>

      <p className="text-xs text-muted-foreground text-center mt-3">{t('scanDisclaimer')}</p>
    </Card>
  )
}
