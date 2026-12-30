import type { ContentSection, FaqItem, RelatedLink, SourceLink } from '@/lib/guides';

export interface CaseStudy {
  slug: string;
  shortTitle: string;
  eyebrow: string;
  title: string;
  description: string;
  lede: string;
  facts: { label: string; value: string }[];
  shortAnswerHeading: string;
  shortAnswer: string;
  sections: ContentSection[];
  sources: SourceLink[];
  faqs: FaqItem[];
  related: RelatedLink[];
  aboutId: string;
  logo?: string;
  playStoreUrl?: string;
  screenshots?: { src: string; alt: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'think-tank-academy',
    shortTitle: 'Think Tank Academy',
    eyebrow: 'Client case study · EdTech · Google Play',
    title: 'Think Tank Academy: bilingual exam prep & content studio.',
    description:
      'How Rythamo Studio engineered Think Tank Academy, a live Google Play bilingual (Telugu and English) competitive-exam app and Next.js + Cloudflare content studio with 36,000+ MCQs, protected R2 PDFs, chapter tests and an 18-tool MCP server.',
    lede:
      'A commissioned competitive-exam platform live on Google Play — a bilingual Flutter Android app paired with a custom Next.js content studio running on Cloudflare D1 and private R2 storage.',
    logo: '/projects/think-tank-academy-logo.webp',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.thinktankacademy.thinktank_stream',
    screenshots: [
      {
        src: '/projects/think-tank-academy-shot-1.webp',
        alt: 'Think Tank Academy home screen showing study streak, current books, and 14 exam posts',
      },
      {
        src: '/projects/think-tank-academy-shot-2.webp',
        alt: 'Think Tank Academy digital library with subject filters and 68 exam-mapped books',
      },
      {
        src: '/projects/think-tank-academy-shot-3.webp',
        alt: 'Think Tank Academy chapter practice MCQ screen with instant server-graded explanation',
      },
      {
        src: '/projects/think-tank-academy-shot-4.webp',
        alt: 'Think Tank Academy full-length timed mock test screen with question palette and negative marking',
      },
    ],
    facts: [
      { label: 'Status', value: 'Live on Google Play' },
      { label: 'Mobile stack', value: 'Flutter · Dart · Android (29 MB arm64)' },
      { label: 'Backend & studio', value: 'Next.js 16 · Cloudflare Workers · D1 · R2' },
      { label: 'Languages', value: 'Bilingual — Telugu & English' },
    ],
    shortAnswerHeading: 'What did Rythamo Studio build for Think Tank Academy?',
    shortAnswer:
      'Rythamo Studio built Think Tank Academy for a paying EdTech client: a bilingual (Telugu and English) competitive-exam Android app covering TGPSC, APPSC, UPSC Civils, Police, RRB, SSC, Banking, Insurance and TET, plus a custom Next.js content studio on Cloudflare Workers, D1 and private R2 storage. The platform manages 11 exam shelves, 128 book placements, protected PDFs and a deduplicated bank of 36,300+ bilingual MCQs.',
    sections: [
      {
        id: 'problem',
        heading: 'What problem did the client need solved?',
        paragraphs: [
          'Competitive-exam students in Telangana and Andhra Pradesh switch between Telugu and English study material across many exams. A single owner-faculty operator needed to publish protected PDFs, curate thousands of bilingual questions, and manage student access without wrestling with scattered spreadsheets or expensive enterprise LMS software.',
          'The platform also had to stay light and dependable on everyday Android phones and fit within a disciplined cloud cost budget as daily usage grew.',
        ],
      },
      {
        id: 'student-app',
        heading: 'What is inside the student app?',
        bullets: [
          'Bilingual Telugu and English experience built with Flutter and Material 3 / UX4G accessible components.',
          'Five-tab learning shell: Home, Library, Quiz, Tests and Profile with exam and subject filters.',
          'Chapter-level practice tests with instant grading, explanations and retry, alongside full-length timed mock tests.',
          'Two-step authentication (Google sign-in with mandatory phone OTP verification), one-time student profile onboarding and server-driven per-account trial dates.',
          'App size trimmed from 102 MB universal to a 29 MB arm64 Android build by removing unused camera and ML dependencies.',
        ],
      },
      {
        id: 'studio',
        heading: 'How is the content studio & backend engineered?',
        bullets: [
          'Custom Next.js 16 and React 19 admin studio deployed via OpenNext on Cloudflare Workers.',
          'Private Cloudflare R2 bucket storing protected PDFs with audited opens and watermarked downloads.',
          'Cloudflare D1 database powering 11 exam shelves, 128 book placements, chapter tags and a deduplicated bank of 36,324+ bilingual MCQs with Excel-friendly CSV import and export.',
          'Server-side polling tuned from 20 seconds to 5 minutes (paused in background) to cut config traffic sharply for free-tier headroom at 1,000+ daily users.',
          'An 18-tool Model Context Protocol (MCP) server with token rotation and explicit read/write scopes so the owner can manage content safely through an AI assistant while keeping sensitive actions human-only.',
        ],
      },
      {
        id: 'outcome',
        heading: 'What does this show about working with Rythamo Studio?',
        paragraphs: [
          'Think Tank Academy is end-to-end client delivery beyond a marketing site or prototype: mobile UX, auth and security flows, bilingual data modeling, Cloudflare edge infrastructure, cost optimization, a custom admin control room and documentation handover.',
          'The same disciplined architecture — clean ownership, documented migrations, predictable operating cost and one focused operator workflow — is how Rythamo Studio scopes every Custom Build.',
        ],
      },
    ],
    sources: [
      {
        label: 'Think Tank Academy on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.thinktankacademy.thinktank_stream',
        note: 'Live Android app listing on Google Play.',
      },
      {
        label: 'Custom Mobile Apps at Rythamo Studio',
        href: '/services/mobile-apps/',
        note: 'How Rythamo Studio scopes and launches client Android apps.',
      },
      {
        label: 'Next.js Web Platforms at Rythamo Studio',
        href: '/services/web-platforms/',
        note: 'Custom admin tools, content studios and high-speed web platforms.',
      },
      {
        label: 'Cloudflare Workers documentation',
        href: 'https://developers.cloudflare.com/workers/',
        note: 'Edge runtime used for the Think Tank Academy API and admin studio.',
      },
    ],
    faqs: [
      {
        question: 'Was Think Tank Academy built for a real client?',
        answer:
          'Yes. Think Tank Academy is a commissioned EdTech platform delivered by Rythamo Studio for a paying client, covering the bilingual Flutter Android app, Cloudflare backend and custom Next.js content studio.',
      },
      {
        question: 'Which exams and languages does the platform support?',
        answer:
          'It is built bilingual in Telugu and English and covers TGPSC, APPSC, UPSC Civils, Police, RRB, SSC, Banking, Insurance and TET.',
      },
      {
        question: 'Can Rythamo Studio build a custom admin panel or AI workflow alongside an app?',
        answer:
          'Yes. For Think Tank Academy, the studio built both a Next.js content studio for PDFs and MCQs and an 18-tool scoped MCP server so the owner can operate the library with an AI assistant under clear human authority.',
      },
    ],
    related: [
      {
        label: 'Custom Mobile Apps',
        href: '/services/mobile-apps/',
        note: 'How Rythamo Studio scopes and launches client apps.',
      },
      {
        label: 'How much does a custom app cost in India?',
        href: '/guides/custom-app-cost-india/',
        note: 'Clear starting anchors and fixed Blueprint pricing.',
      },
      {
        label: 'Rythamo Day case study',
        href: '/work/rythamo-day/',
        note: 'A local-first Flutter journal live on Google Play.',
      },
      {
        label: 'NewsGram · Ramannapalli case study',
        href: '/work/newsgram/',
        note: 'A community news app live on Google Play.',
      },
    ],
    aboutId: 'https://rythamo.com/#think-tank-academy',
  },
  {
    slug: 'rythamo-day',
    shortTitle: 'Rythamo Day',
    eyebrow: 'Case study · Android · Flutter',
    title: 'Rythamo Day: a local-first journal in your pocket.',
    description:
      'How Rythamo Studio built Rythamo Day, a private local-first Flutter journal live on Google Play — daily prompts, mood tracking, streaks, avatars and Catppuccin themes, with no account or cloud copy.',
    lede:
      'A private daily journal that keeps every entry on the device — designed, engineered and published on Google Play by Rythamo Studio.',
    facts: [
      { label: 'Platform', value: 'Android · Google Play' },
      { label: 'Stack', value: 'Flutter · Dart' },
      { label: 'Privacy model', value: 'Local-first — no account, no cloud copy' },
      { label: 'Status', value: 'Live on Google Play' },
    ],
    shortAnswerHeading: 'What is Rythamo Day?',
    shortAnswer:
      'Rythamo Day is a private, local-first daily journal for Android, built with Flutter and published on Google Play by Rythamo Studio. It offers daily prompts, mood tracking, streaks, history, custom avatars and Catppuccin themes. Entries stay on the device: no account, no cloud storage and no server copy of the journal.',
    sections: [
      {
        id: 'privacy',
        heading: 'Why a local-first journal?',
        paragraphs: [
          'A journal is personal. Rythamo Day is built so reflections stay on the user’s phone: there is no account, no cloud sync and no server copy of entries. Privacy is a product decision first, not a settings toggle.',
          'That choice also keeps the app usable without a connection and removes the need for a login, password reset or cloud subscription just to write a daily entry.',
        ],
      },
      {
        id: 'inside',
        heading: 'What is inside the app?',
        bullets: [
          'Daily prompts for reflection.',
          'Mood tracking and streaks to build a habit.',
          'Calendar-based history of past entries on the device.',
          'Custom avatars and Catppuccin themes (Latte, Frappé, Macchiato, Mocha).',
          'Optional gentle reminders.',
          'No account, no cloud storage and no server copy of the journal.',
        ],
      },
      {
        id: 'build',
        heading: 'How is Rythamo Day built?',
        bullets: [
          'Flutter 3.10+ and Dart 3 for the Android app, released on Google Play.',
          'Riverpod for state management, with SharedPreferences for local persistence — entries stay on the device.',
          'Catppuccin Flutter theming and Lottie animations; Awesome Notifications for optional reminders.',
          'No account system and no cloud backend for journal content.',
          'Public source repository on GitHub at github.com/Rythamo8055/rythamo-day.',
          'Published by Rythamo Studio on Google Play; the privacy policy is live at rythamo.com/privacy/rythamo-day/.',
        ],
      },
      {
        id: 'learn',
        heading: 'What does it show about a Rythamo Studio build?',
        paragraphs: [
          'Rythamo Day is proof that we ship complete, store-ready products: product definition, Flutter engineering, privacy copy, store listing and publication by Rythamo Studio. The same store-ready discipline — a Play listing pack, privacy URL and Data safety support — is part of the Custom Build plan for client apps.',
          'It is also a working example of choosing scope around a core workflow: a focused journal that does one job well, with no unnecessary backend or account layer.',
        ],
      },
    ],
    sources: [
      {
        label: 'Rythamo Day on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.rythamo.journal.journal_app',
        note: 'Live Play Store listing published by Rythamo Studio.',
      },
      {
        label: 'Rythamo Day source on GitHub',
        href: 'https://github.com/Rythamo8055/rythamo-day',
        note: 'Public repository for the Flutter app.',
      },
      {
        label: 'Rythamo Day privacy policy',
        href: 'https://rythamo.com/privacy/rythamo-day/',
        note: 'Local-only data handling explained for users.',
      },
      {
        label: 'Flutter documentation',
        href: 'https://docs.flutter.dev/',
        note: 'Official Flutter documentation for the framework used.',
      },
    ],
    faqs: [
      {
        question: 'Does Rythamo Day store journal entries in the cloud?',
        answer:
          'No. Entries stay on the device: there is no account, no cloud storage and no server copy of the journal.',
      },
      {
        question: 'What can I do in Rythamo Day?',
        answer:
          'Rythamo Day offers daily prompts, mood tracking, streaks, history, custom avatars and Catppuccin themes in a private Android journal.',
      },
      {
        question: 'Where is Rythamo Day available?',
        answer:
          'Rythamo Day is available on Android through Google Play. The public source repository is at github.com/Rythamo8055/rythamo-day.',
      },
    ],
    related: [
      {
        label: 'Custom Mobile Apps',
        href: '/services/mobile-apps/',
        note: 'How Rythamo Studio scopes and launches client apps.',
      },
      {
        label: 'Flutter vs Kotlin for a small business app',
        href: '/guides/flutter-vs-kotlin-for-small-business-apps/',
        note: 'When Flutter is the right first platform.',
      },
      {
        label: 'Google Play launch checklist',
        href: '/guides/play-store-launch-checklist/',
        note: 'What a Play Store launch needs before submission.',
      },
      {
        label: 'NewsGram · Ramannapalli case study',
        href: '/work/newsgram/',
        note: 'A community news app live on Google Play.',
      },
    ],
    aboutId: 'https://rythamo.com/#rythamo-day',
  },
  {
    slug: 'newsgram',
    shortTitle: 'NewsGram · Ramannapalli',
    eyebrow: 'Case study · Community · Android',
    title: 'NewsGram · Ramannapalli: village news in one Android app.',
    description:
      'How Rythamo Studio built NewsGram · Ramannapalli, a community news app live on Google Play with Firebase Auth, Cloud Firestore, FCM and Cloudflare R2 — plus a clear account-deletion path.',
    lede:
      'A community news app for Ramannapalli — local updates, announcements and community posts, with an editorial workflow and a store-ready privacy policy.',
    facts: [
      { label: 'Platform', value: 'Android · Google Play' },
      { label: 'Stack', value: 'Firebase Auth · Firestore · FCM · Cloudflare R2' },
      { label: 'Audience', value: 'Residents + editorial team' },
      { label: 'Status', value: 'Live on Google Play' },
    ],
    shortAnswerHeading: 'What is NewsGram · Ramannapalli?',
    shortAnswer:
      'NewsGram · Ramannapalli is a community news app for Ramannapalli, built for residents to read local updates, announcements and community posts in one Android app while the editorial team publishes broadcasts and manages posts. It is live on Google Play and built for everyday phones and local networks.',
    sections: [
      {
        id: 'what',
        heading: 'What does the app do?',
        bullets: [
          'Residents read local updates, announcements and community posts in one Android app.',
          'The editorial team publishes broadcasts and manages posts.',
          'Comments, reactions and profile details let the community take part.',
          'Built for everyday phones and local networks.',
          'Live on Google Play, published by Rythamo Studio.',
        ],
      },
      {
        id: 'stack',
        heading: 'How is NewsGram built?',
        bullets: [
          'Android app with email/password accounts through Firebase Authentication.',
          'Posts, media references, comments, reactions and profile data stored in Cloud Firestore.',
          'Push notifications via Firebase Cloud Messaging; users can turn notifications off in Android settings.',
          'Uploaded media stored in Cloudflare R2 and delivered through Cloudflare Workers.',
          'Privacy policy and account deletion published at rythamo.com/privacy/newsgram/.',
        ],
      },
      {
        id: 'privacy',
        heading: 'What about privacy and account deletion?',
        paragraphs: [
          'NewsGram’s privacy policy states what is collected and why: account details, posted content, profile details, uploads and a notification token — used to run the community feed, authenticate accounts and send notifications users enable. Content you publish is visible to other users; your email address is not shown publicly in the feed.',
          'A user can request deletion of their account and associated data by emailing rythamolinux@gmail.com from the address linked to the account, with the subject “NewsGram account deletion request”. After verification, the account, profile details, posts, comments, reactions and stored notification token are deleted within 30 days, except limited records required for legal or security reasons.',
        ],
      },
      {
        id: 'learn',
        heading: 'What does it show about a Rythamo Studio build?',
        paragraphs: [
          'NewsGram covers the full scope of a community platform: accounts, a real-time editorial workflow, role-limited publishing, push notifications, media storage, Play Store publication and a public privacy policy with a working deletion path. For a business with a similar workflow, that maps to a Custom Build scoped around one core workflow with backend, sign-in, roles and notifications.',
        ],
      },
    ],
    sources: [
      {
        label: 'NewsGram · Ramannapalli on Google Play',
        href: 'https://play.google.com/store/apps/details?id=cc.rythamo.newsgram',
        note: 'Live Play Store listing published by Rythamo Studio.',
      },
      {
        label: 'NewsGram privacy policy',
        href: 'https://rythamo.com/privacy/newsgram/',
        note: 'Data collected, purposes, retention and account deletion.',
      },
      {
        label: 'Firebase — Cloud Firestore documentation',
        href: 'https://firebase.google.com/docs/firestore',
        note: 'Official docs for the database used for posts and profiles.',
      },
      {
        label: 'Cloudflare R2 documentation',
        href: 'https://developers.cloudflare.com/r2/',
        note: 'Official docs for the object storage used for uploaded media.',
      },
    ],
    faqs: [
      {
        question: 'How do I delete my NewsGram account?',
        answer:
          'Email rythamolinux@gmail.com from the address linked to your NewsGram account with the subject “NewsGram account deletion request”. After verification, the account, profile details, posts, comments, reactions and stored notification token are deleted within 30 days. Full details are in the NewsGram privacy policy.',
      },
      {
        question: 'What can residents do in NewsGram?',
        answer:
          'Residents read local updates, announcements and community posts in one Android app. The editorial team publishes broadcasts and manages posts.',
      },
      {
        question: 'Where is NewsGram available?',
        answer:
          'NewsGram · Ramannapalli is available on Android through Google Play.',
      },
    ],
    related: [
      {
        label: 'Custom Mobile Apps',
        href: '/services/mobile-apps/',
        note: 'How Rythamo Studio scopes and launches client apps.',
      },
      {
        label: 'Google Play launch checklist',
        href: '/guides/play-store-launch-checklist/',
        note: 'What a Play Store launch needs before submission.',
      },
      {
        label: 'Rythamo Day case study',
        href: '/work/rythamo-day/',
        note: 'A local-first Flutter journal live on Google Play.',
      },
      {
        label: 'NewsGram privacy policy',
        href: '/privacy/newsgram/',
        note: 'Data practices and the account-deletion process.',
      },
    ],
    aboutId: 'https://rythamo.com/#newsgram',
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}
