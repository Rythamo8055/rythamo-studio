import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy at Rythamo Studio: how the studio website, Rythamo Day, and NewsGram · Ramannapalli handle your information.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyHubPage() {
  return (
    <LegalPage
      eyebrow="Legal · Privacy"
      title="Privacy at Rythamo Studio."
      summary="One studio, two very different apps. Here is how information is handled across rythamo.qzz.io, Rythamo Day, and NewsGram · Ramannapalli."
      updated="22 December 2026"
    >
      <div className="legal-callout">
        <strong>The short version</strong>
        Rythamo Day keeps your journal on your device. NewsGram uses an account and cloud services to publish community news. The studio website uses no advertising trackers or third-party analytics scripts.
      </div>

      <h2>1. The studio website</h2>
      <p>
        <strong>rythamo.qzz.io</strong> is a static website. It does not offer accounts, newsletters, comments, or payments, and it does not run advertising trackers or third-party analytics scripts.
      </p>
      <p>
        Like most websites, our hosting provider (Cloudflare) processes standard technical information such as your IP address, browser type, requested page, and timestamps to deliver the site, keep it secure, and prevent abuse. We may also see aggregated, non-identifying request statistics.
      </p>
      <p>
        If you email us through the address on this site, we receive your email address, message, and any attachments you choose to send. We use them only to reply to your enquiry and manage the project conversation that follows.
      </p>

      <h2>2. App privacy policies</h2>
      <p>
        Each app has its own policy because each app works differently. Read the policy for the app you use:
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Link
          href="/privacy/rythamo-day/"
          className="legal-card group rounded-2xl border border-[#2329A8]/20 bg-[#E3D9D4]/70 p-5 transition-colors hover:border-[#2329A8]"
        >
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/65">
            Android app · Local-first
          </div>
          <div className="mt-2 text-xl font-black tracking-tight text-[#2329A8]">
            Rythamo Day → Privacy Policy
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#2329A8]/80">
            A private journal with no account and no cloud storage. Entries stay on your device.
          </p>
        </Link>

        <Link
          href="/privacy/newsgram/"
          className="legal-card group rounded-2xl border border-[#2329A8]/20 bg-[#E3D9D4]/70 p-5 transition-colors hover:border-[#2329A8]"
        >
          <div className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2329A8]/65">
            Android app · Community
          </div>
          <div className="mt-2 text-xl font-black tracking-tight text-[#2329A8]">
            NewsGram · Ramannapalli → Privacy Policy
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#2329A8]/80">
            A community news app using a Firebase account, cloud storage, and push notifications.
          </p>
        </Link>
      </div>

      <h2>3. Terms of service</h2>
      <p>
        The rules for using the studio website and apps are in our{" "}
        <Link href="/terms/">Terms of Service</Link>. The app privacy policies and the Terms should be read together.
      </p>

      <h2>4. Changes to this page</h2>
      <p>
        We will update this page when our practices or the apps change. The “Last updated” date above shows the latest version. If a change is material, we will note it in the relevant app listing or release notes where appropriate.
      </p>

      <h2>5. Contact</h2>
      <p>
        For privacy questions, data requests, or deletion requests, email{" "}
        <a href="mailto:rythamolinux@gmail.com">rythamolinux@gmail.com</a>. We reply from the same inbox.
      </p>
    </LegalPage>
  );
}
