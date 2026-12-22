export interface ContentSection {
  id?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  callout?: {
    title?: string;
    text: string;
  };
}

export interface SourceLink {
  label: string;
  href: string;
  note: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RelatedLink {
  label: string;
  href: string;
  note: string;
}

export interface Guide {
  slug: string;
  shortTitle: string;
  title: string;
  description: string;
  lede: string;
  updated: string;
  datePublished: string;
  dateModified: string;
  shortAnswerHeading: string;
  shortAnswer: string;
  sections: ContentSection[];
  sources: SourceLink[];
  faqs: FaqItem[];
  related: RelatedLink[];
}

export const GUIDES: Guide[] = [
  {
    slug: 'custom-app-cost-india',
    shortTitle: 'Custom app cost in India',
    title: 'How much does a custom app cost in India?',
    description:
      'What drives custom mobile app cost in India — scope, platform, backend, integrations and QA — plus Rythamo Studio’s starting anchors and Blueprint process.',
    lede:
      'A clear breakdown of what a custom app quote covers, what changes it, and how Rythamo Studio fixes the final price in a one-page Blueprint.',
    updated: '23 December 2026',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    shortAnswerHeading: 'How much does a custom app cost in India?',
    shortAnswer:
      'Rythamo Studio’s Custom Build starts from ₹2,00,000 in India ($6,000 internationally) for one platform, one core workflow, backend, one core integration, QA, launch and 30 days of support. The paid Rhythm Audit is ₹25,000 ($750) and is credited to the build if you proceed. Your exact fixed price is written in the one-page Blueprint.',
    sections: [
      {
        id: 'included',
        heading: 'What is included at the ₹2,00,000 starting anchor?',
        paragraphs: [
          'The anchor covers a focused first release: one core workflow, built end to end, on one platform. It is a starting price for the default scope — after the Rhythm Audit, the one-page Blueprint fixes the exact scope, timeline and price for your project.',
        ],
        bullets: [
          'One platform: a Flutter or Kotlin Android app, or a Next.js web platform — not both.',
          'One core workflow replacing a manual spreadsheet, WhatsApp workaround or legacy step.',
          'Backend and data model for that workflow, with sign-in and roles only where the workflow needs them.',
          'One core integration named in the Blueprint — for example email, a payment link or an existing sheet/CRM.',
          'Clean Material 3 Expressive UI direction where appropriate, plus offline behaviour where the workflow needs it.',
          'Weekly demo on a staging link or APK, QA and device/browser testing.',
          'Launch: web deploy or Google Play submission with a Play listing pack, then source code, documentation and 30 days of launch support.',
        ],
      },
      {
        id: 'cost-drivers',
        heading: 'What changes the quote?',
        paragraphs: [
          'Two apps with the same number of screens can differ by several times in effort, because most cost sits behind the screens: data model, backend logic, permissions, integrations, offline sync, migrations, testing and store work. Rythamo Studio quotes only after the Rhythm Audit.',
        ],
        bullets: [
          'An extra workflow or module beyond the core one.',
          'Admin dashboard, reports or extra roles and permissions.',
          'A second platform or iOS release — an Apple Developer account is required and owned by the client.',
          'Payments and subscriptions.',
          'AI features only where they are evaluation-gated and serve the workflow.',
          'Extra integrations such as CRM, ERP, WhatsApp Business, calendar or email.',
          'Push, email or WhatsApp notifications; data migration and cleanup; multi-language support.',
          'Brand kit, motion kit, launch film, security review/load test, staff training, store creative refresh or ASO.',
        ],
        callout: {
          title: 'Add-ons are never silent',
          text: 'Every extra is quoted separately and included only when written into the Blueprint or Care scope. Anything not written in the Blueprint is a separate written change order.',
        },
      },
      {
        id: 'process',
        heading: 'How does Rythamo Studio price a build?',
        steps: [
          'Rhythm Call (free, 20 minutes): map the one workflow that is costing time, money or customer trust.',
          'Rhythm Audit (paid, 2–3 days; ₹25,000 / $750): stakeholder interview, workflow walkthrough, data and integration constraints, success metric and recommended platform. Credited 100% to the build if you proceed.',
          'One-page Blueprint: scope in and out, screen list, architecture, integrations, timeline, fixed price, acceptance criteria and payment schedule.',
          'Build and launch: 40% at Blueprint sign-off / 40% at staging sign-off / 20% at launch. Prices exclude GST (India); third-party costs such as hosting, APIs and store fees are billed at actual or paid directly.',
        ],
      },
      {
        id: 'why-quotes-vary',
        heading: 'Why do app quotes in India vary so widely?',
        paragraphs: [
          'Published market ranges run from simple single-screen tools to multi-role platforms, and a low headline quote often leaves out backend work, testing, store submission or post-launch support. Compare what is included line by line — and ask who owns the source code, domain, cloud accounts and store listing.',
          'Rythamo Studio builds the first release on one platform with a fixed, written scope so the quote reflects the workflow rather than a screen count. If the scope is not a fit for the Custom Build anchor, a narrower first release or a Website Launch can be scoped instead; no bespoke price is quoted before the Blueprint.',
        ],
      },
      {
        id: 'care',
        heading: 'What does maintenance cost after launch?',
        paragraphs: [
          'Every Custom Build includes 30 days of launch support. Optional Rhythm Care starts from ₹12,000/mo for sites or ₹25,000/mo for apps ($1,000 / $1,500/mo internationally), with capacity capped at 6–8 hours per month for sites and 8–12 hours per month for apps. It covers one agreed monthly priority, dependency and OS updates, monitoring, Play Store listing upkeep where supported, backup checks where the database provider supports them, and a one-page monthly review. Cancel anytime with 30 days’ notice.',
        ],
      },
      {
        id: 'prepare',
        heading: 'What should I prepare before asking for a quote?',
        bullets: [
          'Describe the workflow that costs time today, and who uses it.',
          'List any systems the app must talk to.',
          'Name the first platform you need — and whether iOS is planned later.',
          'Decide who owns the domain, Play Console account, cloud accounts and source code — at Rythamo Studio, the client owns them.',
          'Gather brand assets and copy if they exist; copywriting, brand refresh and content migration can also be scoped as add-ons.',
        ],
      },
    ],
    sources: [
      {
        label: 'Flutter documentation',
        href: 'https://docs.flutter.dev/',
        note: 'Official Flutter docs for the cross-platform mobile stack used for Flutter builds.',
      },
      {
        label: 'Android Developers — Kotlin',
        href: 'https://developer.android.com/kotlin',
        note: 'Official Android guidance for Kotlin, used for native Android builds.',
      },
      {
        label: 'Google Play Console Help — Create and set up your app',
        href: 'https://support.google.com/googleplay/android-developer/answer/9859152',
        note: 'Official Play Console setup steps referenced in the launch part of a build.',
      },
      {
        label: 'Material 3 — Material Design',
        href: 'https://m3.material.io/',
        note: 'Official Material 3 design guidance, including Material 3 Expressive.',
      },
    ],
    faqs: [
      {
        question: 'Is ₹2,00,000 the final price?',
        answer:
          'No. It is the published starting anchor for the Custom Build default scope. After the Rhythm Audit, the one-page Blueprint fixes the exact scope, timeline and price. Anything not written in the Blueprint is a separate written change order.',
      },
      {
        question: 'Can I start with a smaller budget?',
        answer:
          'Start with a free Rhythm Call. If the scope is not a fit for the Custom Build anchor, we can look at a narrower first release — one workflow, one platform — or a Website Launch from ₹1,00,000. We do not quote a bespoke price before the Blueprint.',
      },
      {
        question: 'What does the Rhythm Audit cost?',
        answer:
          'The Rhythm Audit is ₹25,000 in India ($750 internationally) and takes 2–3 days. It is credited 100% to the build if you proceed.',
      },
      {
        question: 'Is GST included in these prices?',
        answer:
          'No. Prices exclude GST (India). Third-party costs such as domain, hosting, APIs, and Google Play or Apple developer fees are billed at actual or paid directly by the client.',
      },
    ],
    related: [
      {
        label: 'Custom Mobile Apps',
        href: '/services/mobile-apps/',
        note: 'The pillar page for mobile app scope, platform choice and process.',
      },
      {
        label: 'Flutter vs Kotlin for a small business app',
        href: '/guides/flutter-vs-kotlin-for-small-business-apps/',
        note: 'How the platform choice affects a first release and a future iOS app.',
      },
      {
        label: 'Google Play launch checklist',
        href: '/guides/play-store-launch-checklist/',
        note: 'What a Play Store launch needs before submission.',
      },
      {
        label: 'Rhythm Care',
        href: '/services/rhythm-care/',
        note: 'Optional monthly maintenance and improvements after launch.',
      },
    ],
  },
  {
    slug: 'play-store-launch-checklist',
    shortTitle: 'Google Play launch checklist',
    title: 'Google Play launch checklist for a small business app',
    description:
      'A practical Google Play launch checklist: developer account, target API, privacy policy, Data safety, listing assets, testing and review — with official sources.',
    lede:
      'Everything a small business app needs before it goes live on Google Play — and the items that most often delay a launch.',
    updated: '23 December 2026',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    shortAnswerHeading: 'What is needed to launch an app on Google Play?',
    shortAnswer:
      'A Google Play launch needs a developer account, a release build that meets current Play requirements, store listing assets, a public privacy policy, Data safety answers, content rating and review. Rythamo Studio’s Custom Build includes a Play listing pack and submission support; the exact scope and fixed price are written in the Blueprint.',
    sections: [
      {
        id: 'before-build',
        heading: 'Before you build: accounts and rules',
        bullets: [
          'Open the Google Play Console developer account in the client’s name; the client owns the account and grants access.',
          'Fix the app’s package name before the first Play upload — it is hard to change once the app is published.',
          'Confirm the current Google Play target API level requirement before development starts.',
          'Publish a privacy policy at a public URL that matches what the app actually does with data.',
        ],
      },
      {
        id: 'requirements',
        heading: 'App requirements and policy forms',
        bullets: [
          'Release as an Android App Bundle (AAB) with Play App Signing.',
          'Meet the current target API level requirement for new apps and updates.',
          'Complete the Data safety form honestly: what data is collected or shared, whether it is encrypted in transit, and how users can request deletion.',
          'Complete the content rating questionnaire, ads declaration, and any sensitive-permission declarations.',
          'Test the signed release on an internal testing track and review the pre-launch report before production rollout.',
        ],
      },
      {
        id: 'listing-assets',
        heading: 'Store listing assets to prepare',
        bullets: [
          'App name, short description and full description written around the workflow and real proof — no invented ratings or install counts.',
          'App icon (512×512 PNG), feature graphic (1024×500 JPEG or PNG), and phone screenshots that show the real app.',
          'Privacy policy URL, support email (rythamolinux@gmail.com), category and contact details.',
          'Optional: preview video, tablet screenshots, and translated listings where multi-language support is in scope.',
        ],
      },
      {
        id: 'review-rollout',
        heading: 'Testing, review and rollout',
        steps: [
          'Upload the signed bundle to an internal testing track and install it on real devices.',
          'Check sign-in, payments or integration links, offline behaviour, permissions and crash-free startup.',
          'Fix Play Console warnings and finish every declaration before promoting the release.',
          'Submit for review; answer any policy questions from Google before rolling out.',
          'After approval, maintain the listing with accurate release notes and updated privacy/Data safety details whenever the app changes.',
        ],
      },
      {
        id: 'rythamo-scope',
        heading: 'What does Rythamo Studio include in a Play launch?',
        bullets: [
          'Play listing pack: title, short and full description, feature graphic, icon preparation, screenshot frames, privacy URL and Data safety support.',
          'Submission from your Google Play Console account, plus 30 days of launch support.',
          'Optional Rhythm Care covers Play Store listing maintenance when needed after launch.',
        ],
      },
      {
        id: 'delays',
        heading: 'What most often delays a Google Play launch?',
        bullets: [
          'Privacy policy missing, or it does not match the app’s data practices.',
          'Data safety answers incomplete or inconsistent with the privacy policy.',
          'Target API level below Google’s current requirement.',
          'Google Play Console account or identity verification not finished before submission.',
          'Missing icon, feature graphic or screenshots; declaring permissions the app does not use.',
        ],
      },
    ],
    sources: [
      {
        label: 'Google Play Console Help — Create and set up your app',
        href: 'https://support.google.com/googleplay/android-developer/answer/9859152',
        note: 'Official account, app setup and release basics.',
      },
      {
        label: 'Google Play Console Help — Data safety',
        href: 'https://support.google.com/googleplay/android-developer/answer/10787469',
        note: 'Official instructions for the Data safety form.',
      },
      {
        label: 'Google Play Console Help — Privacy policy requirements',
        href: 'https://support.google.com/googleplay/android-developer/answer/9859455',
        note: 'Official policy text on when a privacy policy is required and what it must cover.',
      },
      {
        label: 'Google Play Console Help — Preview assets',
        href: 'https://support.google.com/googleplay/android-developer/answer/9866151',
        note: 'Official specifications for app icons, feature graphics, screenshots and video.',
      },
      {
        label: 'Android Developers — Target API level requirements',
        href: 'https://developer.android.com/google/play/requirements/target-sdk',
        note: 'Official Google Play target API level requirements for new apps and updates.',
      },
    ],
    faqs: [
      {
        question: 'Can Rythamo Studio publish under my Google Play Console account?',
        answer:
          'Yes. The Play Console account is registered in your name and you own it. Rythamo Studio prepares the release and listing pack and submits your app from your account with the access you grant.',
      },
      {
        question: 'Does the Play listing pack include a privacy policy?',
        answer:
          'The app needs a privacy policy at a public URL that matches its data handling. Rythamo Studio’s Play listing pack includes the privacy URL and Data safety support; tell us early if your app needs a new policy prepared.',
      },
      {
        question: 'How long does Google Play review take?',
        answer:
          'Google controls review timing. We prepare the release, listing and declarations before submission and plan the launch window in the Blueprint without promising a review date.',
      },
      {
        question: 'Are Google Play developer fees included?',
        answer:
          'No. Third-party costs such as the Google Play developer registration fee, hosting, APIs and Apple fees (if iOS is added) are billed at actual or paid directly. Prices exclude GST (India).',
      },
    ],
    related: [
      {
        label: 'Custom Build',
        href: '/services/#plans',
        note: 'Plan 02 includes launch and the Play listing pack.',
      },
      {
        label: 'How much does a custom app cost in India?',
        href: '/guides/custom-app-cost-india/',
        note: 'What drives the quote and how the Blueprint fixes the price.',
      },
      {
        label: 'Flutter vs Kotlin for a small business app',
        href: '/guides/flutter-vs-kotlin-for-small-business-apps/',
        note: 'Choosing the first release platform before Play submission.',
      },
      {
        label: 'NewsGram · Ramannapalli case study',
        href: '/work/newsgram/',
        note: 'A community news app live on Google Play.',
      },
    ],
  },
  {
    slug: 'flutter-vs-kotlin-for-small-business-apps',
    shortTitle: 'Flutter vs Kotlin',
    title: 'Flutter vs Kotlin for a small business app',
    description:
      'Flutter or Kotlin for a small business Android app? Compare platform reach, UI toolkit, native access, future iOS plans and how Rythamo Studio scopes one platform.',
    lede:
      'A practical comparison for founders choosing the first mobile platform — without framework hype.',
    updated: '23 December 2026',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    shortAnswerHeading: 'Should a small business app be built in Flutter or Kotlin?',
    shortAnswer:
      'Choose Kotlin when the first release is Android-only and needs direct Android capabilities. Choose Flutter when one codebase and a shared UI for a future iOS app matter more. Rythamo Studio builds either for one platform in the Custom Build plan; a second platform or iOS release is a quoted add-on.',
    sections: [
      {
        id: 'kotlin',
        heading: 'Kotlin: the direct Android path',
        paragraphs: [
          'Kotlin is the language Google recommends for Android development, and Jetpack Compose is Android’s modern declarative UI toolkit. A Kotlin app sits directly on the Android SDK, which suits Android-only products that depend on device APIs, background behaviour or platform integrations.',
        ],
        bullets: [
          'Best when Android is the only first-release target.',
          'Direct access to Android platform APIs and Jetpack Compose.',
          'Kotlin and Jetpack Compose target Android; an iOS app needs its own build (for example Flutter or SwiftUI).',
        ],
      },
      {
        id: 'flutter',
        heading: 'Flutter: one codebase, two platforms later',
        paragraphs: [
          'Flutter is Google’s open-source UI toolkit for building natively compiled, multi-platform apps from a single Dart codebase. It is a strong fit when you want a consistent custom interface and may add iOS later; access to platform features goes through plugins and platform channels.',
        ],
        bullets: [
          'One UI codebase for Android and, later, iOS.',
          'Custom interfaces and Material 3 Expressive direction where appropriate.',
          'Rythamo Day, our local-first journal live on Google Play, is built with Flutter.',
          'A second platform is still a quoted add-on in the Custom Build plan; confirm it in the Blueprint.',
        ],
      },
      {
        id: 'comparison',
        heading: 'Flutter vs Kotlin at a glance',
        table: {
          headers: ['Question', 'Kotlin + Jetpack Compose', 'Flutter'],
          rows: [
            ['First target', 'Android app', 'Android app; shared codebase for iOS later'],
            ['UI toolkit', 'Jetpack Compose on Android', 'Flutter widgets rendered by the Flutter engine'],
            ['iOS later', 'Needs a separate iOS build', 'Same codebase can target iOS; still plan and test it'],
            ['Native device features', 'Direct Android APIs', 'Plugins and platform channels; custom plugin when needed'],
            ['Custom Build scope', 'Included as the one platform', 'Included as the one platform'],
            ['Best fit', 'Android-only workflow with deep device integration', 'Consistent UI with a realistic plan to add iOS'],
          ],
        },
      },
      {
        id: 'decision',
        heading: 'How does Rythamo Studio choose in the Rhythm Audit?',
        steps: [
          'Map the core workflow, the users and any offline needs.',
          'Confirm the first platform and whether iOS is a real near-term goal.',
          'Check integrations, device features, and admin or reporting needs.',
          'Recommend one platform in the Blueprint with fixed scope, timeline and price.',
        ],
      },
      {
        id: 'backend',
        heading: 'What about the backend?',
        paragraphs: [
          'The app is only the front end. Both Flutter and Kotlin connect to the same kind of backend and data model — for example FastAPI with PostgreSQL or Firebase — chosen for the workflow. Backend and data model are part of the Custom Build default; extra integrations are add-ons.',
        ],
      },
      {
        id: 'choose',
        heading: 'Which should you choose?',
        paragraphs: [
          'Pick Kotlin if the app is Android-only and depends on deep Android platform APIs. Pick Flutter if a consistent custom UI and a future iOS release matter more. Either way, the final scope and fixed price are set in the Blueprint after the Rhythm Audit — not by the framework name.',
        ],
      },
    ],
    sources: [
      {
        label: 'Flutter documentation',
        href: 'https://docs.flutter.dev/',
        note: 'Official Flutter documentation: how the toolkit and Dart codebase work.',
      },
      {
        label: 'Flutter — Android platform integration',
        href: 'https://docs.flutter.dev/platform-integration/android',
        note: 'Official notes on Android integration and platform channels.',
      },
      {
        label: 'Android Developers — Kotlin',
        href: 'https://developer.android.com/kotlin',
        note: 'Official Android guidance for Kotlin development.',
      },
      {
        label: 'Android Developers — Jetpack Compose',
        href: 'https://developer.android.com/compose',
        note: 'Official Android documentation for the modern declarative UI toolkit.',
      },
      {
        label: 'Material 3 — Material Design',
        href: 'https://m3.material.io/',
        note: 'Official Material 3 and Material 3 Expressive design guidance.',
      },
    ],
    faqs: [
      {
        question: 'Is Flutter or Kotlin cheaper for a small business app?',
        answer:
          'The price follows scope, not the framework name alone. A focused one-platform app uses the same starting anchor — Custom Build from ₹2,00,000 ($6,000). If an iOS release is planned, Flutter can reuse the UI codebase; that iOS release is still a quoted add-on.',
      },
      {
        question: 'Can I ship Android first and add iOS later?',
        answer:
          'Yes. Plan for it in the Blueprint: a Flutter app keeps one codebase for a future iOS release; a Kotlin Android app needs a separate iOS build later. iOS requires an Apple Developer account owned by the client.',
      },
      {
        question: 'Do you build React Native apps?',
        answer:
          'Rythamo Studio’s standard mobile stack is Flutter and Kotlin for Android, plus Next.js for web platforms. The Custom Build default covers one of those on one platform.',
      },
      {
        question: 'Which apps has Rythamo Studio shipped?',
        answer:
          'Rythamo Day is a local-first Flutter journal on Google Play, and NewsGram · Ramannapalli is a community news Android app on Google Play. The studio also delivered a production EdTech mobile app for a paying client.',
      },
    ],
    related: [
      {
        label: 'Custom Mobile Apps',
        href: '/services/mobile-apps/',
        note: 'Scope, process and starting anchors for app builds.',
      },
      {
        label: 'Rythamo Day case study',
        href: '/work/rythamo-day/',
        note: 'A local-first Flutter journal published on Google Play.',
      },
      {
        label: 'How much does a custom app cost in India?',
        href: '/guides/custom-app-cost-india/',
        note: 'What drives the quote and how the Blueprint fixes the price.',
      },
      {
        label: 'Google Play launch checklist',
        href: '/guides/play-store-launch-checklist/',
        note: 'What a launch needs before submission.',
      },
    ],
  },
  {
    slug: 'nextjs-website-cost-and-timeline',
    shortTitle: 'Next.js website cost & timeline',
    title: 'What does a custom Next.js website cost and how long does it take?',
    description:
      'Rythamo Studio’s Website Launch anchor, what is included, what changes the price, and the 1–3 week path from Rhythm Call to a fast Next.js launch.',
    lede:
      'What a custom Next.js website or overhaul covers at Rythamo Studio’s starting anchor, what adds cost, and how the 1–3 week shape works.',
    updated: '23 December 2026',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    shortAnswerHeading: 'What does a custom Next.js website cost and how long does it take?',
    shortAnswer:
      'Website Launch starts from ₹1,00,000 in India ($2,500 internationally). It covers a custom Next.js site or full overhaul — home plus up to four supporting pages, mobile-first layouts, a Core Web Vitals pass, on-page SEO and AI-search basics, deployment, handover and 30 days of launch support. Typical shape: 1–3 weeks; final price in the Blueprint.',
    sections: [
      {
        id: 'included',
        heading: 'What is included at the ₹1,00,000 starting anchor?',
        bullets: [
          'One-page Blueprint: page list, copy structure, timeline and fixed package price.',
          'Custom Next.js website or complete overhaul of an existing site — not a page-builder template.',
          'Home plus up to four supporting pages, locked in the Blueprint.',
          'Mobile-first layouts checked on phone, tablet and desktop.',
          'Speed and Core Web Vitals pass; static export where sensible.',
          'On-page SEO and AI-search basics: metadata, sitemap, robots, JSON-LD, llms.txt and answer-first blocks where they fit.',
          'Email / phone / WhatsApp contact path, deployment to Cloudflare Pages or Vercel with your domain, DNS and SSL.',
          'Handover walkthrough, account access, one-page site notes and 30 days of launch support.',
        ],
      },
      {
        id: 'price-changes',
        heading: 'What changes the price or timeline?',
        bullets: [
          'Extra pages or landing pages beyond the default five.',
          'Copywriting or a content pack; content migration from the old site.',
          'Editable content: a guides/blog hub or CMS. The default Website Launch is hand-coded Next.js without a CMS.',
          'Contact forms with email/CRM/WhatsApp integration; booking or payment integration.',
          'Multi-language support, custom motion, launch film or social reel.',
          'Analytics setup and ongoing Rhythm Care after launch.',
        ],
        callout: {
          title: 'Written before work starts',
          text: 'Every extra is quoted separately and only included when written into the Blueprint. The final fixed package price is always confirmed in writing before work starts.',
        },
      },
      {
        id: 'why-nextjs',
        heading: 'Why custom Next.js instead of a template?',
        paragraphs: [
          'A template gets you online quickly but often carries page-builder scripts, limited markup control and plugin upkeep. A hand-coded Next.js site gives control over rendering and static export, clean semantic HTML, Core Web Vitals work, and the structured data that search engines and AI readers consume. It also avoids tying the business to a page-builder subscription.',
          'The trade-off is that a hand-coded site does not include a DIY editor by default. If you need to edit content yourself, a CMS or blog hub is scoped as a paid add-on in the Blueprint. This site is a statically exported Next.js build deployed on Cloudflare Pages.',
        ],
      },
      {
        id: 'timeline',
        heading: 'What happens in the 1–3 weeks?',
        steps: [
          'Rhythm Call (free, 20 minutes): map pages, message and the one action visitors should take.',
          'One-page Blueprint: page list, copy structure, timeline and fixed package price.',
          'Build on Next.js with a staging review and feedback inside the agreed scope.',
          'QA on phone, tablet and desktop, plus the Core Web Vitals and on-page SEO/AI-search pass.',
          'Launch to Cloudflare Pages or Vercel with your domain, DNS and SSL; handover walkthrough and 30 days of launch support.',
        ],
        paragraphs: [
          'The typical shape is 1–3 weeks from when content and access are ready. If content is still being written or extra integrations are added, the Blueprint sets the realistic timeline before work starts.',
        ],
      },
      {
        id: 'ai-search',
        heading: 'What does the SEO and AI-search setup include?',
        bullets: [
          'Clear page titles, meta descriptions, headings and internal links.',
          'Sitemap and robots rules that allow search and AI crawlers to read the site.',
          'Structured data (JSON-LD) that matches visible page content — for example Organization, Service or FAQ sections where they appear.',
          'An llms.txt file summarising canonical pages, services and facts for AI readers.',
          'Answer-first copy blocks where they fit, so a single passage can answer a real question.',
          'No ranking or citation guarantee: we build the technical foundation and never promise a placement.',
        ],
      },
      {
        id: 'running-costs',
        heading: 'What does it cost to run and maintain it?',
        paragraphs: [
          'Domain, hosting, API and third-party fees are not included in the package — they are billed at actual or paid directly, and prices exclude GST (India). After launch, optional Rhythm Care starts from ₹12,000/mo for sites ($1,000/mo internationally), capped at 6–8 hours per month, with updates, monitoring, one monthly priority and a one-page monthly review. Cancel anytime with 30 days’ notice.',
        ],
      },
    ],
    sources: [
      {
        label: 'web.dev — Core Web Vitals',
        href: 'https://web.dev/articles/vitals',
        note: 'Google’s official guidance on Core Web Vitals metrics and thresholds.',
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
        label: 'Schema.org — Service',
        href: 'https://schema.org/Service',
        note: 'The structured-data vocabulary used for service markup.',
      },
      {
        label: 'Google Search Essentials',
        href: 'https://developers.google.com/search/docs/essentials',
        note: 'Google’s official technical requirements and best practices for search.',
      },
    ],
    faqs: [
      {
        question: 'Is ₹1,00,000 the final price?',
        answer:
          'No. It is the published starting anchor for the default scope. After the Rhythm Call, the one-page Blueprint fixes the exact page list, timeline and price. Extra pages, CMS, copywriting, migration and integrations are quoted separately.',
      },
      {
        question: 'Can I update the website myself?',
        answer:
          'The default Website Launch is hand-coded in Next.js without a CMS. If you need to edit content yourself, a CMS or guides/blog hub is a quoted add-on written into the Blueprint.',
      },
      {
        question: 'How long does a website take?',
        answer:
          'The typical shape is 1–3 weeks from when content and access are ready. The exact timeline is fixed in the Blueprint before work starts.',
      },
      {
        question: 'Do you guarantee rankings in Google or AI search?',
        answer:
          'No. We implement the technical foundation — clean HTML, metadata, sitemap, structured data, llms.txt and answer-first copy where it fits — and never promise a ranking or citation.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'Every Website Launch includes 30 days of support. Optional Rhythm Care keeps the site monitored, updated and improving each month from ₹12,000/mo; cancel with 30 days’ notice.',
      },
    ],
    related: [
      {
        label: 'Next.js Web Platforms',
        href: '/services/web-platforms/',
        note: 'The pillar page for websites and web platforms.',
      },
      {
        label: 'Rhythm Care',
        href: '/services/rhythm-care/',
        note: 'Monthly maintenance and improvements after launch.',
      },
      {
        label: 'All plans & starting anchors',
        href: '/services/#plans',
        note: 'Website Launch, Custom Build and Rhythm Care side by side.',
      },
      {
        label: 'Selected work',
        href: '/work/',
        note: 'Shipped apps and web platforms.',
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
