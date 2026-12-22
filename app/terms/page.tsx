import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for the Rythamo Studio website, Rythamo Day, and NewsGram · Ramannapalli.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal · Terms"
      title="Terms of Service."
      summary="These terms govern your use of the Rythamo Studio website and the apps we publish, including Rythamo Day and NewsGram · Ramannapalli. Please read them carefully."
      updated="22 December 2026"
    >
      <h2>1. Who we are and what these terms cover</h2>
      <p>
        These Terms of Service (“Terms”) are a legal agreement between you and <strong>Rythamo Studio</strong>, a software and app engineering studio in India (“Rythamo Studio”, “we”, “us”, “our”).
      </p>
      <p>
        They apply to the website at{" "}
        <a href="https://rythamo.qzz.io/">rythamo.qzz.io</a>, the Android apps we publish — including <strong>Rythamo Day</strong> and{" "}
        <strong>NewsGram · Ramannapalli</strong> — and any related features, content, or services that link to these Terms (together, the “Services”).
      </p>
      <p>
        For questions about these Terms, email{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a>.
      </p>

      <h2>2. By using the Services, you accept these Terms</h2>
      <p>
        By accessing the website or installing or using an app, you agree to these Terms and to our{" "}
        <Link href="/privacy/">Privacy Policy</Link>. If you do not agree, do not use the Services.
      </p>
      <p>
        If you use the Services for an organisation, you confirm that you have authority to act for that organisation.
      </p>

      <h2>3. App stores and third-party terms</h2>
      <p>
        Our apps are distributed through Google Play. Your download and use of an app through Google Play is also governed by Google Play&apos;s terms and policies. If there is a conflict between these Terms and the Google Play terms regarding your use of the Google Play store itself, the Google Play terms apply to that use.
      </p>
      <p>
        The Services rely on third-party infrastructure and services such as Firebase, Cloudflare, and Google Play services. Their own terms and policies apply to your use of those services, as described in our Privacy Policy.
      </p>

      <h2>4. Acceptable use</h2>
      <p>You agree to use the Services lawfully and respectfully. In particular, you will not:</p>
      <ul>
        <li>Use the Services for unlawful, fraudulent, or harmful purposes.</li>
        <li>Attempt to access accounts, systems, or data you are not authorised to access.</li>
        <li>Interfere with the operation, security, or availability of the Services, including by spreading malware or launching attacks.</li>
        <li>Upload content that is illegal, hateful, harassing, obscene, or that violates another person&apos;s privacy or intellectual property rights.</li>
        <li>Post spam, misleading information, or misuse NewsGram&apos;s posting, comment, or reporting features.</li>
        <li>Impersonate another person or misrepresent your affiliation with a person or organisation.</li>
      </ul>
      <p>
        We may remove content or suspend or terminate access when we believe these rules have been broken, or when required by law. We will do this reasonably and proportionately, but we are not obliged to monitor all content.
      </p>

      <h2>5. NewsGram: accounts and user content</h2>
      <p>
        NewsGram · Ramannapalli is a community news app. To post, comment, or react, you need an account and are responsible for the information you provide and the content you publish.
      </p>
      <p>
        <strong>Your content stays yours.</strong> You keep ownership of the text, photos, videos, and other content you create and post on NewsGram (“User Content”).
      </p>
      <p>
        You grant Rythamo Studio a non-exclusive, worldwide, royalty-free licence to host, store, reproduce, display, adapt (for example, compressing or resizing a photo for the feed), and distribute your User Content solely to operate, provide, moderate, and improve NewsGram. You can end this licence by removing the content or deleting your account, except for copies already cached, backed up, or shared by others.
      </p>
      <p>
        You confirm that you have the rights needed to post your User Content and that it does not violate these Terms or any law. You must not post sensitive personal information about yourself or others.
      </p>
      <p>
        Posts and comments from other users are their own views, not Rythamo Studio&apos;s. If you see content that violates these Terms, contact us at{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a>.
      </p>
      <p>
        To request deletion of a NewsGram account and associated data, follow the steps in the{" "}
        <Link href="/privacy/newsgram/#account-deletion">NewsGram Privacy Policy</Link>.
      </p>

      <h2>6. Rythamo Day</h2>
      <p>
        Rythamo Day is a local-first journal. Your entries and settings are stored on your device; we do not have a server copy and cannot recover your journal if you lose your device, clear the app&apos;s storage, uninstall the app, or lose your device backups.
      </p>
      <p>
        Rythamo Day is a self-reflection tool, not a medical, psychological, or emergency service. Its prompts and mood features are for general journaling and do not replace professional advice. If you need medical or mental-health support, contact a qualified professional or local emergency services.
      </p>
      <p>
        The app may include open-source libraries and assets; their own licences apply to those parts.
      </p>

      <h2>7. Intellectual property</h2>
      <p>
        The Services — including the Rythamo Studio name and logos, the Rythamo Day and NewsGram names, our website text, visuals, interface designs, and our code (other than User Content and open-source components) — belong to Rythamo Studio or its licensors and are protected by applicable intellectual-property laws.
      </p>
      <p>
        You may use the Services for their intended purposes. You may not copy, resell, or exploit our Services or materials except as allowed by law or by an applicable open-source licence. Nothing in these Terms transfers ownership of our brand or materials to you.
      </p>

      <h2>8. Privacy</h2>
      <p>
        Our Privacy Policy explains how we handle information. It is part of these Terms. Read the{" "}
        <Link href="/privacy/">privacy overview</Link>, the{" "}
        <Link href="/privacy/rythamo-day/">Rythamo Day Privacy Policy</Link>, and the{" "}
        <Link href="/privacy/newsgram/">NewsGram Privacy Policy</Link>.
      </p>

      <h2>9. Third-party links and services</h2>
      <p>
        The Services may link to third-party websites, stores, or tools. We do not control those services and are not responsible for their content, terms, privacy practices, or availability. Your use of a third-party service is governed by its own terms.
      </p>

      <h2>10. Disclaimers</h2>
      <p>
        The Services are provided <strong>“as is” and “as available”</strong>. We work to keep them accurate, secure, and available, but we do not guarantee that they will be error-free, uninterrupted, or complete, or that content on NewsGram is accurate.
      </p>
      <p>
        To the maximum extent permitted by law, we disclaim all implied warranties, including warranties of merchantability, fitness for a particular purpose, and non-infringement. Nothing in these Terms excludes or limits any rights you have under consumer law that cannot be excluded or limited.
      </p>

      <h2>11. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Rythamo Studio will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of data, profits, goodwill, or business opportunity, arising out of or relating to your use of the Services.
      </p>
      <p>
        Because the Services are currently offered free of charge, our total liability for any claim relating to a Service will be limited to the maximum extent permitted by applicable law. Nothing in these Terms limits liability that cannot be limited by law.
      </p>

      <h2>12. Indemnity</h2>
      <p>
        To the extent permitted by law, you agree to defend and compensate Rythamo Studio against claims, losses, and reasonable costs arising from your unlawful use of the Services, your breach of these Terms, or content you publish (including claims that your content infringes another person&apos;s rights). This does not apply where the claim results from our own wrongdoing.
      </p>

      <h2>13. Changes to the Services and these Terms</h2>
      <p>
        We may add, change, or discontinue features of the Services. We may also update these Terms from time to time. The revised Terms will be posted on this page with a new “Last updated” date. Where appropriate, we will give notice in the app listing or release notes. By continuing to use the Services after an update, you accept the updated Terms.
      </p>

      <h2>14. Termination</h2>
      <p>
        You can stop using the Services at any time. We may suspend or end your access if you materially breach these Terms or if we are required to do so by law. Sections that by their nature should survive termination — such as intellectual property, disclaimers, limitation of liability, and governing law — will continue to apply.
      </p>

      <h2>15. Governing law and disputes</h2>
      <p>
        These Terms are governed by the laws of India, without regard to conflict-of-laws rules. The courts in India have jurisdiction over disputes arising from these Terms or the Services, without affecting any right you may have to bring a claim in a court that is mandatory under applicable consumer law.
      </p>

      <h2>16. Contact</h2>
      <p>
        Questions about these Terms or the Services? Email{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a> or visit{" "}
        <a href="https://rythamo.qzz.io/">rythamo.qzz.io</a>.
      </p>
    </LegalPage>
  );
}
