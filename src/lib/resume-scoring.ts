import { analyzeResumeTextLightweight } from '@/lib/ats-fast-parser'
import { ClaudeJsonParseError } from '@/lib/claude-json'

/**
 * One rubric for both AI scorers (/api/analyze and /api/public/ats-check).
 *
 * The model only picks a level from 0 to 4 per criterion, against written
 * anchors, and quotes its evidence. Code checks what can be checked in code
 * (sections, contact details, job keywords, "has a number") and turns levels
 * into points. Without a job description both scorers use the same criteria and
 * the same weights, only grouped differently, so equal levels always give the
 * same total on both pages.
 *
 * Bump SCORING_VERSION whenever anchors or weights change: scores from
 * different versions must not be compared with each other.
 */
export const SCORING_VERSION = 2

const MAX_LEVEL = 4

type AccountCategory = 'ats_structure' | 'content_quality' | 'writing_quality' | 'job_match' | 'application_ready'
type ScanCategory = 'ats_formatting' | 'structure' | 'keyword_impact' | 'clarity'
export type ScoringMode = 'general' | 'job_description'

type Criterion = {
  weight: number
  account: AccountCategory
  /** Absent for criteria that need a job description: the free scan has none. */
  scan?: ScanCategory
  /** Absent for criteria decided in code. Index = level. */
  anchors?: readonly [string, string, string, string, string]
}

const COMMON = {
  headings: {
    weight: 10, account: 'ats_structure', scan: 'ats_formatting',
    anchors: [
      'no recognizable section headings',
      'one or two headings, or text so scrambled that sections cannot be told apart',
      'main headings exist but some content sits under the wrong one or the reading order is confusing',
      'clear standard headings, with one small ordering or naming problem',
      'clear standard headings and every block reads in a sensible order',
    ],
  },
  sections: { weight: 5, account: 'ats_structure', scan: 'structure' },
  dates: {
    weight: 5, account: 'ats_structure', scan: 'structure',
    anchors: [
      'no dates on any role',
      'most roles have no dates',
      'about half of the roles are dated, or the dates are ambiguous',
      'all roles are dated, but in more than one format',
      'all roles are dated in one consistent format',
    ],
  },
  contact: { weight: 5, account: 'application_ready', scan: 'structure' },
  role_entries: {
    weight: 10, account: 'content_quality', scan: 'ats_formatting',
    anchors: [
      'no work, project or volunteering entries',
      'entries exist, but most lack a title or an organization',
      'about half of the entries have both a title and an organization or project name',
      'nearly all entries have both, one is unclear',
      'every entry has a clear title and an organization or project name',
    ],
  },
  achievements: {
    weight: 15, account: 'content_quality', scan: 'keyword_impact',
    anchors: [
      'only names of jobs or duties, no result of any kind',
      'one vague result ("improved sales")',
      'several results, none of them measured',
      'one or two results with a number (percent, money, volume, time, people)',
      'three or more results with a number, across more than one entry where there are several',
    ],
  },
  bullets: {
    weight: 15, account: 'content_quality', scan: 'clarity',
    anchors: [
      'no descriptions, or an unreadable block of text',
      'long paragraphs or generic phrases ("responsible for various tasks")',
      'about half of the lines say concretely what the person did',
      'most lines are short, start with an action and are concrete',
      'nearly every line is short, starts with an action and names the thing built, run or changed',
    ],
  },
  writing: {
    weight: 10, account: 'writing_quality', scan: 'clarity',
    anchors: [
      'errors make it hard to understand',
      'many spelling or grammar errors',
      'three to five errors, or tense changes at random',
      'one or two small errors',
      'no errors found',
    ],
  },
} as const satisfies Record<string, Criterion>

const GENERAL_ONLY = {
  target_role: {
    weight: 10, account: 'job_match', scan: 'structure',
    anchors: [
      'no headline or summary',
      'a headline or summary that fits any job',
      'names a field, but no role',
      'names a role, without what the person brings to it',
      'names a role plus a specialization or strength that the entries support',
    ],
  },
  role_focus: {
    weight: 10, account: 'job_match', scan: 'keyword_impact',
    anchors: [
      'entries and skills point in unrelated directions',
      'a direction can be guessed from one entry only',
      'about half of the entries and skills support one direction',
      'most support one direction, with role-specific terms',
      'nearly all support one direction, with role-specific terms used inside the entries',
    ],
  },
  skills_list: {
    weight: 5, account: 'job_match', scan: 'ats_formatting',
    anchors: [
      'no skills listed anywhere',
      'only soft skills or generic words',
      'some concrete skills mixed with filler',
      'mostly concrete skills, not grouped or hard to scan',
      'concrete tools, methods or languages, easy to scan',
    ],
  },
} as const satisfies Record<string, Criterion>

const JOB_ONLY = {
  jd_requirements: {
    weight: 15, account: 'job_match',
    anchors: [
      'meets none of the main requirements in the job description',
      'meets about a quarter of them',
      'meets about half of them',
      'meets most of them, with one important gap',
      'shows evidence for every main requirement',
    ],
  },
  jd_keywords: { weight: 10, account: 'job_match' },
} as const satisfies Record<string, Criterion>

export function rubricFor(mode: ScoringMode): Record<string, Criterion> {
  return mode === 'general' ? { ...COMMON, ...GENERAL_ONLY } : { ...COMMON, ...JOB_ONLY }
}

/** Prompt block: the criteria the model rates, with their anchors. */
export function rubricPrompt(mode: ScoringMode): string {
  const criteria = Object.entries(rubricFor(mode)).filter(([, c]) => c.anchors)
  const lines = criteria.map(
    ([key, c]) => `${key}\n${c.anchors!.map((text, level) => `  ${level} = ${text}`).join('\n')}`
  )
  return `Rate the resume on each criterion below. Pick the ONE level (0, 1, 2, 3 or 4) whose description fits best. If two levels fit equally well, pick the lower one. Judge each criterion on its own and only from the text. Never compute a total, a category score or a grade: our code does that.
For each criterion first write "evidence": the most telling line, copied verbatim from the resume (max 12 words), or "" when the point is that something is absent. Then write "level".
Projects, volunteering and studies count as entries: do not lower a level because the candidate is a student or has little paid experience.

In "sections_present" list only those of experience, education and skills that the resume has, under any heading name and in any language.

${lines.join('\n')}`
}

/** JSON shape for the prompt. "criteria" comes first so later text agrees with it. */
export function rubricJsonShape(mode: ScoringMode): string {
  const keys = Object.entries(rubricFor(mode)).filter(([, c]) => c.anchors).map(([key]) => key)
  return `"criteria": {
${keys.map((key) => `    "${key}": { "evidence": "string", "level": int }`).join(',\n')}
  },
  "sections_present": ["experience|education|skills"]`
}

export type ScoredCriterion = { level: number; points: number; max: number; evidence?: string }

type ScoreInput = {
  /** Raw resume text, before redaction, so contact details can be seen. */
  resumeText: string
  mode: ScoringMode
  /** Keywords already verified against the job description and the resume. */
  keywords?: { found: number; missing: number }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readLevel(criteria: Record<string, unknown>, key: string): { level: number; evidence: string } {
  const entry = criteria[key]
  const level = isRecord(entry) ? entry.level : undefined
  if (typeof level !== 'number' || !Number.isFinite(level)) {
    // A made-up default would silently become part of someone's score.
    throw new ClaudeJsonParseError(`Missing rubric level: ${key}`)
  }
  const evidence = isRecord(entry) && typeof entry.evidence === 'string' ? entry.evidence : ''
  return { level: Math.min(MAX_LEVEL, Math.max(0, Math.round(level))), evidence }
}

// A number that measures something: calendar years do not count.
function hasMeasuredNumber(text: string): boolean {
  return /\d/.test(text.replace(/\b(?:19|20)\d{2}\b/g, ''))
}

function sectionsLevel(detected: string[], reported: unknown): number {
  const present = new Set([...detected, ...(Array.isArray(reported) ? reported : [])])
  // Students list projects instead of jobs. The regex list only knows RO and
  // EN headings, so the model's answer covers other languages.
  const count = [present.has('experience') || present.has('projects'), present.has('education'), present.has('skills')]
    .filter(Boolean).length
  return count === 3 ? MAX_LEVEL : count
}

function contactLevel(text: string, facts: { hasEmail: boolean; hasPhone: boolean }): number {
  const hasProfile = /linkedin|github|gitlab|behance|https?:\/\/|www\./i.test(text)
  return (facts.hasEmail ? 2 : 0) + (facts.hasPhone ? 1 : 0) + (hasProfile ? 1 : 0)
}

export function scoreCriteria(raw: unknown, input: ScoreInput): Record<string, ScoredCriterion> {
  const criteria = isRecord(raw) && isRecord(raw.criteria) ? raw.criteria : {}
  const facts = analyzeResumeTextLightweight(input.resumeText)
  const result: Record<string, ScoredCriterion> = {}

  for (const [key, criterion] of Object.entries(rubricFor(input.mode))) {
    let level: number
    let evidence: string | undefined

    if (key === 'sections') {
      level = sectionsLevel(facts.detectedSections, isRecord(raw) ? raw.sections_present : [])
    } else if (key === 'contact') {
      level = contactLevel(input.resumeText, facts)
    } else if (key === 'jd_keywords') {
      const { found, missing } = input.keywords ?? { found: 0, missing: 0 }
      // No verified keyword either way: follow the requirements level instead of scoring 0.
      level = found + missing > 0
        ? (found / (found + missing)) * MAX_LEVEL
        : readLevel(criteria, 'jd_requirements').level
    } else {
      ;({ level, evidence } = readLevel(criteria, key))
      // Levels 3 and 4 claim measured results: there must be a number behind them.
      if (key === 'achievements' && level > 2 && facts.metricsFoundCount === 0 && !hasMeasuredNumber(evidence)) level = 2
    }

    // Whole points per criterion, so any grouping of them adds up to the same total.
    result[key] = {
      level: Math.round(level * 100) / 100,
      points: Math.round((criterion.weight * level) / MAX_LEVEL),
      max: criterion.weight,
      ...(evidence ? { evidence } : {}),
    }
  }

  return result
}

function groupPoints<K extends string>(
  scored: Record<string, ScoredCriterion>,
  mode: ScoringMode,
  categoryOf: (criterion: Criterion) => K | undefined
): Record<K, { score: number; max: number }> {
  const groups = {} as Record<K, { score: number; max: number }>
  for (const [key, criterion] of Object.entries(rubricFor(mode))) {
    const category = categoryOf(criterion)
    if (!category) continue
    const group = (groups[category] ??= { score: 0, max: 0 })
    group.score += scored[key].points
    group.max += criterion.weight
  }
  return groups
}

export function accountCategories(scored: Record<string, ScoredCriterion>, mode: ScoringMode) {
  return groupPoints<AccountCategory>(scored, mode, (c) => c.account)
}

export function scanCategories(scored: Record<string, ScoredCriterion>) {
  return groupPoints<ScanCategory>(scored, 'general', (c) => c.scan)
}
