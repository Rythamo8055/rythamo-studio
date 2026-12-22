import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "NewsGram · Ramannapalli — Privacy Policy",
  description:
    "Privacy Policy for NewsGram · Ramannapalli (cc.rythamo.newsgram), the community news app published on Google Play by Rythamo Studio.",
  alternates: { canonical: "/privacy/newsgram/" },
};

export default function NewsGramPrivacyPage() {
  return (
    <LegalPage
      eyebrow="App Privacy · NewsGram"
      title="NewsGram · Ramannapalli Privacy Policy."
      summary="NewsGram is a community news app for Ramannapalli. It uses an account and cloud services to publish posts, comments, and reactions. This policy explains what is collected, why, and how to delete it."
      updated="22 December 2026"
      asideLinks={[{ href: "#account-deletion", label: "Request account deletion" }]}
    >
      <div className="legal-callout">
        <strong>Summary</strong>
        To use NewsGram you create an account with an email address and password. Your posts, photos or videos, comments, reactions, profile details, and notification token are stored using Google Firebase and Cloudflare so the community feed works. You can request deletion of your account and data by emailing{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a>.
      </div>

      <h2>1. Who we are and what this policy covers</h2>
      <p>
        NewsGram · Ramannapalli (also distributed under the app label “Mana Ramannappali”, package{" "}
        <span className="font-mono text-sm">cc.rythamo.newsgram</span>) is an Android community news app published on Google Play by <strong>Rythamo Studio</strong>, a software and app engineering studio in India (“Rythamo Studio”, “we”, “us”).
      </p>
      <p>
        This policy covers the NewsGram app and the associated account and content systems. For questions, email{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a>.
      </p>

      <h2>2. Information we collect</h2>
      <h3>Account information</h3>
      <ul>
        <li>
          <strong>Email address and password:</strong> Sign-in uses Firebase Authentication with email and password. Firebase processes your password securely and we do not see it in plain text.
        </li>
        <li>
          <strong>User ID:</strong> Firebase assigns an account identifier that links your profile and content to your account.
        </li>
        <li>
          <strong>Profile details:</strong> Details you choose to add, such as your name, username, bio, optional location text, and profile photo.
        </li>
      </ul>

      <h3>Content you post</h3>
      <ul>
        <li>
          <strong>Posts and media:</strong> Text, photos, videos, and links you upload or publish. Media files are stored in Cloudflare R2 storage and referenced from our Firebase Firestore database.
        </li>
        <li>
          <strong>Comments and reactions:</strong> Comments, likes, and other interactions you make on posts.
        </li>
        <li>
          <strong>Role:</strong> Whether your account is a regular reader or a member of the editorial team (for example, admin, editor, or moderator).
        </li>
      </ul>

      <h3>Notifications and technical data</h3>
      <ul>
        <li>
          <strong>Push notifications (optional):</strong> A Firebase Cloud Messaging token and basic device/platform information used to deliver notifications you have enabled. You can turn notifications off in Android settings.
        </li>
        <li>
          <strong>Service and device data:</strong> When the app connects to our servers, our providers process technical data such as IP address, device and OS version, app version, request timestamps, and server logs needed to deliver and secure the service.
        </li>
        <li>
          <strong>Local app settings:</strong> Basic preferences such as onboarding state are stored on your device.
        </li>
      </ul>
      <p>
        NewsGram does not collect your precise GPS location, contacts, or SMS messages. Photos, videos, and camera access are used only when you choose to attach media to a post or profile.
      </p>

      <h2>3. How we use information</h2>
      <ul>
        <li>Create and authenticate your account and keep you signed in.</li>
        <li>Publish and display posts, media, comments, reactions, and the community feed.</li>
        <li>Show your public profile details to other signed-in users.</li>
        <li>Send optional push notifications about new posts or activity.</li>
        <li>Moderate content, manage editorial roles, prevent abuse, and keep the service secure.</li>
        <li>Respond to your support, privacy, and deletion requests, and meet legal obligations.</li>
      </ul>
      <p>
        Where applicable law requires a legal basis, we process account and content data to provide the service you request, with your consent where you enable optional features such as notifications or media access, and for our legitimate interests in operating, securing, and improving the service.
      </p>

      <h2>4. What other users can see</h2>
      <p>
        NewsGram is a community feed. Content you publish — posts, media, comments, reactions, your profile name, username, bio, optional location text, and avatar — is visible to other users of the app. Your email address is used for authentication and account communications and is not shown publicly in the feed.
      </p>
      <p>Do not post information you want to keep private. Do not post someone else&apos;s personal information without permission.</p>

      <h2>5. How information is shared</h2>
      <p>We do not sell your personal information. We share data only with service providers that run the app:</p>
      <ul>
        <li>
          <strong>Google Firebase</strong> (Firebase Authentication, Cloud Firestore, Firebase Cloud Messaging, and Google Play services) for account sign-in, storing data, and push notifications. See the{" "}
          <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
            Firebase Privacy and Security page
          </a>{" "}
          and{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google Privacy Policy
          </a>
          .
        </li>
        <li>
          <strong>Cloudflare</strong> (Cloudflare R2 storage and Cloudflare Workers) to host and deliver uploaded media. See the{" "}
          <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">
            Cloudflare Privacy Policy
          </a>
          .
        </li>
        <li>
          <strong>Legal and safety:</strong> We may disclose information if required by law, valid legal process, or when necessary to protect the rights, safety, and security of our users, the public, or Rythamo Studio.
        </li>
        <li>
          <strong>Service changes:</strong> If the service is reorganised, merged, or transferred, information may be transferred as part of that change, subject to this policy.
        </li>
      </ul>
      <p>
        Processing may take place in countries other than India where our providers operate data centres. Our providers use their standard safeguards for cross-border transfers.
      </p>

      <h2>6. Data retention</h2>
      <p>
        We keep account information and content while your account is active and as needed to provide the service. When you request account deletion, we delete your account and associated personal data within 30 days, except where we must keep limited records to comply with law, resolve disputes, or prevent abuse. Copies may remain in provider backups for a limited period until those backups rotate out.
      </p>

      <h2 id="account-deletion">7. Account deletion</h2>
      <p>
        You can ask us to delete your NewsGram account and associated data at any time. Email{" "}
        <a href="mailto:rythamolinux@gmail.com?subject=NewsGram%20account%20deletion%20request">
          rythamolinux@gmail.com
        </a>{" "}
        from the email address linked to your NewsGram account, with the subject <strong>“NewsGram account deletion request”</strong>.
      </p>
      <ul>
        <li>We will confirm the request and verify ownership of the account by email.</li>
        <li>We will delete your account, profile details, posts, comments, reactions, and stored notification token within 30 days of verification.</li>
        <li>Media you uploaded will be removed from our storage, and associated records will be deleted or anonymised.</li>
        <li>We may retain limited records if required by law or needed for security and abuse prevention; those records will not be used for any other purpose.</li>
      </ul>
      <p>Some content controls may also be available inside the app depending on your account role. If you only want a specific post or comment removed, you can ask us by email too.</p>

      <h2>8. Security</h2>
      <p>
        We use HTTPS for connections between the app and our services, Firebase Authentication for sign-in, access controls on our cloud systems, and limited administrative roles. No system is perfectly secure; please use a unique password, keep your device locked, and contact us if you believe your account has been compromised.
      </p>

      <h2>9. Children&apos;s privacy</h2>
      <p>
        NewsGram is a general community news service and is not directed to children under 13. We do not knowingly create accounts for children under 13. If you believe a child has created an account, email us and we will delete it.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy when the app changes. The updated version will be posted here with a new “Last updated” date and, where appropriate, noted in the Play Store listing or release notes.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions or requests about this policy can go to{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a>. See also the{" "}
        <Link href="/privacy/">studio privacy overview</Link> and{" "}
        <Link href="/terms/">Terms of Service</Link>.
      </p>
    </LegalPage>
  );
}
