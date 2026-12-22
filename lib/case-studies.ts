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
}

export const CASE_STUDIES: CaseStudy[] = [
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
          'Published by Rythamo Studio on Google Play; the privacy policy is live at rythamo.qzz.io/privacy/rythamo-day/.',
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
        href: 'https://rythamo.qzz.io/privacy/rythamo-day/',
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
    aboutId: 'https://rythamo.qzz.io/#rythamo-day',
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
          'Privacy policy and account deletion published at rythamo.qzz.io/privacy/newsgram/.',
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
        href: 'https://rythamo.qzz.io/privacy/newsgram/',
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
    aboutId: 'https://rythamo.qzz.io/#newsgram',
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}
