import type { Metadata } from 'next'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { Navbar } from '@/components/ui/Navbar'
import { Eyebrow } from '@/components/ui/Badge'
import { FreeAtsCheckerClient } from './FreeAtsCheckerClient'
import { breadcrumbJsonLd } from '@/lib/structured-data'
import { routing, type AppLocale } from '@/i18n/routing'
import { atsCheckerPath } from '@/lib/ats-checker-path'
import type { Messages } from '@/i18n/messages'
import { JsonLd } from '@/components/seo/JsonLd'
import { AtsCheckerSeoContent } from '@/components/seo/AtsCheckerSeoContent'
import { ATS_SEO_RO } from '@/data/ats-checker-seo-ro'
import { siteConfig } from '@/lib/content'
import { Link } from '@/i18n/navigation'
import { getGuide, guidePath } from '@/data/guides'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Metadata.atsChecker' })
  const title = t('title')
  const description = t('description')

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${atsCheckerPath(locale)}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${atsCheckerPath(l)}`])),
        'x-default': `/ro${atsCheckerPath('ro')}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${atsCheckerPath(locale)}`,
      siteName: 'Joben',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Joben Free ATS Resume Checker' }],
      locale: locale === 'ro' ? 'ro_RO' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  }
}

export default async function FreeAtsCheckerPage({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const messages = (await getMessages({ locale })) as unknown as Messages
  const { Common, AtsChecker: atsChecker } = messages

  // The explainer, answer block and FAQ are Romanian-only (brief 02); /en keeps the bare tool.
  const isRo = locale === 'ro'
  const keywordsGuide = getGuide('ro', 'cuvinte-cheie-in-cv', 'glossary')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbJsonLd([
        { name: Common.home, path: `/${locale}` },
        { name: atsChecker.heading, path: `/${locale}${atsCheckerPath(locale)}` },
      ]),
      {
        '@type': 'WebApplication',
        name: isRo ? 'Verificare CV ATS Joben' : 'Joben Free ATS Resume Checker',
        url: `${siteConfig.url}/${locale}${atsCheckerPath(locale)}`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        description: atsChecker.subheading,
        inLanguage: locale,
        dateModified: '2026-11-11',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'RON',
        },
      },
      ...(isRo
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: ATS_SEO_RO.faq.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            },
          ]
        : []),
    ],
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={jsonLd} />
      <Navbar />

      <main className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-24 pb-24">
        <div className="text-center mb-8">
          <Eyebrow>{atsChecker.eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {atsChecker.heading}
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            {atsChecker.subheading}
          </p>
        </div>

        <FreeAtsCheckerClient />
        {isRo && (
          <p className="mt-8 text-center text-muted-foreground max-w-2xl mx-auto leading-relaxed">{ATS_SEO_RO.answer}</p>
        )}
        {keywordsGuide && (
          <p className="mt-8 text-center text-sm text-muted-foreground">
            {isRo ? 'Nu știi ce cuvinte cheie să pui în CV? ' : 'Not sure which keywords your resume needs? '}
            <Link href={guidePath(locale, keywordsGuide)} className="text-foreground underline underline-offset-4 hover:text-primary">
              {isRo ? 'Vezi liste pe 8 domenii' : 'See keyword lists for 8 industries'}
            </Link>
          </p>
        )}
        {isRo && <AtsCheckerSeoContent />}
      </main>
    </div>
  )
}
