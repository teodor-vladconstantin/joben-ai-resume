import { describe, expect, it } from 'vitest'
import ro from '../../messages/ro.json'
import en from '../../messages/en.json'
import { ATS_SEO_RO } from '@/data/ats-checker-seo-ro'
import { PASS_14D_PRICE_BANI, pricingPlanMeta } from '@/lib/content'

describe('14-day pass price', () => {
  it('keeps the advertised RON price in sync with the Stripe amount', () => {
    const passIndex = pricingPlanMeta.findIndex((meta) => meta.planId === 'pass_14d')
    const expected = `${PASS_14D_PRICE_BANI / 100} RON`
    for (const messages of [ro, en]) {
      expect(messages.Pricing.plans[passIndex].price).toBe(expected)
      expect(messages.Billing.buyPass).toContain(expected)
    }
  })

  it('quotes the same RON prices on the Romanian ATS checker page', () => {
    const copy = JSON.stringify(ATS_SEO_RO)
    const proIndex = pricingPlanMeta.findIndex((meta) => meta.planId === 'pro')
    expect(copy).toContain(`Pass Interviu costă ${PASS_14D_PRICE_BANI / 100} RON`)
    expect(copy).toContain(`Pro costă ${ro.Pricing.plans[proIndex].price}`)
    expect(copy).not.toMatch(/\$\d/)
  })

  it('keeps pricing plan copy aligned with pricingPlanMeta', () => {
    expect(ro.Pricing.plans).toHaveLength(pricingPlanMeta.length)
    expect(en.Pricing.plans).toHaveLength(pricingPlanMeta.length)
  })
})
