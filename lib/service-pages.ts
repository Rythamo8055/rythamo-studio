import type { ContentSection, FaqItem, RelatedLink, SourceLink } from '@/lib/guides';

export interface ServicePageData {
  slug: string;
  path: string;
  crumbLabel: string;
  eyebrow: string;
  title: string;
  seoTitle: string;
  description: string;
  lede: string;
  pricePrimary: string;
  priceSecondary?: string;
  priceIntl: string;
  priceNote: string;
  shortAnswerHeading: string;
  shortAnswer: string;
  sections: ContentSection[];
  sources?: SourceLink[];
  faqs: FaqItem[];
  related: RelatedLink[];
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  serviceOffers: Record<string, unknown> | Record<string, unknown>[];
  serviceId: string;
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'mobile-apps',
    path: '/services/mobile-apps/',
    crumbLabel: 'Mobile Apps',
    eyebrow: 'Pillar · Custom Mobile Apps',
    title: 'Custom mobile apps for one workflow, built to launch.',
    seoTitle: 'Custom Mobile Apps for Growing Businesses',
    description:
      'Rythamo Studio builds focused mobile apps for growing businesses — Flutter or Kotlin for Android, backend, QA, Google Play launch and a listing pack. Custom Build starts from ₹2,00,000 ($6,000).',
    lede:
      'One core workflow, one platform, one launch — engineered for the business that runs on spreadsheets, WhatsApp workarounds or an old tool.',
    pricePrimary: 'from ₹2,00,000',
    priceIntl: 'International from $6,000',
    priceNote: 'Rhythm Audit ₹25,000 / $750 — credited to the build if you proceed · final fixed price in the Blueprint',
    shortAnswerHeading: 'What does Rythamo Studio build for mobile?',
    shortAnswer:
      'Rythamo Studio builds focused mobile apps for one core workflow — Flutter or Kotlin for Android, backend and data model, one core integration, QA, launch and a Play listing pack. Custom Build starts from ₹2,00,000 in India ($6,000 internationally); the exact fixed price is written in the Blueprint.',
    sections: [
      {
        id: 'included',
        heading: 'What is included in a Custom Build?',
        bullets: [
          'Rhythm Call + paid Rhythm Audit (credited 100% to the build if you proceed) + one-page Blueprint.',
          'One platform: Flutter or Kotlin Android app — or a Next.js web platform instead.',
          'One core workflow built end to end, replacing a manual spreadsheet, WhatsApp or legacy step.',
          'Backend and data model for the scoped workflow; sign-in and roles only where needed.',
          'One core integration named in the Blueprint, plus offline behaviour where the workflow needs it.',
          'Clean Material 3 Expressive UI direction where appropriate, responsive on the agreed screens.',
          'Weekly demo on a staging link or APK, QA and device/browser testing.',
          'Launch: Google Play submission with a Play listing pack — title, short/full description, feature graphic, icon prep, screenshot frames, privacy URL and Data safety support.',
          'Source code, repo access, documentation, credential list and 30 days of launch support.',
        ],
      },
      {
        id: 'platform',
        heading: 'Flutter or Kotlin — which platform?',
        paragraphs: [
          'Both are standard Rythamo Studio mobile stacks. Kotlin with Jetpack Compose is the direct Android path when the first release is Android-only and depends on Android platform APIs. Flutter gives one codebase and a shared UI if iOS is a realistic next step; a second platform or iOS release is a quoted add-on.',
          'The platform is recommended in the Rhythm Audit and fixed in the Blueprint — not chosen by framework hype.',
        ],
      },
      {
        id: 'process',
        heading: 'How does a Custom Build go from call to launch?',
        steps: [
          'Rhythm Call (free, 20 minutes): map the one workflow worth fixing first.',
          'Rhythm Audit (paid, 2–3 days; ₹25,000 / $750): workflow walkthrough, constraints, success metric and platform recommendation. Credited to the build if you proceed.',
          'One-page Blueprint: scope in/out, screens, architecture, integrations, timeline, fixed price and acceptance criteria.',
          'Build in weekly demos on a staging link or APK, with one shared channel and one decision log; QA on real devices.',
          'Launch: Google Play submission from your Play Console account, handover docs and 30 days of launch support.',
        ],
      },
      {
        id: 'launch',
        heading: 'What does the Google Play launch include?',
        paragraphs: [
          'Every Custom Build that is an app includes a Play listing pack and submission support from your Google Play Console account: listing copy, feature graphic, icon preparation, screenshot frames, privacy URL and Data safety support. The client owns the Play Console account, domain, cloud accounts and source code. Google controls review timing; the Blueprint plans for submission and review without promising a review date.',
        ],
      },
      {
        id: 'after-launch',
        heading: 'What happens after launch?',
        paragraphs: [
          'Every Custom Build includes 30 days of launch support for fixes and small changes within the agreed scope. For ongoing work, optional Rhythm Care starts from ₹25,000/mo for apps ($1,500/mo internationally), with capacity capped at 8–12 hours per month: one agreed monthly priority, dependency and OS updates, monitoring, Play Store listing maintenance, backup checks where supported, and a one-page monthly review. Cancel anytime with 30 days’ notice.',
        ],
      },
      {
        id: 'built-to-own',
        heading: 'Who owns the app, accounts and source code?',
        bullets: [
          'The client owns the Play Console account, domain, cloud accounts and project source code.',
          'The Play Console account is registered in the client’s name; Rythamo Studio works with the access the client grants.',
          'Handover includes source code, repo access, documentation, credential list and a walkthrough.',
          'Third-party costs such as hosting, APIs and Google Play or Apple fees are billed at actual or paid directly. Prices exclude GST (India).',
        ],
      },
    ],
    sources: [
      {
        label: 'Flutter documentation',
        href: 'https://docs.flutter.dev/',
        note: 'Official Flutter docs for cross-platform mobile builds.',
      },
      {
        label: 'Android Developers — Kotlin',
        href: 'https://developer.android.com/kotlin',
        note: 'Official Android guidance for Kotlin.',
      },
      {
        label: 'Google Play Console Help — Create and set up your app',
        href: 'https://support.google.com/googleplay/android-developer/answer/9859152',
        note: 'Official Google Play setup and release basics.',
      },
    ],
    faqs: [
      {
        question: 'How much does a custom app cost?',
        answer:
          'Custom Build starts from ₹2,00,000 in India ($6,000 internationally) for the default scope — one platform, one core workflow, backend, one core integration, QA, launch and 30 days of support. The Rhythm Audit is ₹25,000 / $750 and is credited to the build if you proceed. The exact fixed price is written in the Blueprint.',
      },
      {
        question: 'Can you take over an existing app?',
        answer:
          'Yes. After a short health check, we can scope maintenance under Rhythm Care or a rebuild as a Custom Build. If the existing code or access is not in a state we can responsibly maintain, we will say so in the health check rather than force a rebuild.',
      },
      {
        question: 'Do you build iOS apps?',
        answer:
          'The Custom Build default covers one platform — a Flutter or Kotlin Android app, or a Next.js web platform. An iOS release is a quoted add-on and requires an Apple Developer account owned by the client.',
      },
      {
        question: 'Who owns the Play Console account and source code?',
        answer:
          'You do. The Play Console account is registered in your name, and the source code, documentation and credentials are handed over at launch. Rythamo Studio works with the access you grant.',
      },
    ],
    related: [
      {
        label: 'How much does a custom app cost in India?',
        href: '/guides/custom-app-cost-india/',
        note: 'What is included, what changes the quote and how the Blueprint fixes the price.',
      },
      {
        label: 'Flutter vs Kotlin for a small business app',
        href: '/guides/flutter-vs-kotlin-for-small-business-apps/',
        note: 'Pick the right first platform before the Blueprint.',
      },
      {
        label: 'Google Play launch checklist',
        href: '/guides/play-store-launch-checklist/',
        note: 'What a Play Store launch needs before submission.',
      },
      {
        label: 'All plans & starting anchors',
        href: '/services/#plans',
        note: 'Website Launch, Custom Build and Rhythm Care side by side.',
      },
    ],
    serviceName: 'Custom Build — Custom Mobile Apps',
    serviceType: 'Custom mobile app development',
    serviceDescription:
      'Flutter and Kotlin Android apps for one core workflow: backend, data model, one core integration, QA, Google Play launch and a Play listing pack. Scoped and fixed in a one-page Blueprint after the Rhythm Audit.',
    serviceId: 'https://rythamo.qzz.io/services/mobile-apps/#service',
    serviceOffers: {
      '@type': 'Offer',
      name: 'Custom Build',
      url: 'https://rythamo.qzz.io/services/#plans',
      priceCurrency: 'INR',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: 200000,
        priceCurrency: 'INR',
      },
    },
  },
  {
    slug: 'web-platforms',
    path: '/services/web-platforms/',
    crumbLabel: 'Web Platforms',
    eyebrow: 'Pillar · Next.js Web Platforms',
    title: 'Custom Next.js websites and web platforms, built for speed and AI search.',
    seoTitle: 'Custom Next.js Websites & Web Platforms',
    description:
      'Rythamo Studio builds custom Next.js websites and web platforms — statically exported where sensible, mobile-first, fast, with SEO and AI-search basics. Website Launch starts from ₹1,00,000 ($2,500).',
    lede:
      'A fast, clean Next.js website or full overhaul that makes the business easy to understand, easy to contact and easy for search engines and AI readers to parse.',
    pricePrimary: 'from ₹1,00,000',
    priceIntl: 'International from $2,500',
    priceNote: 'Typical shape 1–3 weeks from content and access · final fixed package price in the Blueprint',
    shortAnswerHeading: 'What does Rythamo Studio build for the web?',
    shortAnswer:
      'Rythamo Studio builds custom Next.js websites and web platforms for growing businesses — fast, statically exported where sensible, mobile-first, with on-page SEO and AI-search basics, deployment and handover. Website Launch starts from ₹1,00,000 in India ($2,500 internationally), delivered in 1–3 weeks with a final fixed price in the Blueprint.',
    sections: [
      {
        id: 'included',
        heading: 'What is included in Website Launch?',
        bullets: [
          'One-page Blueprint: page list, copy structure, timeline and fixed package price.',
          'Custom Next.js website or full overhaul of an existing site — not a page-builder template.',
          'Home plus up to 4 supporting pages or sections (for example Services, Work, About, Contact), locked in the Blueprint.',
          'Mobile-first responsive layouts, checked on phone, tablet and desktop.',
          'Speed and Core Web Vitals pass; static export where sensible.',
          'On-page SEO and AI-search basics: metadata, sitemap, robots, JSON-LD, llms.txt and answer-first blocks where they fit.',
          'Email / phone / WhatsApp contact path.',
          'Deployment to Cloudflare Pages or Vercel with your domain, DNS and SSL.',
          'Handover walkthrough, account access, one-page site notes and 30 days of launch support.',
        ],
      },
      {
        id: 'site-or-platform',
        heading: 'Website or web platform — what is the difference?',
        paragraphs: [
          'Website Launch covers a marketing or business website: pages, message, speed, SEO foundations and contact. It is the right starting plan for a business with no site, a slow site or a template that breaks.',
          'A custom web platform — a portal, dashboard or internal tool with sign-in, roles, backend logic and a workflow — is scoped as a Custom Build: one core workflow on a Next.js platform with a backend and data model, starting from ₹2,00,000 ($6,000). Extra workflows or modules are quoted add-ons.',
        ],
      },
      {
        id: 'performance',
        heading: 'How does the speed, SEO and AI-search setup work?',
        bullets: [
          'Static export and carefully chosen rendering keep pages fast and simple to host.',
          'Core Web Vitals are checked on real layouts for phone, tablet and desktop.',
          'Clear page titles, meta descriptions, headings and internal links.',
          'Sitemap, robots rules and structured data that match visible page copy.',
          'An llms.txt summary of canonical pages, services and facts for AI readers.',
          'Answer-first copy blocks where they genuinely fit the page.',
          'No ranking or citation guarantee — this is a technical foundation, not a promise of placement.',
        ],
      },
      {
        id: 'price',
        heading: 'What changes the price or timeline?',
        bullets: [
          'Extra pages or landing pages beyond the default five.',
          'Copywriting or a content pack, and content migration from the old site.',
          'Editable content: a guides/blog hub or CMS — the default is hand-coded Next.js without a CMS.',
          'Contact forms with email/CRM/WhatsApp integration; booking or payment integration.',
          'Multi-language support, custom motion, launch film or social reel.',
          'Analytics setup, and ongoing Rhythm Care after launch.',
        ],
        callout: {
          title: 'Written into the Blueprint only',
          text: 'Every extra is quoted separately and included only when written into the Blueprint. The final fixed package price is confirmed before work starts.',
        },
      },
      {
        id: 'process',
        heading: 'What happens from Rhythm Call to launch?',
        steps: [
          'Rhythm Call (free, 20 minutes): map pages, message and the one action visitors should take.',
          'One-page Blueprint: page list, copy structure, timeline and fixed package price.',
          'Build on Next.js with a staging review and feedback inside the agreed scope.',
          'QA on phone, tablet and desktop, plus the Core Web Vitals and on-page SEO/AI-search pass.',
          'Launch to Cloudflare Pages or Vercel with your domain, DNS and SSL; handover walkthrough and 30 days of launch support.',
        ],
      },
      {
        id: 'after-launch',
        heading: 'What happens after launch?',
        paragraphs: [
          'Every Website Launch includes 30 days of launch support for fixes and small changes within the agreed scope. Optional Rhythm Care starts from ₹12,000/mo for sites ($1,000/mo internationally), capped at 6–8 hours per month, with dependency updates, monitoring, backup checks where the provider supports them, one agreed monthly priority and a one-page monthly review. Cancel anytime with 30 days’ notice.',
        ],
      },
    ],
    sources: [
      {
        label: 'web.dev — Core Web Vitals',
        href: 'https://web.dev/articles/vitals',
        note: 'Official guidance on Core Web Vitals metrics and thresholds.',
      },
      {
        label: 'Next.js Docs — Static Exports',
        href: 'https://nextjs.org/docs/app/guides/static-exports',
        note: 'Official Next.js guide to static exports, used for this site.',
      },
      {
        label: 'llms.txt specification',
        href: 'https://llmstxt.org/',
        note: 'The llmstxt.org proposal for an AI-readable site summary.',
      },
      {
        label: 'Google Search Essentials',
        href: 'https://developers.google.com/search/docs/essentials',
        note: 'Google’s official technical requirements and best practices for search.',
      },
    ],
    faqs: [
      {
        question: 'How much does a custom website cost?',
        answer:
          'Website Launch starts from ₹1,00,000 in India ($2,500 internationally) for a custom Next.js website or full overhaul covering home plus up to 4 supporting pages, mobile-first layouts, a Core Web Vitals pass, SEO and AI-search basics, deployment and 30 days of launch support. The final fixed price is written in the Blueprint; extra pages, CMS, copy and integrations are quoted separately.',
      },
      {
        question: 'Can I edit the website content myself?',
        answer:
          'The default Website Launch is hand-coded Next.js without a CMS. If you need to edit content yourself, a CMS or guides/blog hub is a quoted add-on written into the Blueprint.',
      },
      {
        question: 'Do you build online stores?',
        answer:
          'Payments and subscriptions are quoted add-ons; a full e-commerce system is scoped as a custom web platform rather than assumed in Website Launch. Bring the workflow to the Rhythm Call and we will tell you which plan fits.',
      },
      {
        question: 'Do you guarantee Google rankings or AI citations?',
        answer:
          'No. We build the technical foundation — clean HTML, metadata, sitemap, structured data, llms.txt and answer-first copy where it fits — and never promise a ranking or citation.',
      },
    ],
    related: [
      {
        label: 'Next.js website cost & timeline',
        href: '/guides/nextjs-website-cost-and-timeline/',
        note: 'The full answer on price, timeline and what is included.',
      },
      {
        label: 'Rhythm Care',
        href: '/services/rhythm-care/',
        note: 'Monthly maintenance and improvements after launch.',
      },
      {
        label: 'Custom Mobile Apps',
        href: '/services/mobile-apps/',
        note: 'The pillar page for Flutter and Kotlin app builds.',
      },
      {
        label: 'All plans & starting anchors',
        href: '/services/#plans',
        note: 'Website Launch, Custom Build and Rhythm Care side by side.',
      },
    ],
    serviceName: 'Website Launch — High-Performance Websites & Product Overhauls',
    serviceType: 'Next.js website and web platform development',
    serviceDescription:
      'Custom Next.js website or full overhaul — home plus up to 4 supporting pages, mobile-first layouts, Core Web Vitals pass, on-page SEO and AI-search basics, deployment, handover and 30 days of launch support.',
    serviceId: 'https://rythamo.qzz.io/services/web-platforms/#service',
    serviceOffers: {
      '@type': 'Offer',
      name: 'Website Launch',
      url: 'https://rythamo.qzz.io/services/#plans',
      priceCurrency: 'INR',
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: 100000,
        priceCurrency: 'INR',
      },
    },
  },
  {
    slug: 'rhythm-care',
    path: '/services/rhythm-care/',
    crumbLabel: 'Rhythm Care',
    eyebrow: 'Service · Monthly Care',
    title: 'Rhythm Care: monthly care for live sites and apps.',
    seoTitle: 'Rhythm Care — Monthly Site & App Maintenance',
    description:
      'Rhythm Care is Rythamo Studio’s optional monthly plan for live sites and apps — one agreed priority, updates, monitoring, Play listing upkeep and a monthly review. Site care from ₹12,000/mo ($1,000); app care from ₹25,000/mo ($1,500).',
    lede:
      'Keep the product improving after launch with a steady monthly rhythm — direct access to the builders, capped hours and one clear priority at a time.',
    pricePrimary: 'from ₹12,000/mo',
    priceSecondary: 'App care from ₹25,000/mo',
    priceIntl: 'International from $1,000/mo site · $1,500/mo app',
    priceNote: 'Monthly in advance · one agreed monthly priority · 6–8 hrs/mo site or 8–12 hrs/mo app · cancel with 30 days’ notice',
    shortAnswerHeading: 'What is Rhythm Care?',
    shortAnswer:
      'Rhythm Care is Rythamo Studio’s optional monthly plan for apps and web platforms after launch. It covers one agreed monthly priority, dependency and OS updates, monitoring, Play Store listing updates where supported, backup checks and a monthly review. Site care starts from ₹12,000/mo ($1,000/mo); app care from ₹25,000/mo ($1,500/mo). Cancel anytime with 30 days’ notice.',
    sections: [
      {
        id: 'included',
        heading: 'What is included every month?',
        bullets: [
          'One agreed monthly priority: one small release, fix or improvement.',
          'Capacity is capped: 6–8 hours per month for sites, 8–12 hours per month for apps.',
          'Dependency, framework and OS updates.',
          'Uptime, performance and error monitoring — we act on alerts.',
          'Play Store listing maintenance when needed (copy, release notes, routine updates).',
          'Backup checks where the database provider supports them.',
          'A starting health check and a one-page monthly review: what shipped, what it fixed, next priority.',
          'Direct access to the builders; cancel anytime with 30 days’ notice.',
        ],
      },
      {
        id: 'price',
        heading: 'What does Rhythm Care cost?',
        bullets: [
          'Site Care: from ₹12,000/mo in India ($1,000/mo international) for Next.js sites built by us or taken over after a health check. Capacity: 6–8 hrs/mo.',
          'App / Platform Care: from ₹25,000/mo in India ($1,500/mo international) for Flutter/Kotlin apps and web platforms. Capacity: 8–12 hrs/mo.',
          'Monthly in advance. Prices exclude GST (India); third-party hosting, API, Play/Apple fees are billed at actual or paid directly. All prices are starting anchors — scope and capacity are agreed before work starts.',
        ],
      },
      {
        id: 'takeover',
        heading: 'Can you maintain an app or site you did not build?',
        paragraphs: [
          'Yes, after a short health check. We look at the current state, access, dependencies, backups, risks and a short list of priorities. If the codebase or access is not in a state we can responsibly maintain, we will tell you in the health check before monthly work starts. Scope and capacity are agreed before the first month.',
        ],
      },
      {
        id: 'not-included',
        heading: 'What is not included until agreed in writing?',
        bullets: [
          'Large new product builds — quoted as a separate project.',
          'Extra monthly priorities or feature sprints beyond the agreed capacity.',
          'Paid media, third-party licences, hardware or content moderation staffing.',
          '24/7 on-call coverage unless a specific priority response SLA is agreed.',
          'New pages, landing pages, store creative refresh, analytics dashboards, security/load tests or migrations — these are quoted add-ons.',
        ],
      },
      {
        id: 'rhythm',
        heading: 'How does the monthly rhythm work?',
        steps: [
          'Agree one priority and the scope for the month before work starts.',
          'Work happens inside the agreed capacity with access to the builders.',
          'Updates and monitoring run as included; alerts are triaged and acted on.',
          'You receive a one-page monthly review: what shipped, what it fixed, next priority.',
          'Cancel anytime with 30 days’ notice.',
        ],
      },
      {
        id: 'fit',
        heading: 'Who is Rhythm Care for?',
        paragraphs: [
          'Live websites and apps that need steady fixes, dependency upkeep and one improving priority each month — without hiring an in-house developer or signing up for a bloated agency retainer. It is optional: every website and custom build already includes 30 days of launch support.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I cancel Rhythm Care anytime?',
        answer:
          'Yes. Cancel with 30 days’ notice; monthly work ends at the end of that notice period.',
      },
      {
        question: 'Does Rhythm Care include new features?',
        answer:
          'It includes one agreed monthly priority within the agreed hour cap — a small release, fix or improvement. Extra features or a larger build are quoted separately as add-ons or a new project.',
      },
      {
        question: 'Do you maintain apps you did not build?',
        answer:
          'Yes, after a short health check. If the code or access is not in a state we can responsibly maintain, we will tell you in the health check before work starts.',
      },
      {
        question: 'What happens if I need more hours in a month?',
        answer:
          'Extra monthly priorities or an additional sprint are quoted separately as an add-on and scheduled only after you approve them. The capacity cap keeps the monthly scope predictable.',
      },
    ],
    related: [
      {
        label: 'All plans & starting anchors',
        href: '/services/#plans',
        note: 'Website Launch, Custom Build and Rhythm Care side by side.',
      },
      {
        label: 'Next.js website cost & timeline',
        href: '/guides/nextjs-website-cost-and-timeline/',
        note: 'What Website Launch includes and how the budget works.',
      },
      {
        label: 'How much does a custom app cost in India?',
        href: '/guides/custom-app-cost-india/',
        note: 'What drives a Custom Build quote before launch.',
      },
      {
        label: 'Google Play launch checklist',
        href: '/guides/play-store-launch-checklist/',
        note: 'What your app needs before and after launch.',
      },
    ],
    serviceName: 'Rhythm Care',
    serviceType: 'Monthly website and app maintenance and improvements',
    serviceDescription:
      'Optional monthly plan: one agreed monthly priority, dependency and OS updates, monitoring, Play Store listing maintenance, backup checks where supported, starting health check, one-page monthly review and 30-day cancellation. Site care from ₹12,000/mo ($1,000/mo); app care from ₹25,000/mo ($1,500/mo).',
    serviceId: 'https://rythamo.qzz.io/services/rhythm-care/#service',
    serviceOffers: [
      {
        '@type': 'Offer',
        name: 'Site Care',
        url: 'https://rythamo.qzz.io/services/#plans',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 12000,
          priceCurrency: 'INR',
          unitCode: 'MON',
          unitText: 'month',
          referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
        },
      },
      {
        '@type': 'Offer',
        name: 'App / Platform Care',
        url: 'https://rythamo.qzz.io/services/#plans',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          minPrice: 25000,
          priceCurrency: 'INR',
          unitCode: 'MON',
          unitText: 'month',
          referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
        },
      },
    ],
  },
];

export function getServicePage(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
