import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import Anthropic from '@anthropic-ai/sdk'
import { expect, it } from 'vitest'
import { normalizeAtsScanScores } from '@/lib/ai-review-validation'
import { withCurrentDateContext } from '@/lib/ai-system-prompt'
import { ATS_CHECK_SYSTEM_PROMPT } from '@/lib/ats-scan-prompt'
import { parseClaudeJsonText } from '@/lib/claude-json'
import { scanCategories, scoreCriteria } from '@/lib/resume-scoring'
import { SCAN_PROMPT_V1 } from './scan-prompt-v1'

// Runs every resume in evals/cvs through the old and the new free-scan scorer,
// several times each. See evals/README.md. Costs real API calls.
const RUNS = Number(process.env.EVAL_RUNS || 5)
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5'
const CV_DIR = path.join(__dirname, 'cvs')
const OUT_DIR = path.join(__dirname, 'results')

const VERSIONS = {
  v1: { prompt: SCAN_PROMPT_V1, maxTokens: 1100, score: (raw: unknown) => normalizeAtsScanScores(raw) },
  v2: {
    prompt: ATS_CHECK_SYSTEM_PROMPT,
    maxTokens: 1800,
    score: (raw: unknown, resumeText: string) =>
      normalizeAtsScanScores({ categories: scanCategories(scoreCriteria(raw, { resumeText, mode: 'general' })) }),
  },
} as const

it('compares the old and the new scorer', async () => {
  const files = existsSync(CV_DIR) ? readdirSync(CV_DIR).filter((name) => name.endsWith('.txt')) : []
  expect(files.length, 'put resumes as .txt files in evals/cvs').toBeGreaterThan(0)

  const anthropic = new Anthropic()
  const rows = ['cv,version,run,score,error']
  const spread: Record<string, number[]> = { v1: [], v2: [] }

  for (const file of files) {
    const resumeText = readFileSync(path.join(CV_DIR, file), 'utf8')
    for (const [version, config] of Object.entries(VERSIONS)) {
      const scores: number[] = []
      for (let run = 1; run <= RUNS; run++) {
        try {
          const message = await anthropic.messages.create({
            model: MODEL,
            max_tokens: config.maxTokens,
            thinking: { type: 'disabled' },
            system: withCurrentDateContext(config.prompt),
            messages: [{ role: 'user', content: `Resume:\n${resumeText}` }],
          })
          const text = message.content.find((block) => block.type === 'text')
          const result = config.score(parseClaudeJsonText(text?.type === 'text' ? text.text : ''), resumeText)
          const score = (result as { overall_score?: unknown }).overall_score
          if (typeof score !== 'number') throw new Error('no score')
          scores.push(score)
          rows.push(`"${file}",${version},${run},${score},`)
        } catch (error) {
          rows.push(`"${file}",${version},${run},,"${String(error).replaceAll('"', "'").slice(0, 120)}"`)
        }
      }
      if (scores.length > 1) spread[version].push(Math.max(...scores) - Math.min(...scores))
    }
  }

  mkdirSync(OUT_DIR, { recursive: true })
  writeFileSync(path.join(OUT_DIR, 'scores.csv'), rows.join('\n') + '\n')
  for (const [version, values] of Object.entries(spread)) {
    const mean = values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length)
    console.log(`${version}: average max-min spread ${mean.toFixed(1)} points, worst ${Math.max(0, ...values)} (${values.length} resumes)`)
  }
})
