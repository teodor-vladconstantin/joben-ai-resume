import type { Metadata } from 'next'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { Navbar } from '@/components/ui/Navbar'
import { AppLink } from '@/components/ui/AppLink'
import { buttonVariants } from '@/components/ui/Button'
import { GUIDE_SEGMENT } from '@/data/guides'
import { atsCheckerPath } from '@/lib/ats-checker-path'
import { breadcrumbJsonLd } from '@/lib/structured-data'
import type { AppLocale } from '@/i18n/routing'
import { localeAlternates } from '@/lib/locale-alternates'
import type { Messages } from '@/i18n/messages'
import { PageHero, Section } from '@/components/marketing/section'
import { JsonLd } from '@/components/seo/JsonLd'

const CONTACT_EMAIL = 'hello@joben.eu'
const PRIVACY_EMAIL = 'privacy@joben.eu'
const FOUNDER = { name: 'Teodor Vlad Constantin', linkedin: 'https://www.linkedin.com/in/dukuconstantin/' }
const LINKEDIN_ICON = 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'

// Puts mailto links in place of the {email} / {privacyEmail} placeholders.
function withEmails(text: string) {
  return text.split(/(\{email\}|\{privacyEmail\})/).map((part) => {
    const email = part === '{email}' ? CONTACT_EMAIL : part === '{privacyEmail}' ? PRIVACY_EMAIL : null
    return email ? (
      <a key={part} href={`mailto:${email}`} className="font-medium text-foreground transition-colors hover:text-primary">
        {email}
      </a>
    ) : (
      part
    )
  })
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'About' })

  const title = t('metaTitle')
  const description = t('metaDescription')
  return {
    title,
    description,
    alternates: localeAlternates(locale, '/about'),
    openGraph: {
      title,
      description,
      url: `/${locale}/about`,
      siteName: 'Joben',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Joben AI Resume Builder' }],
      locale: locale === 'ro' ? 'ro_RO' : 'en_US',
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  }
}

export default async function AboutPage({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const messages = (await getMessages({ locale })) as unknown as Messages
  const { Common, Home: home, About: about, Pricing: pricing } = messages
  const { founder } = about

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbJsonLd([
        { name: Common.home, path: `/${locale}` },
        { name: about.heading, path: `/${locale}/about` },
      ]),
    ],
  }

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main className="grow">
        <PageHero eyebrow="Joben" title={about.heading} intro={about.intro} />
        <Section title={founder.title}>
          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            {/* A plain link card: LinkedIn's badge script would set cookies and need a looser CSP. */}
            <a
              href={FOUNDER.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              className="group flex shrink-0 items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary md:w-72"
            >
              <svg viewBox="0 0 24 24" className="size-8 shrink-0 text-muted-foreground" fill="currentColor" aria-hidden="true">
                <path d={LINKEDIN_ICON} />
              </svg>
              <span className="min-w-0">
                <span className="block font-semibold text-foreground">{FOUNDER.name}</span>
                <span className="block break-all text-sm text-muted-foreground">{FOUNDER.linkedin.replace(/^https:\/\/www\.|\/$/g, '')}</span>
                <span className="mt-2 block text-sm font-medium text-foreground group-hover:text-primary">
                  {founder.linkedinCta} <span aria-hidden="true">→</span>
                </span>
              </span>
            </a>
            <div className="max-w-2xl space-y-8 leading-relaxed text-muted-foreground">
              <p className="text-lg text-foreground">{founder.lead}</p>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{founder.productHeading}</h3>
                <p>{founder.productBody}</p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{founder.scoreHeading}</h3>
                <p>{founder.scoreBody}</p>
                <ul className="list-disc space-y-1 pl-5">
                  {home.atsPreview.categories.map((category) => (
                    <li key={category}>{category}</li>
                  ))}
                </ul>
                <p>{founder.toolsBody}</p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{founder.freeHeading}</h3>
                <p>{founder.freeBody}</p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{founder.pricesHeading}</h3>
                <ul className="list-disc space-y-1 pl-5">
                  {pricing.plans.map((plan) => (
                    <li key={plan.name}>
                      {plan.name}: {plan.price} {plan.pricePeriod}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{founder.feedbackHeading}</h3>
                <p>{withEmails(founder.feedbackBody)}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <AppLink href={atsCheckerPath(locale)} className={buttonVariants('primary', 'lg')}>
                  {founder.cta}
                </AppLink>
                <AppLink href={`/${GUIDE_SEGMENT.guide[locale]}`} className={buttonVariants('outline', 'lg')}>
                  {founder.guidesLink}
                </AppLink>
              </div>
            </div>
          </div>
        </Section>
        <Section title={about.contactHeading} className="border-t border-border">
          <div className="max-w-2xl rounded-lg border border-border bg-card p-6 text-muted-foreground">
            {withEmails(about.contactBody)}
          </div>
        </Section>
      </main>
    </div>
  )
}
