export interface PlanPrice {
  primary: string;
  suffix?: string;
  secondary?: string;
  intl: string;
  sub?: string;
}

export interface Plan {
  id: string;
  num: string;
  tag: string;
  name: string;
  offer: string;
  forWho: string;
  price: PlanPrice;
  shape: string;
  priceNote: string;
  includes: string[];
  flagship?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: 'website-launch',
    num: '01',
    tag: 'Door-opener',
    name: 'Website Launch',
    offer: 'High-Performance Websites & Product Overhauls',
    forWho: 'A business with no site, a slow site or a template that breaks when real users arrive.',
    price: {
      primary: 'from ₹1,00,000',
      intl: 'International from $2,500',
    },
    shape: '1–3 weeks · fixed package',
    priceNote: 'Final fixed price in your Blueprint',
    includes: [
      'One-page Blueprint: page list, copy structure, timeline, fixed price',
      'Custom Next.js website or full overhaul — not a page-builder template',
      'Home + up to 4 supporting pages, locked in the Blueprint',
      'Mobile-first layouts, speed pass & Core Web Vitals',
      'On-page SEO + AI-search basics: schema, sitemap, robots, llms.txt, answer blocks',
      'Email / phone / WhatsApp contact path',
      'Deploy on Cloudflare Pages or Vercel + domain, DNS, SSL',
      'Handover walkthrough + 30 days launch support',
    ],
  },
  {
    id: 'custom-build',
    num: '02',
    tag: 'Flagship',
    name: 'Custom Build',
    offer: 'Custom Mobile & Web Software',
    forWho: 'A business replacing spreadsheets, WhatsApp workarounds or an old tool with one clean system.',
    price: {
      primary: 'from ₹2,00,000',
      intl: 'International from $6,000',
      sub: 'Rhythm Audit ₹25,000 / $750 — credited to the build',
    },
    shape: 'One core workflow · one platform · one launch',
    priceNote: 'Scoped and fixed in your Blueprint',
    includes: [
      'Rhythm Call + paid Rhythm Audit (credited to build) + one-page Blueprint',
      'Flutter / Kotlin Android app or Next.js web platform — one platform, one core workflow',
      'Clean Material 3 Expressive UI where appropriate, responsive on agreed screens',
      'Backend & data model for the scoped workflow',
      'Sign-in & roles only where needed · one core integration · offline where it matters',
      'Weekly demo on a staging link or APK · QA & device/browser testing',
      'Launch: web deploy or Google Play submission + Play listing pack (copy, feature graphic, icon prep, screenshot frames, privacy URL, Data safety support)',
      'Source code, repo access, docs + 30 days launch support',
    ],
    flagship: true,
  },
  {
    id: 'rhythm-care',
    num: '03',
    tag: 'Retainer',
    name: 'Rhythm Care',
    offer: 'Monthly maintenance & improvements',
    forWho: 'A live site or app that needs steady fixes, updates and one clear priority every month.',
    price: {
      primary: 'from ₹12,000/mo',
      suffix: 'site',
      secondary: 'App from ₹25,000/mo',
      intl: 'International from $1,000/mo site · $1,500/mo app',
    },
    shape: 'Monthly · cancel with 30 days’ notice',
    priceNote: 'Scope agreed before starting',
    includes: [
      'One agreed monthly priority: one small release, fix or improvement',
      'Capacity: 6–8 hrs/mo for sites · 8–12 hrs/mo for apps',
      'Dependency, framework and OS updates',
      'Uptime, performance and error monitoring — act on alerts',
      'Play Store listing maintenance when needed',
      'Backup checks where the database provider supports them',
      'Starting health check + one-page monthly review',
    ],
  },
];

export const COMMON_BASELINE = [
  'Direct access to the builders — no account-manager layer',
  'One named decision-maker on your side, one builder lead on ours',
  'Written scope before work starts',
  'Fixed price for the defined scope — new scope is a written change order',
  'You own the domain, Play Console account, cloud accounts and source code',
  'No surprise invoices — third-party costs billed at actual or paid directly',
];

export interface AddonGroup {
  title: string;
  items: string[];
}

export const ADDON_GROUPS: AddonGroup[] = [
  {
    title: 'Content & brand',
    items: [
      'Copywriting & content pack',
      'Content migration',
      'Brand refresh / logo lockup',
      'Launch film, motion kit or social reel',
      'Store creative refresh',
    ],
  },
  {
    title: 'Product & engineering',
    items: [
      'Extra workflow or module',
      'Admin dashboard & reports',
      'Extra roles & permissions',
      'Second platform or iOS release',
      'Payments & subscriptions',
      'AI features (eval-gated)',
      'Extra integrations (CRM, WhatsApp, email)',
      'Notifications (push, email, WhatsApp)',
      'Data migration & cleanup',
      'Multi-language support',
    ],
  },
  {
    title: 'Launch & growth',
    items: [
      'Analytics & reporting dashboard',
      'SEO / AI-visibility audit',
      'ASO',
      'Extra pages or landing pages',
      'Guides or blog hub (CMS or MDX)',
    ],
  },
  {
    title: 'Care & assurance',
    items: [
      'Extra monthly Care priority',
      'Priority response SLA',
      'Security review or load test',
      'Staff training & SOPs',
      'Extra environments',
      'Backup hardening',
    ],
  },
];

export const OUT_OF_SCOPE_LINE =
  'Extra workflows not in the Blueprint · third-party fees and API costs · ad spend · content moderation.';

export const PLAN_TERMS: string[] = [
  'Anchors only: your final fixed price is written in the one-page Blueprint.',
  'Prices exclude GST (India). Third-party costs (domain, hosting, API, Play/Apple fees) are billed at actual or paid directly.',
  'Payment: websites 50% to start / 50% at launch · builds 40% at Blueprint sign-off / 40% at staging / 20% at launch · Care monthly in advance.',
  'Rhythm Care can be cancelled anytime with 30 days’ notice.',
];

export interface ServiceFaq {
  question: string;
  answer: string;
}

export const SERVICE_FAQS: ServiceFaq[] = [
  {
    question: 'What does Rythamo Studio build?',
    answer:
      'Rythamo Studio builds custom mobile apps and web platforms for growing businesses. The flagship Custom Build covers one core workflow — app or web platform, backend, launch and store pack. Website Launch covers fast Next.js websites and product overhauls, and Rhythm Care keeps a live product improving every month.',
  },
  {
    question: 'How much does a website or app cost?',
    answer:
      'Starting anchors: Website Launch from ₹1,00,000 in India or $2,500 internationally; Custom Build from ₹2,00,000 in India or $6,000 internationally; Rhythm Care from ₹12,000/mo for sites or ₹25,000/mo for apps ($1,000 / $1,500/mo internationally). For Custom Build, the paid Rhythm Audit is ₹25,000 / $750 and is credited to the build if you proceed. Your exact fixed price is written in the one-page Blueprint. Prices exclude GST; third-party costs are extra.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'Published prices are starting anchors, not a final quote. Rythamo Studio starts with a free 20-minute Rhythm Call, then a one-page Blueprint with fixed scope, timeline and price. Custom Build adds a paid Rhythm Audit — credited to the build if you proceed. Add-ons are quoted separately and only included when written into the Blueprint or Care scope.',
  },
  {
    question: 'What is included in every plan?',
    answer:
      'Every plan includes direct access to the builders, written scope before work starts, a fixed price for that scope, client ownership of domain, store, cloud accounts and source code, and no surprise invoices. New scope needs a written change order; third-party costs are billed at actual or paid directly.',
  },
  {
    question: 'What optional add-ons are available?',
    answer:
      'Add-ons include copywriting and content, brand refresh, extra pages, CMS or blog hub, an extra workflow or module, admin dashboard, extra roles, second platform or iOS, payments, eval-gated AI features, extra integrations, notifications, data migration, multi-language, analytics, launch film or motion, security review, store creative/ASO and staff training. Each is quoted separately.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'Websites and product overhauls are fixed packages usually delivered in 1–3 weeks. App and platform builds have their timeline fixed in the Blueprint after the Rhythm Audit. After acceptance, launch takes about 2–5 days for a web deploy or Google Play submission, including handover.',
  },
  {
    question: 'What happens after launch?',
    answer:
      'Every website and custom build includes 30 days of launch support. Optional Rhythm Care covers one agreed monthly priority (6–8 hrs/mo for sites, 8–12 hrs/mo for apps), dependency and OS updates, monitoring, Play Store listing upkeep, backup checks where supported, and a one-page monthly review. Cancel anytime with 30 days’ notice.',
  },
  {
    question: 'Do you work with businesses outside India?',
    answer:
      'Yes. Rythamo Studio works with businesses in India and globally. Indian clients are quoted in INR; international clients are quoted in USD at the published starting anchors. All plans, add-ons and the Blueprint process are the same.',
  },
];
