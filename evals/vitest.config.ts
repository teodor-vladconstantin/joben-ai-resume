import path from 'node:path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: { environment: 'node', include: ['evals/score-eval.ts'], testTimeout: 60 * 60 * 1000 },
  resolve: { alias: { '@': path.resolve(__dirname, '../src') } },
})
