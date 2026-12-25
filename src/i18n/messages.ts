export type Messages = {
  Metadata: {
    home: { title: string; description: string }
    pricing: { title: string; description: string }
    atsChecker: { title: string; description: string }
    resumeExamplesHub: { title: string; description: string }
    resumeExampleRole: { title: string; description: string }
  }
  Common: { home: string; bestValue: string; joben: string }
  Nav: {
    aiResumeBuilder: string
    atsAnalysis: string
    examples: string
    pricing: string
    faq: string
    dashboard: string
    resumes: string
    coverLetters: string
    aiReview: string
    logIn: string
    getStartedFree: string
    createNew: string
    features: string
    guides: string
    logInCta: string
    checkCv: string
    menu: string
  }
  Home: {
    heroKeywords: string
    heroPrefix: string
    heroRotatingWords: string[]
    heroSuffix: string
    subheading: string
    cta: string
    features: string[]
    platformFeaturesHeading: string
    statCards: { title: string; description: string }[]
    atsPreview: {
      heading: string
      subheading: string
      scoreLabel: string
      categories: string[]
      whatWeFoundLabel: string
      categoryBreakdownLabel: string
      strengthsTitle: string
      strengthsDescription: string
      improvementsTitle: string
      improvementsDescription: string
      strengths: string[]
      improvementBefore: string
      improvementAfter: string
      mockResume: {
        name: string
        contact: string
        summaryHeading: string
        summary: string
        experienceHeading: string
        job1Title: string
        job1Dates: string
        job1Bullet1: string
        job1Bullet2: string
        job2Title: string
        job2Dates: string
        job2Bullet1: string
        job2Bullet2: string
        educationHeading: string
        education: string
        skillsHeading: string
        skills: string
      }
    }
    productLoop: { category: string; heading: string; description: string; bullets: string[] }[]
    pricingTeaserHeading: string
    pricingTeaserSubheading: string
    faqHeading: string
    faqSubheading: string
    faqOpen: string
    faqClose: string
    landing: {
      pill: string
      ctaSecondary: string
      trust: string[]
      how: { eyebrow: string; title: string; steps: { title: string; text: string }[] }
      features: { eyebrow: string; title: string; items: { title: string; text: string }[] }
      why: { eyebrow: string; title: string; items: { title: string; text: string }[] }
      pricingMore: string
      faqMore: string
      cta: { title: string; text: string }
    }
  }
  Pricing: {
    heading: string
    subheading: string
    vatNote: string
    paymentNote: string
    refundsLink: string
    contactLink: string
    notIncluded: string
    plans: {
      name: string
      description: string
      price: string
      pricePeriod: string
      features: string[]
      excludedFeatures: string[]
      cta: string
      /** Renewal terms, shown right under the button. Absent on the free plan. */
      terms?: string
      badge?: string
    }[]
  }
  AtsChecker: {
    eyebrow: string
    heading: string
    subheading: string
    categoryLabels: { formatting: string; structure: string; keywords: string; clarity: string }
    ctaByCategory: Record<'formatting' | 'structure' | 'keywords' | 'clarity', { headline: string; cta: string }>
    errors: {
      fileType: string
      fileSize: string
      generic: string
      networkScan: string
      emailGeneric: string
      emailNetwork: string
    }
    steps: { upload: string; scan: string; result: string }
    scanningMessages: string[]
    scanningTitle: string
    scanningHint: string
    stepOf: string
    appCta: string
    wantRewriting: string
    passPrice: string
    passPricePeriod: string
    seeAllPlans: string
    whatToFix: string
    reportSentTo: string
    sendDifferentEmail: string
    getReportByEmail: string
    emailExplainer: string
    emailPlaceholder: string
    emailMeThisReport: string
    freeIncludes: string
    strongScore: string
    strongScoreSubtext: string
    createFreeAccount: string
    scanAnother: string
    usedFreeScan: string
    usedFreeScanBody1: string
    usedFreeScanBody2: string
    createFreeAccountShort: string
    readyToScan: string
    dragAndDrop: string
    fileHint: string
    optional: string
    neverRequired: string
    scanning: string
    scanButton: string
    scanDisclaimer: string
  }
  ResumeExamplesHub: {
    eyebrow: string
    heading: string
    subheading: string
    seeExamples: string
    itemListName: string
  }
  ResumeExampleRole: {
    breadcrumbHub: string
    heading: string
    subheading: string
    keywordsHeading: string
    keywordsHint: string
    mistakesHeading: string
    bulletExampleHeading: string
    weak: string
    strong: string
    scoreCtaHeading: string
    scoreCtaSubheading: string
    scoreCtaButton: string
    faqKeywordsQuestion: string // EN: {roleLowerWithArticle}; RO: {roleLower}
    faqMistakesQuestion: string
  }
  Faq: { question: string; answer: string }[]
  About: {
    metaTitle: string
    metaDescription: string
    heading: string
    intro: string
    contactHeading: string
    contactBody: string // {email} {privacyEmail}
    founder: {
      title: string
      lead: string
      productHeading: string
      productBody: string
      pricesHeading: string
      scoreHeading: string
      scoreBody: string
      toolsBody: string
      freeHeading: string
      freeBody: string
      feedbackHeading: string
      feedbackBody: string // {email}
      cta: string
      guidesLink: string
      linkedinCta: string
    }
  }
  Contact: {
    metaTitle: string
    metaDescription: string
    heading: string
    intro: string
    generalHeading: string
    generalBody: string // {email}
    privacyHeading: string
    privacyBody: string // {email}
    companyHeading: string
    companyBody: string // {legalName} {cui} {regCom} {address}
  }
  ResumeWizard: Record<string, unknown>
  Grade: {
    labels: Record<'Poor' | 'Fair' | 'Good' | 'Excellent', string>
    descriptions: Record<'Poor' | 'Fair' | 'Good' | 'Excellent', string>
    fallbackDescription: string
  }
  Billing: {
    couldNotStartCheckout: string
    couldNotOpenPortal: string
    redirectingToCheckout: string
    somethingWentWrong: string
    manageBilling: string
    upgradeToPro: string
    passPitch: string
  }
  Dashboard: {
    greetingMorning: string
    greetingEvening: string
    guestFallbackName: string
    subGreeting: string
    sidebarSettings: string
    statCards: { resumes: string; coverLetters: string; reviews: string; avgScore: string }
    industryBenchmark: { title: string; description: string; noData: string }
    scoreBreakdown: {
      title: string
      noData: string
      cta: string
      warningMatch: string
      latestGradePrefix: string
      unknownGrade: string
      categories: { label: string; max: number; key: string }[]
    }
    quickActions: { label: string; href: string; icon: string; isPrimary: boolean }[]
    yourScore: { title: string; noData: string; noDataSub: string; cta: string; latestReviewedFallback: string }
    recentDocuments: {
      heading: string
      viewAll: string
      coverLetterLabel: string
      resumeLabel: string
      untitledDocument: string
      scorePrefix: string
      updatedPrefix: string
      noDateValue: string
      noResumesYet: string
      createAnother: string
      createNew: string
      nameColumn: string
      typeColumn: string
      updatedColumn: string
      scoreColumn: string
    }
    weeklyGoals: {
      title: string
      dayLabel: string
      daysLabel: string
      goalResume: string
      goalReview: string
      goalCoverLetter: string
      goalsCompleteSuffix: string
      allDone: string
      keepGoing: string
      startStreak: string
    }
    quickTip: { title: string; tips: string[]; createFirstResume: string; editResume: string }
    profileCompletion: { titlePrefix: string; item1: string; item2: string; item3: string }
    redeemCode: {
      heading: string
      subtext: string
      alreadyActiveBadge: string
      placeholder: string
      alreadyActiveButton: string
      applying: string
      redeemButton: string
      alreadyActiveMessage: string
      enterValidCode: string
      couldNotRedeem: string
      successDefault: string
    }
    benchmarkChart: {
      scorePrefix: string
      ofResumesSuffix: string
      youLabel: string
      footerPrefix: string
      footerMiddle: string
      footerSuffix: string
    }
  }
  Footer: {
    heading: string
    ctaPrimary: string
    ctaSecondary: string
    tagline: string
    productHeading: string
    legalHeading: string
    companyHeading: string
    companyLinks: { href: string; label: string }[]
    productLinks: { href: string; label: string }[]
    legalLinks: { href: string; label: string }[]
    salBadgeAlt: string
    productHuntLabel: string
    creatorCredit: string
    companyLine: string // {legalName} {cui} {regCom} {address} {email}
  }
  CookieConsent: {
    ariaLabel: string
    messagePrefix: string
    cookiePolicyLinkText: string
    rejectNonEssential: string
    acceptAll: string
    settingsLink: string
  }
  Withdrawal: Record<
    | 'metaTitle' | 'metaDescription' | 'heading' | 'intro' | 'nameLabel' | 'emailLabel' | 'contractLabel'
    | 'contractPlaceholder' | 'withdrawButton' | 'reviewTitle' | 'reviewBody' | 'confirmButton' | 'backButton'
    | 'doneTitle' | 'doneBody' | 'error' | 'termsPrefix' | 'termsLink' | 'termsSuffix',
    string
  >
  Legal: {
    privacy: LegalPolicy
    terms: LegalPolicy
    refunds: LegalPolicy
    subprocessors: LegalPolicy & {
      tableHeaders: { name: string; purpose: string; data: string; location: string }
      optionalLabel: string
    }
    cookies: LegalPolicy & {
      necessaryHeading: string
      necessaryBody: string
      analyticsHeading: string
      analyticsBody: string
      marketingHeading: string
      marketingBody: string
      tableHeaders: { name: string; provider: string; purpose: string; duration: string }
      necessaryCookies: CookieRow[]
      analyticsCookies: CookieRow[]
    }
  }
}

type LegalPolicy = {
  metaTitle: string
  metaDescription: string
  heading: string
  lastUpdated: string
  intro: string
  breadcrumbLabel: string
  footerPrefix: string
  footerLinkLabel: string
  footerSuffix: string
  sections?: { title: string; content: string }[]
}

type CookieRow = { name: string; provider: string; purpose: string; duration: string }
