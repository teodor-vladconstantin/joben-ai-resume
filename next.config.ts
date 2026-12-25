import { withSentryConfig } from '@sentry/nextjs';
import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next'
import { SEO_JOBS } from './src/data/seo-jobs'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const REQUIRED_ENV = [
  'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
  'CLERK_SECRET_KEY',
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
]

const missing = REQUIRED_ENV.filter((key) => !process.env[key])
if (missing.length > 0) {
  console.error('\n❌ Missing required environment variables:')
  missing.forEach((k) => console.error(`   - ${k}`))
  console.error('Set them in .env.local before starting.\n')
  process.exit(1)
}

// SECURITY: CLAUDE.md Critical #5 — every response gets a hardened header
// set. CSP allows Clerk, Supabase, PostHog (rewritten via /ingest), Sentry
// tunnel (/monitoring), and Stripe. We keep `'unsafe-inline'` on script-src
// because Next.js + Clerk bootstrap require inline scripts; tighten to
// nonces in a future iteration if/when we drop those vendors.
// 'unsafe-eval' is development-only. X-XSS-Protection is intentionally
// omitted: it is deprecated and can introduce XSS in legacy browsers.
//
// Clerk loads from the clerk.joben.eu CNAME (allowed below). An in-app proxy
// would need clerkMiddleware `frontendApiProxy` plus `proxyUrl`, not a plain rewrite.

// The PostHog toolbar (opened from the PostHog app on this site) loads from the app
// host and sends its own telemetry to internal-cf. Visitor tracking goes through
// /ingest (same origin) and needs none of these.
const POSTHOG_TOOLBAR_HOSTS = [
  'https://eu.posthog.com',
  'https://eu-assets.i.posthog.com',
  'https://internal-cf.posthog.com',
]

const SECURITY_HEADERS = [
  // Pages and the Markdown variant share URLs (see src/proxy.ts), so caches must key on Accept.
  { key: 'Vary', value: 'Accept' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Lets the Sentry browser profiler start (Chrome only).
  { key: 'Document-Policy', value: 'js-profiling' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(self "https://checkout.stripe.com")' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self' https://checkout.stripe.com https://billing.stripe.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https:",
      "media-src 'self' data: blob:",
      "worker-src 'self' blob:",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com",
      [
        'script-src',
        "'self'",
        "'unsafe-inline'",
        // eval is only needed by the dev server (React Refresh); never in prod.
        ...(process.env.NODE_ENV === 'production' ? [] : ["'unsafe-eval'"]),
        'https://*.clerk.com',
        'https://*.clerk.accounts.dev',
        // Clerk frontend API CNAME (serves clerk-js and the auth API).
        'https://clerk.joben.eu',
        ...POSTHOG_TOOLBAR_HOSTS,
        'https://challenges.cloudflare.com',
        'https://js.stripe.com',
        'https://www.googletagmanager.com',
      ].join(' '),
      [
        'script-src-elem',
        "'self'",
        "'unsafe-inline'",
        'https://*.clerk.com',
        'https://*.clerk.accounts.dev',
        'https://clerk.joben.eu',
        ...POSTHOG_TOOLBAR_HOSTS,
        'https://challenges.cloudflare.com',
        'https://js.stripe.com',
        'https://www.googletagmanager.com',
      ].join(' '),
      [
        'connect-src',
        "'self'",
        'https://*.clerk.com',
        'https://*.clerk.accounts.dev',
        'https://clerk.joben.eu',
        'https://*.supabase.co',
        'wss://*.supabase.co',
        'https://eu.i.posthog.com',
        ...POSTHOG_TOOLBAR_HOSTS,
        'https://*.ingest.sentry.io',
        'https://api.stripe.com',
        'https://www.googletagmanager.com',
        'https://www.google-analytics.com',
        'https://*.google-analytics.com',
        'https://*.analytics.google.com',
      ].join(' '),
      [
        'frame-src',
        "'self'",
        'https://*.clerk.com',
        'https://clerk.joben.eu',
        'https://challenges.cloudflare.com',
        'https://js.stripe.com',
        'https://hooks.stripe.com',
        'https://www.googletagmanager.com',
      ].join(' '),
      'upgrade-insecure-requests',
    ].join('; '),
  },
]

const PDF_EXTRACTION_TRACE_INCLUDES = [
  './node_modules/@napi-rs/canvas/**/*',
  './node_modules/@napi-rs/canvas-linux-x64-gnu/**/*',
  './node_modules/@napi-rs/canvas-linux-x64-musl/**/*',
  './node_modules/pdfjs-dist/legacy/build/**/*',
]

const nextConfig: NextConfig = {
  output: process.env.DOCKER_BUILD === '1' ? 'standalone' : undefined,
  // pdfjs-dist (used by /api/public/ats-check for local PDF text extraction)
  // does a runtime `require("@napi-rs/canvas")` to polyfill DOMMatrix at
  // module load. Neither package is in Next's default serverExternalPackages
  // allowlist, so Turbopack bundles them instead of leaving them as native
  // Node requires, the bundled require silently fails to resolve the native
  // binary, and an unconditional `new DOMMatrix()` later in the same module
  // then throws. Marking both external makes Next use plain `require()` from
  // node_modules at runtime, the same way a non-bundled Node app would.
  serverExternalPackages: ['pdfjs-dist', '@napi-rs/canvas'],
  // serverExternalPackages alone stops Turbopack bundling @napi-rs/canvas,
  // but Vercel's output file tracer (@vercel/nft) still misses its
  // platform-specific native binary package because @napi-rs/canvas
  // resolves it via a runtime require() the static tracer can't follow.
  // Confirmed live: after adding serverExternalPackages the error changed
  // from a bundling failure to "Cannot find module '@napi-rs/canvas'" at
  // /var/task/node_modules/pdfjs-dist/legacy/build/pdf.mjs, i.e. the
  // package genuinely isn't in the deployed function's node_modules.
  // Explicitly including it is the documented fix for this exact class of
  // issue (native/runtime assets the tracer can't discover on its own).
  //
  // The canvas fix alone got past the DOMMatrix crash but surfaced the same
  // class of problem one layer down: pdfjs-dist has no `Worker` global in
  // Node, so it runs its parser in "fake worker" mode by dynamically
  // importing pdf.worker.mjs from its own build directory, another require
  // the tracer can't follow statically. Confirmed live via runtime logs:
  // "Cannot find module '/var/task/node_modules/pdfjs-dist/legacy/build/
  // pdf.worker.mjs'". Including the whole legacy/build directory covers
  // that file (and its .map) without hardcoding filenames.
  // Every route that calls extractTextFromPdf needs these files: add new
  // PDF-reading routes to this map or extraction fails only on Vercel.
  outputFileTracingIncludes: {
    '/api/public/ats-check': PDF_EXTRACTION_TRACE_INCLUDES,
    '/api/public/ats-fast-check': PDF_EXTRACTION_TRACE_INCLUDES,
    '/api/social/slide': ['./src/assets/fonts/**/*'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: SECURITY_HEADERS,
      },
    ]
  },
  // /cv/{slug} was merged into /resume-examples/{role}. Every slug (ro or en)
  // under either locale 301s to that locale's matching role page; anything
  // else under /cv falls through to the hub.
  async redirects() {
    const cvRedirects = SEO_JOBS.flatMap((job) =>
      (['ro', 'en'] as const).flatMap((locale) =>
        [...new Set([job.slug.ro, job.slug.en])].map((slug) => ({
          source: `/${locale}/cv/${slug}`,
          destination: `/${locale}/resume-examples/${job.resumeRoleSlug[locale]}`,
          statusCode: 301 as const,
        }))
      )
    )
    return [
      // www.joben.eu/free-ats-checker: one hop to the English page. Needs the www domain served by
      // this project without a Vercel domain-level redirect; must precede the generic www rule.
      {
        source: '/free-ats-checker',
        has: [{ type: 'host' as const, value: 'www.joben.eu' }],
        destination: 'https://joben.eu/en/free-ats-checker',
        statusCode: 301 as const,
      },
      // Bare /free-ats-checker on the apex: straight to the English page.
      { source: '/free-ats-checker', destination: '/en/free-ats-checker', statusCode: 301 as const },
      // www is not a served host: one canonical origin. HTTP -> HTTPS is handled by the platform (plus HSTS above).
      {
        source: '/:path*',
        has: [{ type: 'host' as const, value: 'www.joben.eu' }],
        destination: 'https://joben.eu/:path*',
        permanent: true, // 308: keeps the method, the query string (UTM) is forwarded by Next
      },
      ...cvRedirects,
      // English cover letters moved from the Romanian segment to /cover-letter.
      // No hub page for cover letters: the section root leads to the guide that lists every model.
      // Temporary, so a real hub can take the URL later.
      { source: '/ro/scrisoare-intentie', destination: '/ro/ghiduri/structura-scrisorii-de-intentie', permanent: false },
      { source: '/en/cover-letter', destination: '/en/guides/cover-letter-structure', permanent: false },
      { source: '/en/scrisoare-intentie/:slug', destination: '/en/cover-letter/:slug', statusCode: 301 as const },
      { source: '/:locale(ro|en)/cv/:path*', destination: '/:locale/resume-examples', statusCode: 301 as const },
      // The instant checker was folded into the single ATS checker (lead magnet).
      { source: '/ro/verificare-cv', destination: '/ro/verificare-cv-ats', statusCode: 301 as const },
      { source: '/en/verificare-cv', destination: '/en/free-ats-checker', statusCode: 301 as const },
      { source: '/verificare-cv', destination: '/ro/verificare-cv-ats', statusCode: 301 as const },
      // Romanian slug only exists under /ro; English keeps /free-ats-checker.
      { source: '/ro/free-ats-checker', destination: '/ro/verificare-cv-ats', statusCode: 301 as const },
      { source: '/en/verificare-cv-ats', destination: '/en/free-ats-checker', statusCode: 301 as const },
      // Crawled by Google and 404: the locale switcher kept the path across locales, and the
      // glossary link had no locale prefix. Both targets exist (200).
      { source: '/en/ghiduri/cv-dupa-o-pauza-in-cariera', destination: '/en/guides/resume-after-a-career-gap', statusCode: 301 as const },
      { source: '/glossary/how-to-ask-for-interview-feedback', destination: '/en/glossary/how-to-ask-for-interview-feedback', statusCode: 301 as const },
      // Old WordPress URLs still listed as 404 in Search Console (2026-12-09). /job/* and /job-tag/*
      // stay 404 on purpose: those listings no longer exist and a redirect to an unrelated page is a soft 404.
      { source: '/home', destination: '/', statusCode: 301 as const },
      { source: '/pages', destination: '/', statusCode: 301 as const },
      { source: '/about-us', destination: '/en/about', statusCode: 301 as const },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: 'https://eu-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://eu.i.posthog.com/:path*',
      },
      {
        source: '/ingest/decide',
        destination: 'https://eu.i.posthog.com/decide',
      },
    ]
  },
  skipTrailingSlashRedirect: true,
}

export default withSentryConfig(withNextIntl(nextConfig), {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "joben",

  project: "javascript-nextjs",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
