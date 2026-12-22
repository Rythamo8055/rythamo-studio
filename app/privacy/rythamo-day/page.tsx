import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Rythamo Day — Privacy Policy",
  description:
    "Privacy Policy for Rythamo Day, the local-first daily journal published on Google Play by Rythamo Studio. Your entries stay on your device.",
  alternates: { canonical: "/privacy/rythamo-day/" },
};

export default function RythamoDayPrivacyPage() {
  return (
    <LegalPage
      eyebrow="App Privacy · Rythamo Day"
      title="Rythamo Day Privacy Policy."
      summary="Rythamo Day is built as a private, local-first journal. This page explains what the Android app stores, where it stays, and what we do not collect."
      updated="22 December 2026"
    >
      <div className="legal-callout">
        <strong>Summary</strong>
        Rythamo Day does not require an account and does not send your journal, moods, or avatars to Rythamo Studio. Your entries are stored in the app&apos;s private storage on your device. The app has no advertising, no third-party analytics, and no cloud sync.
      </div>

      <h2>1. Who we are</h2>
      <p>
        Rythamo Day is an Android app published on Google Play by <strong>Rythamo Studio</strong>, a software and app engineering studio in India (“Rythamo Studio”, “we”, “us”). For privacy questions about Rythamo Day, email{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a>.
      </p>

      <h2>2. Information you create in the app</h2>
      <p>
        Rythamo Day lets you write daily reflections, log your mood, build streaks, browse your history, choose an avatar, and pick a theme. This information — including your journal entries, answers to daily prompts, mood history, streak data, settings, notification preferences, and avatar choices — is stored <strong>locally on your device</strong> in the app&apos;s private storage.
      </p>
      <p>
        We do not receive a copy of this information. We do not operate a server that stores your journal, and you do not need to create an account to use the app.
      </p>

      <h2>3. Permissions and device features</h2>
      <ul>
        <li>
          <strong>Notifications (optional):</strong> If you enable reminders, the app schedules local notifications on your device. You can change the reminder time or turn notifications off inside the app or in Android settings.
        </li>
        <li>
          <strong>Photos (optional):</strong> If you choose a custom avatar, the app opens your device&apos;s image picker so you can select an image. The selected image is used locally for your avatar. The app does not access your photo library unless you open the picker.
        </li>
        <li>
          <strong>No sensitive permissions:</strong> Rythamo Day does not request your location, contacts, microphone, or health-record access.
        </li>
      </ul>

      <h2>4. How the app uses your information</h2>
      <p>All processing for Rythamo Day happens on your device, to:</p>
      <ul>
        <li>Show your journal entries, mood history, calendar history, and streaks.</li>
        <li>Remember your theme, avatar, and notification preferences.</li>
        <li>Send optional local reminders that you schedule.</li>
      </ul>
      <p>We do not use your journal content to train AI models, build profiles, or serve advertising.</p>

      <h2>5. What we do not collect or share</h2>
      <ul>
        <li>We do not collect your name, email address, phone number, or contacts.</li>
        <li>We do not collect your journal entries, moods, or uploaded avatar images on our servers.</li>
        <li>We do not include third-party advertising SDKs, third-party analytics SDKs, or crash-reporting services that identify you.</li>
        <li>We do not sell or rent your information.</li>
      </ul>

      <h2>6. Device backups</h2>
      <p>
        Android includes optional system backup features. If you have enabled device or cloud backup on your phone, your device or Google account may include Rythamo Day&apos;s app data in your own backup under your device settings. Those backups are controlled by you and Google, not by Rythamo Studio. You can manage or disable app backups in your Android settings.
      </p>

      <h2>7. Data retention and deletion</h2>
      <p>
        Your Rythamo Day data stays on your device until you delete it. You can remove individual entries in the app where those controls exist, clear the app&apos;s storage from Android settings (Settings → Apps → Rythamo Day → Storage → Clear storage), or uninstall the app, which removes the app&apos;s local data from your device (subject to any device backup you have enabled).
      </p>
      <p>Because we do not hold a server copy of your journal, there is no cloud data for us to delete.</p>

      <h2>8. Security</h2>
      <p>
        Rythamo Day relies on the app sandbox and storage protections provided by Android to keep its files private to the app on your device. No method of storage or transmission is completely secure. Protect access to your device with a screen lock, and keep your operating system updated.
      </p>

      <h2>9. Children&apos;s privacy</h2>
      <p>
        Rythamo Day is a general wellness journal intended for a general audience and is not directed to children under 13. The app does not collect personal information from anyone. If a child uses the app on your device, their entries remain local to that device and can be removed by clearing the app&apos;s storage or uninstalling it. Contact us if you have concerns.
      </p>

      <h2>10. Third-party services</h2>
      <p>
        <strong>Google Play</strong> distributes Rythamo Day. When you install, update, or use the app through Google Play, Google processes information about that activity under the{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Google Privacy Policy
        </a>
        . Rythamo Studio does not receive your journal content from Google Play.
      </p>
      <p>
        The app is built with open-source Flutter packages and may use device features such as notifications and image selection. These operate locally on your device as described above.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy when the app changes. The revised version will be posted here with a new “Last updated” date. If a change is material, we will note it in the Play Store listing or release notes where appropriate. Continued use of the app after an update means you have read the updated policy.
      </p>

      <h2>12. Contact us</h2>
      <p>
        Questions about this policy or Rythamo Day&apos;s privacy practices? Email{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a>. We aim to reply within a reasonable time.
      </p>
      <p>
        See also the{" "}
        <Link href="/privacy/">studio privacy overview</Link> and{" "}
        <Link href="/terms/">Terms of Service</Link>.
      </p>
    </LegalPage>
  );
}
